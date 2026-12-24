/**
 * Pôle 4 de Sequenciador : Accorder, Balanço & Mixer (8 fiches d'action desktop).
 */

import { SEQ_POLE_4_PART_A } from './seqPole4PartA.js';
import { SEQ_POLE_4_PART_B } from './seqPole4PartB.js';
import { SEQ_POLE_4_PART_C } from './seqPole4PartC.js';

export const SEQ_POLE_4 = Object.freeze({
  id: 'pole-4',
  num: '04',
  title: Object.freeze({
    fr: 'Accorder, Balanço & Mixer',
    pt: 'Afinar, Balanço & Mixar',
  }),
  subtitle: Object.freeze({
    fr: 'Régler la lutherie des peaux 48 kHz, sculpter le Balanço, mixer en Bus ou aux faders MIDI, spatialiser sur La Place 140° et calibrer le Bluetooth.',
    pt: 'Ajustar a lutheria das peles em 48 kHz, moldar o Balanço, mixar em Bus ou com faders MIDI, espacializar n’A Praça 140° e calibrar o Bluetooth.',
  }),
  cards: Object.freeze([
    ...SEQ_POLE_4_PART_A,
    ...SEQ_POLE_4_PART_B,
    ...SEQ_POLE_4_PART_C,
  ]),
});
