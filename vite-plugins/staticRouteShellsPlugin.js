import fs from 'node:fs';
import path from 'node:path';
import {
  APP_GUIDE_SEO,
  ORQUESTRADOR_ORIGIN,
  STATIC_VIEW_SEO,
} from '../src/utils/seoRoutesCatalog.js';
import { ECOSYSTEM_APP_SLUGS } from '../src/utils/routeMatcher.js';
import { CARNET_ARTICLES } from '../src/data/ecosystem/carnet/carnetRegistry.js';
import { getAppGuideBySlug } from '../src/data/ecosystem/guides/index.js';
import { buildSoftwareAppJsonLd } from './staticRouteJsonLd.js';
import { renderAppGuideHtml, renderStaticShellHtml } from './staticRoutePreRenderer.js';
import { buildCarnetShellDefinitions } from './carnetShellDefinitions.js';

const STATIC_VIEW_KEYS = ['ecosysteme', 'a-propos', 'catalogue-public', 'legal'];
const SOFTWARE_APP_JSONLD_SLUGS = new Set(ECOSYSTEM_APP_SLUGS);

export function buildStaticShellDefinitions(articles = CARNET_ARTICLES) {
  const shells = [];

  for (const slug of ECOSYSTEM_APP_SLUGS) {
    const seo = APP_GUIDE_SEO[slug]?.fr;
    if (!seo) continue;
    const guide = getAppGuideBySlug(slug);
    const canonicalUrl = `${ORQUESTRADOR_ORIGIN}/applications/${slug}`;
    shells.push({
      routePath: `/applications/${slug}`,
      htmlLang: 'fr',
      title: seo.title,
      description: seo.description,
      canonicalUrl,
      robots: 'index, follow',
      jsonLd:
        guide && SOFTWARE_APP_JSONLD_SLUGS.has(slug)
          ? buildSoftwareAppJsonLd(guide, canonicalUrl, seo)
          : null,
      prerenderHtml: guide ? renderAppGuideHtml(guide, 'fr') : '',
    });
  }

  for (const viewKey of STATIC_VIEW_KEYS) {
    const entry = STATIC_VIEW_SEO[viewKey];
    if (!entry) continue;
    shells.push({
      routePath: entry.path,
      htmlLang: 'fr',
      title: entry.fr.title,
      description: entry.fr.description,
      canonicalUrl: `${ORQUESTRADOR_ORIGIN}${entry.path}`,
      robots: 'index, follow',
    });
  }

  shells.push(...buildCarnetShellDefinitions(articles));
  return shells;
}

/**
 * Retourne la liste dédupliquée des routes vérifiées à publier dans `dist/sitemap.xml`.
 * Exclut automatiquement `/tutos` et tout article portant `seoVerified === false`.
 */
export function getVerifiedSitemapDynamicRoutes(articles = CARNET_ARTICLES) {
  const routes = [
    '/',
    '/ecosysteme',
    '/a-propos',
    '/catalogue-public',
    '/legal',
    '/guides',
    '/guides/pt',
    ...ECOSYSTEM_APP_SLUGS.map((slug) => `/applications/${slug}`),
  ];

  for (const article of articles) {
    if (article.seoVerified === false) continue;
    const locales = Array.isArray(article.locales) ? article.locales : [];
    if (locales.includes('fr') && article.slugs?.fr) {
      routes.push(`/guides/${article.slugs.fr}`);
    }
    if (locales.includes('pt-BR') && article.slugs?.pt) {
      routes.push(`/guides/pt/${article.slugs.pt}`);
    }
  }
  return Array.from(new Set(routes));
}

/**
 * Retourne les routes à exclure impérativement de `dist/sitemap.xml`
 * (vues privées, 404, ancien `/tutos` et articles `seoVerified === false`).
 */
export function getSitemapExcludedRoutes(articles = CARNET_ARTICLES) {
  const excluded = ['/404', '/admin', '/espace-client', '/checkout', '/tutos', '/applications/orquestrador'];
  for (const article of articles) {
    if (article.seoVerified !== false) continue;
    if (article.slugs?.fr) excluded.push(`/guides/${article.slugs.fr}`);
    if (article.slugs?.pt) excluded.push(`/guides/pt/${article.slugs.pt}`);
  }
  return Array.from(new Set(excluded));
}

/**
 * Plugin Vite générant les enveloppes HTML statiques pré-rendues (`dist/<route>/index.html`).
 */
export default function staticRouteShellsPlugin() {
  let outDir = 'dist';

  return {
    name: 'ogirador-static-route-shells',
    configResolved(config) {
      outDir = config.build?.outDir || 'dist';
    },
    writeBundle() {
      const resolvedOutDir = path.resolve(process.cwd(), outDir);
      const baseIndexPath = path.join(resolvedOutDir, 'index.html');
      if (!fs.existsSync(baseIndexPath)) return;

      const baseHtml = fs.readFileSync(baseIndexPath, 'utf8');
      const shells = buildStaticShellDefinitions();

      for (const shell of shells) {
        const relativeDir = shell.routePath.replace(/^\/+/, '');
        const targetDir = path.join(resolvedOutDir, relativeDir);
        fs.mkdirSync(targetDir, { recursive: true });
        const routeHtml = renderStaticShellHtml(baseHtml, shell);
        fs.writeFileSync(path.join(targetDir, 'index.html'), routeHtml, 'utf8');
      }
    },
  };
}
