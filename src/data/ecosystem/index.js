/**
 * Point d'entrée unique (barrel) des données canoniques de la Roda et des ponts O Girador.
 */

export {
  ECOSYSTEM_NODES,
  ECOSYSTEM_NODES_BY_SLUG,
} from './ecosystemNodes.js';

export { ECOSYSTEM_RING_AND_SATELLITE_BRIDGES } from './ecosystemBridgesRing.js';
export { ECOSYSTEM_CHORD_AND_HUB_BRIDGES } from './ecosystemBridgesChordsAndHub.js';

export {
  ECOSYSTEM_BRIDGES,
  ECOSYSTEM_BRIDGES_BY_ID,
  ECOSYSTEM_BRIDGES_BY_ANCHOR,
  normalizeEcosystemLocale,
  resolveLocalizedField,
  bridgeConnectsApp,
  getBridgesForApp,
} from './ecosystemBridges.js';

export { ECOSYSTEM_FIL_ROUGE_STEPS } from './ecosystemFilRouge.js';
