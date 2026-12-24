/**
 * Générateur des descripteurs d'enveloppes statiques du Carnet d'Atelier (`/guides` & `/guides/pt`).
 */

import { CARNET_INDEX_SEO, ORQUESTRADOR_ORIGIN } from '../src/utils/seoRoutesCatalog.js';
import { buildCarnetArticleJsonLd } from './staticRouteJsonLd.js';
import { renderCarnetArticleHtml, renderCarnetIndexHtml } from './staticRoutePreRenderer.js';

function buildArticleAlternates(article) {
  const locales = Array.isArray(article.locales) ? article.locales : [];
  const alts = [];
  if (locales.includes('fr') && article.slugs?.fr) {
    alts.push({ hreflang: 'fr', href: `${ORQUESTRADOR_ORIGIN}/guides/${article.slugs.fr}` });
  }
  if (locales.includes('pt-BR') && article.slugs?.pt) {
    alts.push({ hreflang: 'pt-BR', href: `${ORQUESTRADOR_ORIGIN}/guides/pt/${article.slugs.pt}` });
  }
  if (alts.length > 0) {
    const defaultHref = alts.find((item) => item.hreflang === 'fr')?.href || alts[0].href;
    alts.push({ hreflang: 'x-default', href: defaultHref });
  }
  return alts;
}

export function buildCarnetShellDefinitions(articles) {
  const shells = [];
  const indexAlts = [
    { hreflang: 'fr', href: `${ORQUESTRADOR_ORIGIN}/guides` },
    { hreflang: 'pt-BR', href: `${ORQUESTRADOR_ORIGIN}/guides/pt` },
    { hreflang: 'x-default', href: `${ORQUESTRADOR_ORIGIN}/guides` },
  ];

  shells.push({
    routePath: '/guides',
    htmlLang: 'fr',
    title: CARNET_INDEX_SEO.fr.title,
    description: CARNET_INDEX_SEO.fr.description,
    canonicalUrl: `${ORQUESTRADOR_ORIGIN}/guides`,
    alternates: indexAlts,
    robots: 'index, follow',
    prerenderHtml: renderCarnetIndexHtml({
      title: CARNET_INDEX_SEO.fr.title,
      description: CARNET_INDEX_SEO.fr.description,
      articles,
      lang: 'fr',
    }),
  });

  shells.push({
    routePath: '/guides/pt',
    htmlLang: 'pt-BR',
    title: CARNET_INDEX_SEO.pt.title,
    description: CARNET_INDEX_SEO.pt.description,
    canonicalUrl: `${ORQUESTRADOR_ORIGIN}/guides/pt`,
    alternates: indexAlts,
    robots: 'index, follow',
    prerenderHtml: renderCarnetIndexHtml({
      title: CARNET_INDEX_SEO.pt.title,
      description: CARNET_INDEX_SEO.pt.description,
      articles,
      lang: 'pt',
    }),
  });

  for (const article of articles) {
    const locales = Array.isArray(article.locales) ? article.locales : [];
    const alternates = buildArticleAlternates(article);
    const robots = article.seoVerified === false ? 'noindex, nofollow' : 'index, follow';

    if (locales.includes('fr') && article.slugs?.fr) {
      const canonicalUrl = `${ORQUESTRADOR_ORIGIN}/guides/${article.slugs.fr}`;
      shells.push({
        routePath: `/guides/${article.slugs.fr}`,
        htmlLang: 'fr',
        title: article.seo?.fr?.title || article.title?.fr || '',
        description: article.seo?.fr?.description || article.summary?.fr || '',
        canonicalUrl,
        alternates,
        robots,
        jsonLd: buildCarnetArticleJsonLd(article, 'fr', canonicalUrl),
        prerenderHtml: renderCarnetArticleHtml(article, 'fr'),
      });
    }

    if (locales.includes('pt-BR') && article.slugs?.pt) {
      const canonicalUrl = `${ORQUESTRADOR_ORIGIN}/guides/pt/${article.slugs.pt}`;
      shells.push({
        routePath: `/guides/pt/${article.slugs.pt}`,
        htmlLang: 'pt-BR',
        title: article.seo?.pt?.title || article.title?.pt || '',
        description: article.seo?.pt?.description || article.summary?.pt || '',
        canonicalUrl,
        alternates,
        robots,
        jsonLd: buildCarnetArticleJsonLd(article, 'pt', canonicalUrl),
        prerenderHtml: renderCarnetArticleHtml(article, 'pt'),
      });
    }
  }

  return shells;
}
