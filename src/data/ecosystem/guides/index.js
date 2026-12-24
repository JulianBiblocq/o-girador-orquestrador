/**
 * Registre central des guides applicatifs `/applications/:slug`.
 * Retourne la fiche complète pour `sequenciador` et une fiche socle bilingue valide
 * pour les 6 autres slugs canoniques en attendant leur peuplement au Lot E.
 */

import { ECOSYSTEM_NODES } from '../index.js';
import {
  SEQUENCIADOR_MEDIA_BASE_URL,
  buildBaseAppGuide,
  filterPoleCards,
  getGuideLocalizedText,
  getReadyPlatforms,
  resolveMediaUrl,
} from './guideSchemaHelpers.js';
import { SEQUENCIADOR_GUIDE } from './sequenciador/sequenciadorGuide.js';
import { AFINADOR_GUIDE } from './afinador/afinadorGuide.js';
import { ORGANIZADOR_GUIDE } from './organizador/organizadorGuide.js';
import { MOSTRADOR_GUIDE } from './mostrador/mostradorGuide.js';

const COMPLETE_GUIDES_BY_SLUG = Object.freeze({
  sequenciador: SEQUENCIADOR_GUIDE,
  afinador: AFINADOR_GUIDE,
  organizador: ORGANIZADOR_GUIDE,
  mostrador: MOSTRADOR_GUIDE,
});

export const APP_GUIDES_BY_SLUG = Object.freeze(
  Object.fromEntries(
    ECOSYSTEM_NODES.map((node) => [
      node.slug,
      COMPLETE_GUIDES_BY_SLUG[node.slug] || buildBaseAppGuide(node.slug),
    ])
  )
);

/**
 * Retourne le guide canonique d'une application à partir de son slug, ou `null` si inconnu.
 */
export function getAppGuideBySlug(slug) {
  const normalized = String(slug || '').trim().toLowerCase();
  return APP_GUIDES_BY_SLUG[normalized] || null;
}

export {
  AFINADOR_GUIDE,
  MOSTRADOR_GUIDE,
  ORGANIZADOR_GUIDE,
  SEQUENCIADOR_GUIDE,
  SEQUENCIADOR_MEDIA_BASE_URL,
  buildBaseAppGuide,
  filterPoleCards,
  getGuideLocalizedText,
  getReadyPlatforms,
  resolveMediaUrl,
};
