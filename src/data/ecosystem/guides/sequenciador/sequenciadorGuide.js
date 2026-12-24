/**
 * Fiche complète de l'application O Girador Sequenciador (Lot D).
 * Assemble le Panorama (Pôle 0), les 5 pôles desktop (27 fiches d'action)
 * et le schéma bi-plateforme natif (desktop prête, mobile planifiée).
 */

import { SEQ_POLE_0_PANORAMA } from './seqPole0Panorama.js';
import { SEQ_POLE_1 } from './seqPole1.js';
import { SEQ_POLE_2 } from './seqPole2.js';
import { SEQ_POLE_3 } from './seqPole3.js';
import { SEQ_POLE_4 } from './seqPole4.js';
import { SEQ_POLE_5 } from './seqPole5.js';

export const SEQUENCIADOR_GUIDE = Object.freeze({
  slug: 'sequenciador',
  name: 'Sequenciador',
  isComplete: true,
  hasSvgShowcase: true,
  theme: 'dark',
  tagline: Object.freeze({
    fr: 'Studio rythmique 360°, Balanço micro-temporel & Speed Trainer Cloud',
    pt: 'Estúdio rítmico 360°, Balanço microtemporal & Speed Trainer na Nuvem',
  }),
  intro: Object.freeze({
    fr: 'Écoutez le Baque à 360° en lecture protégée, isolez votre pupitre avec baguettes Ao Vivo, composez vos arrangements multipistes en 48 kHz et publiez vos boucles Cloud vers toute la troupe.',
    pt: 'Ouça o Baque em 360° com leitura protegida, isole seu naipe com baquetas Ao Vivo, componha arranjos multifaixa em 48 kHz e publique loops na Nuvem para todo o grupo.',
  }),
  audienceTags: Object.freeze([
    Object.freeze({ fr: 'Élèves & Percussionnistes', pt: 'Alunos & Percussionistas' }),
    Object.freeze({ fr: 'Mestres & Arrangeurs', pt: 'Mestres & Arranjadores' }),
    Object.freeze({ fr: 'Répétition, Rue & Studio', pt: 'Ensaio, Rua & Estúdio' }),
  ]),
  ctaUrlKey: 'sequenciador',
  panorama: SEQ_POLE_0_PANORAMA,
  baseHighlights: Object.freeze([]),
  platforms: Object.freeze([
    Object.freeze({
      id: 'desktop',
      label: Object.freeze({
        fr: 'Version Ordinateur',
        pt: 'Versão Computador',
      }),
      status: 'ready',
      poles: Object.freeze([
        SEQ_POLE_1,
        SEQ_POLE_2,
        SEQ_POLE_3,
        SEQ_POLE_4,
        SEQ_POLE_5,
      ]),
    }),
    Object.freeze({
      id: 'mobile',
      label: Object.freeze({
        fr: 'Mobile & Tablette',
        pt: 'Celular & Tablet',
      }),
      status: 'planned',
      poles: Object.freeze([]),
    }),
  ]),
});
