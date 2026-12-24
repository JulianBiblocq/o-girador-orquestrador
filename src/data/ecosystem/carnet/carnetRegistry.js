/**
 * Registre central du « Carnet d'Atelier & Culture » (`/guides` & `/guides/pt`).
 * Schéma évolutif prêt pour Afinador, Cantador, Organizador et futurs fils Terreiro,
 * incluant le support natif des articles bilingues et monolingues (`locales.length === 1`).
 */

import afinadorArticles from './generated/afinadorCarnetArticles.json' with { type: 'json' };
import notationArticles from './generated/notationCarnetArticles.json' with { type: 'json' };
import vocalArticles from './generated/vocalCarnetArticles.json' with { type: 'json' };

export const CARNET_CATEGORIES = Object.freeze([
  'tuning',
  'lutherie',
  'vocal-culture',
  'notation',
  'terreiro-topic',
]);

export const CARNET_ARTICLES = Object.freeze([
  ...afinadorArticles,
  ...notationArticles,
  ...vocalArticles,
]);

export function normalizeCarnetLocale(locale) {
  return String(locale || 'fr').toLowerCase().startsWith('pt') ? 'pt' : 'fr';
}

export function toBcp47CarnetLocale(locale) {
  return normalizeCarnetLocale(locale) === 'pt' ? 'pt-BR' : 'fr';
}

export function isCarnetArticleMonolingual(article) {
  return Array.isArray(article?.locales) && article.locales.length === 1;
}

/**
 * Détermine la langue réelle d'affichage d'un article selon ses langues disponibles.
 * Un article monolingue conserve toujours sa langue d'origine.
 */
export function getArticleDisplayLocale(article, requestedLocale = 'fr') {
  const locales = Array.isArray(article?.locales) && article.locales.length > 0
    ? article.locales
    : ['fr', 'pt-BR'];
  const wantedBcp47 = toBcp47CarnetLocale(requestedLocale);
  if (locales.includes(wantedBcp47)) {
    return normalizeCarnetLocale(wantedBcp47);
  }
  return normalizeCarnetLocale(locales[0]);
}

export function resolveCarnetText(field, article, requestedLocale = 'fr') {
  if (!field) return '';
  if (typeof field === 'string') return field;
  const lang = getArticleDisplayLocale(article, requestedLocale);
  return field[lang] || field.fr || field.pt || '';
}

/**
 * Recherche un article par son slug FR, son slug PT ou son identifiant interne.
 */
export function findCarnetArticleBySlug(slug, routeLocale = 'fr', articles = CARNET_ARTICLES) {
  const clean = String(slug || '').trim().toLowerCase();
  if (!clean) return null;
  const lang = normalizeCarnetLocale(routeLocale);
  const direct = articles.find((item) => item?.slugs?.[lang]?.toLowerCase() === clean);
  if (direct) return direct;
  return (
    articles.find(
      (item) =>
        item?.slugs?.fr?.toLowerCase() === clean ||
        item?.slugs?.pt?.toLowerCase() === clean ||
        item?.id?.toLowerCase() === clean
    ) || null
  );
}

/**
 * Construit le chemin canonique `/guides/<slugFr>` ou `/guides/pt/<slugPt>` d'un article.
 */
export function resolveCarnetArticlePath(article, targetLocale = 'fr') {
  if (!article) return '/guides';
  const lang = getArticleDisplayLocale(article, targetLocale);
  if (lang === 'pt') {
    return `/guides/pt/${article.slugs?.pt || article.slugs?.fr}`;
  }
  return `/guides/${article.slugs?.fr || article.slugs?.pt}`;
}

/**
 * Calcule l'URL jumelle lors d'un clic sur le sélecteur de langue du Header.
 * Retourne `null` si la route n'est pas dans `/guides` ou si l'article est monolingue.
 */
export function resolveTwinCarnetPath(route, targetLocale, articles = CARNET_ARTICLES) {
  if (!route) return null;
  const targetShort = normalizeCarnetLocale(targetLocale);
  if (route.view === 'carnet-index') {
    const nextPath = targetShort === 'pt' ? '/guides/pt' : '/guides';
    return nextPath === route.canonicalPath ? null : nextPath;
  }
  if (route.view === 'carnet-article') {
    const article = findCarnetArticleBySlug(route.articleSlug, route.routeLocale, articles);
    if (!article || isCarnetArticleMonolingual(article)) return null;
    const wantedBcp47 = toBcp47CarnetLocale(targetLocale);
    if (!article.locales.includes(wantedBcp47)) return null;
    const nextPath = resolveCarnetArticlePath(article, targetLocale);
    return nextPath === route.canonicalPath ? null : nextPath;
  }
  return null;
}

/**
 * Règle Zéro Bloc Vide : ne renvoie que les catégories ayant au moins un article publié.
 */
export function getActiveCarnetCategories(articles = CARNET_ARTICLES) {
  const present = new Set(articles.map((item) => item.category));
  return CARNET_CATEGORIES.filter((cat) => present.has(cat));
}

function normalizeSearch(value) {
  return String(value || '')
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .trim();
}

/**
 * Filtre les articles du Carnet par catégorie et mot-clé (insensible aux accents).
 */
export function filterCarnetArticles({
  articles = CARNET_ARTICLES,
  category = 'all',
  query = '',
  locale = 'fr',
} = {}) {
  const byCategory =
    category && category !== 'all'
      ? articles.filter((item) => item.category === category)
      : articles;

  const cleanQuery = normalizeSearch(query);
  if (!cleanQuery) return byCategory;

  return byCategory.filter((article) => {
    const stepTexts = (article.steps || []).flatMap((step) => [
      resolveCarnetText(step.title, article, locale),
      resolveCarnetText(step.body, article, locale),
    ]);
    const haystack = [
      article.id,
      article.slugs?.fr,
      article.slugs?.pt,
      resolveCarnetText(article.title, article, locale),
      resolveCarnetText(article.subtitle, article, locale),
      resolveCarnetText(article.summary, article, locale),
      ...stepTexts,
    ]
      .filter(Boolean)
      .join(' ');
    return normalizeSearch(haystack).includes(cleanQuery);
  });
}
