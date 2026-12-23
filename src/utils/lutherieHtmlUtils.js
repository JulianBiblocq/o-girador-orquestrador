/**
 * Utilitaires purs de nettoyage HTML TipTap et de normalisation de listes
 * pour le lecteur public des fiches de lutherie.
 */

const ENTITY_MAP = {
  nbsp: ' ',
  amp: '&',
  lt: '<',
  gt: '>',
  quot: '"',
  apos: "'",
  rsquo: '’',
  lsquo: '‘',
  rdquo: '”',
  ldquo: '“',
  eacute: 'é',
  egrave: 'è',
  ecirc: 'ê',
  agrave: 'à',
  ccedil: 'ç',
  ocirc: 'ô',
  ucirc: 'û',
  icirc: 'î',
};

function decodeHtmlEntities(text) {
  return text
    .replace(/&#(\d+);/g, (_, code) => String.fromCharCode(Number(code)))
    .replace(/&([a-zA-Z]+);/g, (full, name) => (name in ENTITY_MAP ? ENTITY_MAP[name] : full));
}

/** Convertit un contenu HTML TipTap ou texte brut en paragraphes propres (zéro injection HTML). */
export function stripHtmlToParagraphs(rawHtml) {
  if (!rawHtml || typeof rawHtml !== 'string') return [];
  const withoutDangerous = rawHtml
    .replace(/<script[\s\S]*?<\/script>/gi, ' ')
    .replace(/<style[\s\S]*?<\/style>/gi, ' ')
    .replace(/<!--[\s\S]*?-->/g, ' ');
  const withBreaks = withoutDangerous
    .replace(/<\s*br\s*\/?>/gi, '\n')
    .replace(/<\/\s*(?:p|div|li|h[1-6]|blockquote|tr)\s*>/gi, '\n');
  const textOnly = decodeHtmlEntities(withBreaks.replace(/<[^>]+>/g, ' '));
  return textOnly
    .split(/\r?\n+/)
    .map((line) => line.replace(/[ \t]+/g, ' ').trim())
    .filter(Boolean);
}

/** Normalise une liste de tags (chaîne ou tableau) en tableau de chaînes non vides. */
export function toCleanList(val) {
  if (Array.isArray(val)) return val.map((v) => String(v || '').trim()).filter(Boolean);
  if (typeof val === 'string') {
    return val.split(/[\n,;]+/).map((v) => v.trim()).filter(Boolean);
  }
  return [];
}
