/**
 * Registre central des guides applicatifs `/applications/:slug`.
 * Expose les 7 fiches complètes canoniques de l'écosystème O Girador.
 */

import { ECOSYSTEM_NODES } from '../index.js';
import {
  AFINADOR_MEDIA_BASE_URL,
  CANTADOR_MEDIA_BASE_URL,
  DANCADOR_MEDIA_BASE_URL,
  MOSTRADOR_MEDIA_BASE_URL,
  ORGANIZADOR_MEDIA_BASE_URL,
  SEQUENCIADOR_MEDIA_BASE_URL,
  buildAfinadorGuideMedia,
  buildBaseAppGuide,
  buildCantadorGuideMedia,
  buildDancadorGuideMedia,
  buildMostradorGuideMedia,
  buildOrganizadorGuideMedia,
  filterPoleCards,
  getGuideLocalizedText,
  getReadyPlatforms,
  resolveMediaUrl,
} from './guideSchemaHelpers.js';
import { SEQUENCIADOR_GUIDE } from './sequenciador/sequenciadorGuide.js';
import { AFINADOR_GUIDE } from './afinador/afinadorGuide.js';
import { ORGANIZADOR_GUIDE } from './organizador/organizadorGuide.js';
import { MOSTRADOR_GUIDE } from './mostrador/mostradorGuide.js';
import { CANTADOR_GUIDE } from './cantador/cantadorGuide.js';
import { DANCADOR_GUIDE } from './dancador/dancadorGuide.js';
import { ORQUESTRADOR_GUIDE } from './orquestrador/orquestradorGuide.js';

const COMPLETE_GUIDES_BY_SLUG = Object.freeze({
  sequenciador: SEQUENCIADOR_GUIDE,
  afinador: AFINADOR_GUIDE,
  organizador: ORGANIZADOR_GUIDE,
  mostrador: MOSTRADOR_GUIDE,
  cantador: CANTADOR_GUIDE,
  dancador: DANCADOR_GUIDE,
  orquestrador: ORQUESTRADOR_GUIDE,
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
  AFINADOR_MEDIA_BASE_URL,
  CANTADOR_GUIDE,
  CANTADOR_MEDIA_BASE_URL,
  DANCADOR_GUIDE,
  DANCADOR_MEDIA_BASE_URL,
  MOSTRADOR_GUIDE,
  MOSTRADOR_MEDIA_BASE_URL,
  ORGANIZADOR_GUIDE,
  ORGANIZADOR_MEDIA_BASE_URL,
  ORQUESTRADOR_GUIDE,
  SEQUENCIADOR_GUIDE,
  SEQUENCIADOR_MEDIA_BASE_URL,
  buildAfinadorGuideMedia,
  buildBaseAppGuide,
  buildCantadorGuideMedia,
  buildDancadorGuideMedia,
  buildMostradorGuideMedia,
  buildOrganizadorGuideMedia,
  filterPoleCards,
  getGuideLocalizedText,
  getReadyPlatforms,
  resolveMediaUrl,
};
