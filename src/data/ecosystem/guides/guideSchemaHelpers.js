/**
 * Helpers purs pour les guides applicatifs /applications/:slug (Lot D).
 * Gère la localisation, le filtrage Option 1 des plateformes prêtes et le socle générique.
 */

import {
  ECOSYSTEM_NODES_BY_SLUG,
  getBridgesForApp,
  resolveLocalizedField,
} from '../index.js';
import { APP_GUIDE_SEO } from '../../../utils/seoRoutesCatalog.js';

export const SEQUENCIADOR_MEDIA_BASE_URL = 'https://sequenciador.o-girador.com/guide';
export const CANTADOR_MEDIA_BASE_URL = 'https://cantador.o-girador.com/guide';
export const DANCADOR_MEDIA_BASE_URL = 'https://dancador.o-girador.com/guide';
export const AFINADOR_MEDIA_BASE_URL = 'https://afinador.o-girador.com/guide';
export const ORGANIZADOR_MEDIA_BASE_URL = 'https://organizador.o-girador.com/guide';
export const MOSTRADOR_MEDIA_BASE_URL = 'https://mostrador.o-girador.com/guide';

/**
 * Construit les métadonnées média publiques vers Sequenciador (`https://sequenciador.o-girador.com/guide/...`).
 */
export function buildSequenciadorGuideMedia(id, kind, altFr, altPt) {
  const normalizedKind = kind === 'video' ? 'video' : 'image';
  const ext = normalizedKind === 'video' ? 'webm' : 'webp';
  return Object.freeze({
    kind: normalizedKind,
    urlDark: `${SEQUENCIADOR_MEDIA_BASE_URL}/${id}-dark.${ext}`,
    urlLight: `${SEQUENCIADOR_MEDIA_BASE_URL}/${id}-light.${ext}`,
    preferredTheme: 'dark',
    alt: Object.freeze({ fr: altFr, pt: altPt }),
  });
}

/**
 * Construit les métadonnées média publiques vers Cantador (`https://cantador.o-girador.com/guide/...`).
 */
export function buildCantadorGuideMedia(id, kind, altFr, altPt) {
  const normalizedKind = kind === 'video' ? 'video' : 'image';
  const ext = normalizedKind === 'video' ? 'webm' : 'webp';
  return Object.freeze({
    kind: normalizedKind,
    urlDark: `${CANTADOR_MEDIA_BASE_URL}/${id}-dark.${ext}`,
    urlLight: `${CANTADOR_MEDIA_BASE_URL}/${id}-light.${ext}`,
    preferredTheme: 'light',
    alt: Object.freeze({ fr: altFr, pt: altPt }),
  });
}

/**
 * Construit les métadonnées média publiques Mode Clair vers Dançador (`https://dancador.o-girador.com/guide/...`).
 */
export function buildDancadorGuideMedia(id, kind, altFr, altPt) {
  const normalizedKind = kind === 'video' ? 'video' : 'image';
  const ext = normalizedKind === 'video' ? 'webm' : 'webp';
  return Object.freeze({
    kind: normalizedKind,
    urlLight: `${DANCADOR_MEDIA_BASE_URL}/${id}-light.${ext}`,
    preferredTheme: 'light',
    alt: Object.freeze({ fr: altFr, pt: altPt }),
  });
}

/**
 * Construit les métadonnées média publiques Mode Clair vers Afinador (`https://afinador.o-girador.com/guide/...`).
 */
export function buildAfinadorGuideMedia(id, kind, altFr, altPt) {
  const normalizedKind = kind === 'video' ? 'video' : 'image';
  const ext = normalizedKind === 'video' ? 'webm' : 'webp';
  return Object.freeze({
    kind: normalizedKind,
    urlLight: `${AFINADOR_MEDIA_BASE_URL}/${id}-light.${ext}`,
    preferredTheme: 'light',
    alt: Object.freeze({ fr: altFr, pt: altPt }),
  });
}

/**
 * Construit les métadonnées média publiques Mode Clair vers Organizador (`https://organizador.o-girador.com/guide/...`).
 */
export function buildOrganizadorGuideMedia(id, kind, altFr, altPt) {
  const normalizedKind = kind === 'video' ? 'video' : 'image';
  const ext = normalizedKind === 'video' ? 'webm' : 'webp';
  return Object.freeze({
    kind: normalizedKind,
    urlLight: `${ORGANIZADOR_MEDIA_BASE_URL}/${id}-light.${ext}`,
    preferredTheme: 'light',
    alt: Object.freeze({ fr: altFr, pt: altPt }),
  });
}

/**
 * Construit les métadonnées média publiques Mode Clair vers Mostrador (`https://mostrador.o-girador.com/guide/...`).
 */
