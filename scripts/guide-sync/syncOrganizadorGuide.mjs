/**
 * Extracteur du Guide Interactif d'Organizador (Panorama + 5 pôles / 16 fiches `or-01`..`or-16`)
 * depuis `o-girador-organizador` (lecture seule, Mode Clair uniquement).
 * Écrit `src/data/ecosystem/guides/generated/organizadorAppGuide.json` (zéro collision
 * avec `organizadorDeepPoles.json` du Niveau 2).
 */

import { ORGANIZADOR_MEDIA_BASE_URL } from '../../src/data/ecosystem/guides/guideSchemaHelpers.js';
import { syncLightAppGuide } from './organizadorMostradorGuideSyncHelper.mjs';

const ORGANIZADOR_DIAGRAM_IDS = Object.freeze({
  'or-05': 'bula-percussion-staff',
  'or-07': 'alfaia_rope_crossing',
});

/** Synchronise le guide applicatif Organizador (16 fiches, 16 médias `-light`). */
export async function syncOrganizadorGuide({ orquestradorRoot, server }) {
  return syncLightAppGuide({
    orquestradorRoot,
    server,
    label: 'Organizador',
    guideEntryRel: 'src/data/guide/organizador/index.js',
    outputRel: 'src/data/ecosystem/guides/generated/organizadorAppGuide.json',
    baseUrl: ORGANIZADOR_MEDIA_BASE_URL,
    expectedPoles: 5,
    expectedCards: 16,
    levelMapper: (lvl) => (lvl === 'member' ? 'practice' : 'studio'),
    diagramMap: ORGANIZADOR_DIAGRAM_IDS,
    exportsMap: {
      pole0: 'ORGANIZADOR_POLE_0_PANORAMA',
      panorama: 'ORGANIZADOR_PANORAMA',
      poles: 'ORGANIZADOR_GUIDE_POLES',
    },
  });
}
