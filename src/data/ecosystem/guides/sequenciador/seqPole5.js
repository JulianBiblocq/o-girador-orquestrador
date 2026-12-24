/**
 * Pôle 5 de Sequenciador : Créer, Scanner & Exporter (5 fiches d'action desktop).
 * La création de la Roda (P5-5) ouvre logiquement le pôle avant l'impression, le scan et l'export.
 */

import { SEQ_POLE_5_PART_A } from './seqPole5PartA.js';
import { SEQ_POLE_5_PART_B } from './seqPole5PartB.js';

export const SEQ_POLE_5 = Object.freeze({
  id: 'pole-5',
  num: '05',
  title: Object.freeze({
    fr: 'Créer, Scanner & Exporter',
    pt: 'Criar, Digitalizar & Exportar',
  }),
  subtitle: Object.freeze({
    fr: 'Préparer la Roda, imprimer partitions et Mini-Rodas A4 Éco-Encre, scanner des feuilles manuscrites, graver les signaux et publier sur le Cloud.',
    pt: 'Preparar a Roda, imprimir partituras e Mini-Rodas A4 Eco-Tinta, digitalizar folhas à mão, gravar sinais e publicar na Nuvem.',
  }),
  cards: Object.freeze([...SEQ_POLE_5_PART_A, ...SEQ_POLE_5_PART_B]),
});
