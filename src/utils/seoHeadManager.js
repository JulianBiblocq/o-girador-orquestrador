/**
 * Gestionnaire SEO dynamique d'Orquestrador :
 * - aligne le domaine canonique sur `https://o-girador.com`
 * - force `noindex, nofollow` sur les vues privées, les slugs inconnus
 *   et les routes `/applications/:slug` + `/ecosysteme` tant que `showEcosystemGuides === false`
 * - met à jour `<title>`, `description`, `robots`, `canonical` et balises OpenGraph.
 */

import {
  APP_GUIDE_SEO,
  CARNET_INDEX_SEO,
  ORQUESTRADOR_ORIGIN,
  STATIC_VIEW_SEO,
  UNKNOWN_APP_SEO,
  UNKNOWN_CARNET_SEO,
} from './seoRoutesCatalog.js';
import {
  findCarnetArticleBySlug,
  getArticleDisplayLocale,
  resolveCarnetArticlePath,
} from '../data/ecosystem/carnet/carnetRegistry.js';

export { ORQUESTRADOR_ORIGIN };

export const PRIVATE_VIEWS = new Set(['admin', 'espace-client', 'checkout']);

/** Extrait `?lutherie=doc_<id>` ou `?lutherie=model_<id>` depuis `location.search`. */
export function parseLutherieQueryParam(search = '') {
  const params = new URLSearchParams(String(search || ''));
  const raw = (params.get('lutherie') || '').trim();
  const match = raw.match(/^(doc|model)_([A-Za-z0-9_-]+)$/);
  if (!match) return null;
  return { kind: match[1], id: match[2], param: `${match[1]}_${match[2]}` };
}

/**
 * Résout les métadonnées SEO (`robots`, `title`, `description`, `canonical`, `ogUrl`)
 * pour la route active.
 */