export function buildMostradorGuideMedia(id, kind, altFr, altPt) {
  const normalizedKind = kind === 'video' ? 'video' : 'image';
  const ext = normalizedKind === 'video' ? 'webm' : 'webp';
  return Object.freeze({
    kind: normalizedKind,
    urlLight: `${MOSTRADOR_MEDIA_BASE_URL}/${id}-light.${ext}`,
    preferredTheme: 'light',
    alt: Object.freeze({ fr: altFr, pt: altPt }),
  });
}

/**
 * Résout l'URL média active selon le thème demandé (priorité Mode Clair par défaut).
 */
export function resolveMediaUrl(media, theme = 'light') {
  if (!media) return '';
  if (theme === 'dark') {
    return media.urlDark || media.url || media.urlLight || '';
  }
  return media.urlLight || media.url || media.urlDark || '';
}

/**
 * Normalise une fiche d'action pédagogique bilingue FR | PT-BR.
 */
export function buildGuideCard({
  id,
  code,
  level = 'studio',
  shortcut,
  title,
  goal,
  context,
  steps,
  tip,
  media = null,
  diagramId = null,
  audioSampleUrl = null,
}) {
  return Object.freeze({
    id,
    code: code || String(id || '').toUpperCase(),
    level,
    shortcut: shortcut ? Object.freeze({ fr: shortcut.fr, pt: shortcut.pt }) : null,
    title: Object.freeze({ fr: title.fr, pt: title.pt }),
    goal: Object.freeze({ fr: goal.fr, pt: goal.pt }),
    context: Object.freeze({ fr: context.fr, pt: context.pt }),
    steps: Object.freeze({
      fr: Object.freeze([...steps.fr]),
      pt: Object.freeze([...steps.pt]),
    }),
    tip: Object.freeze({ fr: tip.fr, pt: tip.pt }),
    media,
    diagramId,
    audioSampleUrl,
  });
}

/**
 * Option 1 (Zéro Bloc Vide) : ne retourne que les plateformes prêtes contenant au moins un pôle.
 * Le sélecteur Ordinateur / Mobile ne s'affiche que si `getReadyPlatforms(guide).length > 1`.
 */
export function getReadyPlatforms(guide) {
  const platforms = Array.isArray(guide?.platforms) ? guide.platforms : [];
  return platforms.filter(
    (platform) =>
      platform?.status === 'ready' &&
      Array.isArray(platform.poles) &&
      platform.poles.length > 0
  );
}

/**
 * Localise un champ `{ fr, pt }` ou retourne une chaîne vide par sécurité.
 */
export function getGuideLocalizedText(field, language) {
  return resolveLocalizedField(field, language);
}

/**
 * Filtre les fiches d'un pôle par mot-clé (insensible à la casse et aux accents).
 */
export function filterPoleCards(cards, query, language) {
  const list = Array.isArray(cards) ? cards : [];
  const normalizedQuery = normalizeSearchText(query);
  if (!normalizedQuery) return list;

  return list.filter((card) => {
    const steps = resolveLocalizedField(card.steps, language) || [];
    const haystack = [
      card.code,
      resolveLocalizedField(card.title, language),
      resolveLocalizedField(card.goal, language),
      resolveLocalizedField(card.context, language),
      resolveLocalizedField(card.tip, language),
      resolveLocalizedField(card.shortcut, language),
      ...steps,
    ]
      .filter(Boolean)
      .join(' ');
    return normalizeSearchText(haystack).includes(normalizedQuery);
  });
}

function normalizeSearchText(value) {
  return String(value || '')
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .trim();
}

/**
 * Génère une fiche socle bilingue propre pour les 6 autres applications canoniques
 * en attendant leur peuplement éditorial détaillé au Lot E.
 */
export function buildBaseAppGuide(slug) {
  const node = ECOSYSTEM_NODES_BY_SLUG[slug];
  if (!node) return null;

  const seo = APP_GUIDE_SEO[slug];
  const bridges = getBridgesForApp(slug, { includeHubSatellites: true });
  const highlights = bridges.slice(0, 4).map((bridge) => ({
    id: bridge.id,
    title: bridge.shortLabel,
    description: bridge.summary,
  }));

  return Object.freeze({
    slug: node.slug,
    name: node.name,
    isComplete: false,
    hasSvgShowcase: false,
    theme: node.slug === 'orquestrador' ? 'dark' : 'light',
    tagline: node.roleTag,
    intro: Object.freeze({
      fr: seo?.fr?.description || node.roleTag.fr,
      pt: seo?.pt?.description || node.roleTag.pt,
    }),
    audienceTags: Object.freeze([
      Object.freeze({ fr: 'Suite O Girador', pt: 'Suíte O Girador' }),
      Object.freeze({ fr: 'Synchronisé Cloud', pt: 'Sincronizado na Nuvem' }),
    ]),
    ctaUrlKey: node.slug,
    panorama: null,
    baseHighlights: Object.freeze(highlights),
    platforms: Object.freeze([]),
  });
}
