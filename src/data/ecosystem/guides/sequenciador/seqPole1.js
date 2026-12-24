/**
 * Pôle 1 de Sequenciador : Écouter, Isoler & Répéter (4 fiches d'action desktop).
 */

import { SEQ_POLE_1_PART_A } from './seqPole1PartA.js';
import { SEQ_POLE_1_PART_B } from './seqPole1PartB.js';

export const SEQ_POLE_1 = Object.freeze({
  id: 'pole-1',
  num: '01',
  title: Object.freeze({
    fr: 'Écouter, Isoler & Répéter',
    pt: 'Ouvir, Isolar & Ensaiar',
  }),
  subtitle: Object.freeze({
    fr: 'Lire le Baque à 360° ou à plat en sécurité totale, analyser chaque frappe au Popover et s’entraîner en autonomie.',
    pt: 'Ler o Baque em 360° ou em grade linear com total segurança, analisar cada golpe no Popover e ensaiar com autonomia.',
  }),
  cards: Object.freeze([...SEQ_POLE_1_PART_A, ...SEQ_POLE_1_PART_B]),
});