export function resolveSeoMetadata({
  activeView = 'home',
  appSlug = null,
  articleSlug = null,
  routeLocale = null,
  carnetArticle = null,
  isKnownAppSlug = true,
  showEcosystemGuides = false,
  lutherieRecipe = null,
  locale = 'fr',
} = {}) {
  const effectiveLocale = routeLocale || locale;
  const lang = String(effectiveLocale || 'fr').toLowerCase().startsWith('pt') ? 'pt' : 'fr';

  if (activeView === 'carnet-index') {
    const canonical =
      lang === 'pt' ? `${ORQUESTRADOR_ORIGIN}/guides/pt` : `${ORQUESTRADOR_ORIGIN}/guides`;
    return {
      robots: showEcosystemGuides ? 'index, follow' : 'noindex, nofollow',
      title: CARNET_INDEX_SEO[lang].title,
      description: CARNET_INDEX_SEO[lang].description,
      canonical,
      ogUrl: canonical,
    };
  }

  if (activeView === 'carnet-article') {
    const article = carnetArticle || findCarnetArticleBySlug(articleSlug, effectiveLocale);
    if (!article) {
      const fallbackCanonical =
        lang === 'pt' ? `${ORQUESTRADOR_ORIGIN}/guides/pt` : `${ORQUESTRADOR_ORIGIN}/guides`;
      return {
        robots: 'noindex, nofollow',
        title: UNKNOWN_CARNET_SEO[lang].title,
        description: UNKNOWN_CARNET_SEO[lang].description,
        canonical: fallbackCanonical,
        ogUrl: fallbackCanonical,
      };
    }
    const displayLang = getArticleDisplayLocale(article, effectiveLocale);
    const articlePath = resolveCarnetArticlePath(article, displayLang);
    const canonical = `${ORQUESTRADOR_ORIGIN}${articlePath}`;
    const isIndexable = Boolean(showEcosystemGuides && article.seoVerified !== false);
    return {
      robots: isIndexable ? 'index, follow' : 'noindex, nofollow',
      title: article.seo?.[displayLang]?.title || article.title?.[displayLang] || CARNET_INDEX_SEO[lang].title,
      description:
        article.seo?.[displayLang]?.description ||
        article.summary?.[displayLang] ||
        CARNET_INDEX_SEO[lang].description,
      canonical,
      ogUrl: canonical,
    };
  }

  if (activeView === 'app-guide') {
    const cleanSlug = String(appSlug || '').trim().toLowerCase();
    const appEntry = APP_GUIDE_SEO[cleanSlug];
    const validSlug = Boolean(isKnownAppSlug && appEntry);
    const robots = validSlug && showEcosystemGuides ? 'index, follow' : 'noindex, nofollow';
    const copy = validSlug ? appEntry[lang] : UNKNOWN_APP_SEO[lang];
    const canonical = validSlug
      ? `${ORQUESTRADOR_ORIGIN}/applications/${cleanSlug}`
      : `${ORQUESTRADOR_ORIGIN}/`;
    return {
      robots,
      title: copy.title,
      description: copy.description,
      canonical,
      ogUrl: canonical,
    };
  }

  if (activeView === 'ecosysteme') {
    const entry = STATIC_VIEW_SEO.ecosysteme;
    const canonical = `${ORQUESTRADOR_ORIGIN}${entry.path}`;
    return {
      robots: showEcosystemGuides ? 'index, follow' : 'noindex, nofollow',
      title: entry[lang].title,
      description: entry[lang].description,
      canonical,
      ogUrl: canonical,
    };
  }

  const robots = PRIVATE_VIEWS.has(activeView) ? 'noindex, nofollow' : 'index, follow';

  if (activeView === 'catalogue-public' && lutherieRecipe && lutherieRecipe.queryKey) {
    const rawDesc = lutherieRecipe.summaryParagraphs?.[0] || lutherieRecipe.instrument || '';
    const suffix = lang === 'pt' ? 'Luthieria | O Girador Orquestrador' : 'Lutherie | O Girador Orquestrador';
    const canonical = `${ORQUESTRADOR_ORIGIN}/?lutherie=${encodeURIComponent(lutherieRecipe.queryKey)}`;
    return {
      robots,
      title: `${lutherieRecipe.title} — ${suffix}`,
      description: rawDesc.slice(0, 158) || STATIC_VIEW_SEO['catalogue-public'][lang].description,
      canonical,
      ogUrl: canonical,
    };
  }

  const entry = STATIC_VIEW_SEO[activeView] || STATIC_VIEW_SEO.home;
  const canonical = `${ORQUESTRADOR_ORIGIN}${entry.path}`;
  return {
    robots,
    title: entry[lang].title,
    description: entry[lang].description,
    canonical,
    ogUrl: canonical,
  };
}

function upsertHeadTag(docObj, selector, createTag, attrs) {
  let el = docObj.head?.querySelector?.(selector) || docObj.querySelector?.(selector);
  if (!el && docObj.head && typeof docObj.createElement === 'function') {
    el = docObj.createElement(createTag);
    docObj.head.appendChild(el);
  }
  if (!el) return;
  for (const [key, value] of Object.entries(attrs)) {
    el.setAttribute(key, value);
  }
}

/** Applique les métadonnées SEO et OpenGraph dans le `<head>` du document. */
export function applySeoHead(meta, docObj = typeof document !== 'undefined' ? document : null) {
  if (!docObj || !meta) return;
  docObj.title = meta.title;
  const ogUrl = meta.ogUrl || meta.canonical;
  upsertHeadTag(docObj, 'meta[name="robots"]', 'meta', { name: 'robots', content: meta.robots });
  upsertHeadTag(docObj, 'meta[name="description"]', 'meta', { name: 'description', content: meta.description });
  upsertHeadTag(docObj, 'link[rel="canonical"]', 'link', { rel: 'canonical', href: meta.canonical });
  upsertHeadTag(docObj, 'meta[property="og:title"]', 'meta', { property: 'og:title', content: meta.title });
  upsertHeadTag(docObj, 'meta[property="og:description"]', 'meta', { property: 'og:description', content: meta.description });
  upsertHeadTag(docObj, 'meta[property="og:url"]', 'meta', { property: 'og:url', content: ogUrl });
}
