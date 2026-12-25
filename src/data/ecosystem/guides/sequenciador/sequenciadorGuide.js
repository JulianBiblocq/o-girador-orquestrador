/**
 * Fiche complète de l'application O Girador Sequenciador (synchronisée depuis `o-girador-sequenciador`).
 * Assemble le Panorama (Pôle 0), les 5 pôles desktop (27 fiches d'action, médias Mode Clair)
 * et le schéma bi-plateforme natif (desktop prête, mobile planifiée).
 */

import sequenciadorAppGuide from '../generated/sequenciadorAppGuide.json' with { type: 'json' };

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
  panorama: Object.freeze(sequenciadorAppGuide.panorama),
  baseHighlights: Object.freeze([]),
  platforms: Object.freeze([
    Object.freeze({
      id: 'desktop',
      label: Object.freeze({
        fr: 'Version Ordinateur',
        pt: 'Versão Computador',
      }),
      status: 'ready',
      poles: Object.freeze(sequenciadorAppGuide.poles),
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
