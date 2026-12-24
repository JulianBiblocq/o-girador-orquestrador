/**
 * Pôle 2 de Sequenciador : Écrire ses Rythmes (6 fiches d'action desktop).
 */

import { SEQ_POLE_2_PART_A } from './seqPole2PartA.js';
import { SEQ_POLE_2_PART_B } from './seqPole2PartB.js';

export const SEQ_POLE_2 = Object.freeze({
  id: 'pole-2',
  num: '02',
  title: Object.freeze({
    fr: 'Écrire ses Rythmes',
    pt: 'Escrever seus Ritmos',
  }),
  subtitle: Object.freeze({
    fr: 'Composer dans l’onglet Éditeur : peinture glissée, plages de pas, dynamique, variations, MIDI Learn et enregistrement REC Overdub.',
    pt: 'Compor na aba Editor: pintura arrastada, seleção de trechos, dinâmica, variações, MIDI Learn e gravação REC Overdub.',
  }),
  cards: Object.freeze([...SEQ_POLE_2_PART_A, ...SEQ_POLE_2_PART_B]),
});
