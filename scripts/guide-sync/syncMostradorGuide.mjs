/**
 * Extracteur du Guide Interactif de Mostrador (Panorama + 4 pôles / 12 fiches `mo-01`..`mo-12`)
 * depuis `o-girador-organizador` (lecture seule, Mode Clair uniquement).
 * Écrit `src/data/ecosystem/guides/generated/mostradorAppGuide.json` (zéro collision
 * avec `mostradorSourceGuides.json` du Niveau 2).
 */

import { MOSTRADOR_MEDIA_BASE_URL } from '../../src/data/ecosystem/guides/guideSchemaHelpers.js';
import { syncLightAppGuide } from './organizadorMostradorGuideSyncHelper.mjs';

/** Synchronise le guide applicatif Mostrador (12 fiches, 12 médias `-light`). */
export async function syncMostradorGuide({ orquestradorRoot, server }) {
  return syncLightAppGuide({
    orquestradorRoot,
    server,
    label: 'Mostrador',
    guideEntryRel: 'src/data/guide/mostrador/index.js',
    outputRel: 'src/data/ecosystem/guides/generated/mostradorAppGuide.json',
    baseUrl: MOSTRADOR_MEDIA_BASE_URL,
    expectedPoles: 4,
    expectedCards: 12,
    levelMapper: (lvl) => (lvl === 'visitor' ? 'practice' : 'studio'),
    diagramMap: {},
    exportsMap: {
      pole0: 'MOSTRADOR_POLE_0_PANORAMA',
      panorama: 'MOSTRADOR_PANORAMA',
      poles: 'MOSTRADOR_GUIDE_POLES',
    },
  });
}
