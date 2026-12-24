/**
 * Constructeurs de données structurées JSON-LD (`TechArticle` / `HowTo`, `SoftwareApplication`)
 * et balises `hreflang` pour le pré-rendu statique au build.
 */

import { ORQUESTRADOR_ORIGIN } from '../src/utils/seoRoutesCatalog.js';

export function escapeHtmlAttr(value) {
  return String(value || '')
    .replace(/&/g, '&amp;')
    .replace(/"/g, '&quot;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');
}

export function escapeHtmlText(value) {
  return String(value || '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');
}

export function serializeJsonLdTag(payload) {
  if (!payload) return '';
  const safeJson = JSON.stringify(payload).replace(/</g, '\\u003c');
  return `<script type="application/ld+json">${safeJson}</script>`;
}

export function buildHreflangTags(alternates = []) {
  return alternates
    .map(
      (alt) =>
        `<link rel="alternate" hreflang="${escapeHtmlAttr(alt.hreflang)}" href="${escapeHtmlAttr(alt.href)}" />`
    )
    .join('\n    ');
}

export function buildCarnetArticleJsonLd(article, lang, canonicalUrl) {
  const isPt = lang === 'pt';
  const hasSteps = Array.isArray(article.steps) && article.steps.length > 0;
  return {
    '@context': 'https://schema.org',
    '@type': hasSteps ? ['TechArticle', 'HowTo'] : 'TechArticle',
    inLanguage: isPt ? 'pt-BR' : 'fr',
    headline: article.title?.[lang] || article.title?.fr || '',
    name: article.title?.[lang] || article.title?.fr || '',
    description: article.seo?.[lang]?.description || article.summary?.[lang] || '',
    url: canonicalUrl,
    publisher: { '@type': 'Organization', name: 'O Girador', url: ORQUESTRADOR_ORIGIN },
    ...(hasSteps
      ? {
          step: article.steps.map((st, idx) => ({
            '@type': 'HowToStep',
            position: idx + 1,
            name: st.title?.[lang] || st.title?.fr || '',
            text: st.body?.[lang] || st.body?.fr || '',
          })),
        }
      : {}),
  };
}

export function buildSoftwareAppJsonLd(guide, canonicalUrl, seo) {
  return {
    '@context': 'https://schema.org',
    '@type': 'SoftwareApplication',
    name: `O Girador ${guide.name}`,
    applicationCategory: 'MultimediaApplication',
    operatingSystem: 'Web, Android, iOS, Windows, macOS',
    inLanguage: ['fr', 'pt-BR'],
    description: seo?.description || guide.intro?.fr || '',
    url: canonicalUrl,
    publisher: { '@type': 'Organization', name: 'O Girador', url: ORQUESTRADOR_ORIGIN },
  };
}
