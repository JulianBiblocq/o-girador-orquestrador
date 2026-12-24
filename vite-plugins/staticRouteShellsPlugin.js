import fs from 'fs';
import path from 'path';
import {
  APP_GUIDE_SEO,
  ORQUESTRADOR_ORIGIN,
  STATIC_VIEW_SEO,
} from '../src/utils/seoRoutesCatalog.js';
import { ECOSYSTEM_APP_SLUGS } from '../src/utils/routeMatcher.js';

const STATIC_VIEW_KEYS = ['ecosysteme', 'a-propos', 'tutos', 'catalogue-public', 'legal'];

function escapeHtmlAttr(value) {
  return String(value || '')
    .replace(/&/g, '&amp;')
    .replace(/"/g, '&quot;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');
}

function escapeHtmlText(value) {
  return String(value || '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');
}

function upsertTag(html, regex, replacement) {
  if (regex.test(html)) {
    return html.replace(regex, replacement);
  }
  return html.replace('</head>', `    ${replacement}\n  </head>`);
}

function injectRouteMeta(baseHtml, { title, description, canonicalUrl }) {
  const safeTitleText = escapeHtmlText(title);
  const safeTitleAttr = escapeHtmlAttr(title);
  const safeDescAttr = escapeHtmlAttr(description);
  const safeCanonical = escapeHtmlAttr(canonicalUrl);

  let html = baseHtml;
  html = upsertTag(html, /<title>[\s\S]*?<\/title>/i, `<title>${safeTitleText}</title>`);
  html = upsertTag(
    html,
    /<meta\s+name="description"\s+content="[^"]*"\s*\/?>/i,
    `<meta name="description" content="${safeDescAttr}" />`
  );
  html = upsertTag(
    html,
    /<link\s+rel="canonical"\s+href="[^"]*"\s*\/?>/i,
    `<link rel="canonical" href="${safeCanonical}" />`
  );
  html = upsertTag(
    html,
    /<meta\s+property="og:title"\s+content="[^"]*"\s*\/?>/i,
    `<meta property="og:title" content="${safeTitleAttr}" />`
  );
  html = upsertTag(
    html,
    /<meta\s+property="og:description"\s+content="[^"]*"\s*\/?>/i,
    `<meta property="og:description" content="${safeDescAttr}" />`
  );
  html = upsertTag(
    html,
    /<meta\s+property="og:url"\s+content="[^"]*"\s*\/?>/i,
    `<meta property="og:url" content="${safeCanonical}" />`
  );
  return html;
}

function buildStaticShellDefinitions() {
  const shells = [];

  for (const slug of ECOSYSTEM_APP_SLUGS) {
    const seo = APP_GUIDE_SEO[slug]?.fr;
    if (!seo) continue;
    shells.push({
      routePath: `/applications/${slug}`,
      title: seo.title,
      description: seo.description,
      canonicalUrl: `${ORQUESTRADOR_ORIGIN}/applications/${slug}`,
    });
  }

  for (const viewKey of STATIC_VIEW_KEYS) {
    const entry = STATIC_VIEW_SEO[viewKey];
    if (!entry) continue;
    shells.push({
      routePath: entry.path,
      title: entry.fr.title,
      description: entry.fr.description,
      canonicalUrl: `${ORQUESTRADOR_ORIGIN}${entry.path}`,
    });
  }

  return shells;
}

/**
 * Plugin Vite générant les enveloppes HTML statiques (`dist/<route>/index.html`)
 * pour garantir un HTTP 200 OK et des balises OpenGraph/canonical propres
 * sur Firebase Hosting comme sur GitHub Pages.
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
        const routeHtml = injectRouteMeta(baseHtml, shell);
        fs.writeFileSync(path.join(targetDir, 'index.html'), routeHtml, 'utf8');
      }
    },
  };
}
