/**
 * Agrégateur canonique des 10 ponts réels en production de l'écosystème O Girador
 * et utilitaires de résolution bilingue / filtrage par application.
 */

import { ECOSYSTEM_RING_AND_SATELLITE_BRIDGES } from './ecosystemBridgesRing.js';
import { ECOSYSTEM_CHORD_AND_HUB_BRIDGES } from './ecosystemBridgesChordsAndHub.js';

export const ECOSYSTEM_BRIDGES = Object.freeze([
  ...ECOSYSTEM_RING_AND_SATELLITE_BRIDGES,
  ...ECOSYSTEM_CHORD_AND_HUB_BRIDGES,
]);

export const ECOSYSTEM_BRIDGES_BY_ID = Object.freeze(
  Object.fromEntries(ECOSYSTEM_BRIDGES.map((bridge) => [bridge.id, bridge]))
);

export const ECOSYSTEM_BRIDGES_BY_ANCHOR = Object.freeze(
  Object.fromEntries(ECOSYSTEM_BRIDGES.map((bridge) => [bridge.anchorId, bridge]))
);

/** Normalise la locale UI (`'fr'` | `'pt-BR'`) vers la clé canonique `'fr'` | `'pt'`. */
export function normalizeEcosystemLocale(language = 'fr') {
  return String(language || 'fr').toLowerCase().startsWith('pt') ? 'pt' : 'fr';
}

/** Retourne le texte ou tableau localisé d'un objet `{ fr, pt }`. */
export function resolveLocalizedField(field, language = 'fr') {
  if (!field || typeof field !== 'object') return field ?? '';
  const lang = normalizeEcosystemLocale(language);
  return field[lang] ?? field.fr ?? '';
}

/** Indique si un pont relie directement (ou via rayons `hub`) le slug fourni. */
export function bridgeConnectsApp(bridge, slug, { includeHubSatellites = true } = {}) {
  if (!bridge || !slug) return false;
  if (bridge.from === slug || bridge.to === slug) return true;
  if (includeHubSatellites && Array.isArray(bridge.connectedSlugs)) {
    return bridge.connectedSlugs.includes(slug);
  }
  return false;
}

/** Retourne tous les ponts reliés à une application donnée. */
export function getBridgesForApp(slug, options = {}) {
  if (!slug || slug === 'all') return ECOSYSTEM_BRIDGES;
  return ECOSYSTEM_BRIDGES.filter((bridge) => bridgeConnectsApp(bridge, slug, options));
}
