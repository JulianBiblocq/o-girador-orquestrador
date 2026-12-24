/**
 * Pôle 3 de Sequenciador : Arranger & Chanter (4 fiches d'action desktop).
 */

import { SEQ_POLE_3_PART_A } from './seqPole3PartA.js';
import { SEQ_POLE_3_PART_B } from './seqPole3PartB.js';

export const SEQ_POLE_3 = Object.freeze({
  id: 'pole-3',
  num: '03',
  title: Object.freeze({
    fr: 'Arranger & Chanter',
    pt: 'Arranjar & Cantar',
  }),
  subtitle: Object.freeze({
    fr: 'Bâtir le conducteur multipiste et les Sections Globales dans la Timeline DAW, sculpter tempos, chanter la Toada et travailler sur 2 écrans.',
    pt: 'Construir o arranjo e as Seções Globais na Linha do Tempo DAW, moldar andamentos, cantar a Toada e trabalhar em 2 telas.',
  }),
  cards: Object.freeze([...SEQ_POLE_3_PART_A, ...SEQ_POLE_3_PART_B]),
});
