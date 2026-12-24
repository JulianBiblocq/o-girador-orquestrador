/**
 * Fiche complète à 2 niveaux de l'application O Girador Afinador (Lot E1).
 * - Niveau 1 : Panorama + Gravure SVG Cordel + 4 pôles / 12 fiches phares (Option A sans média factice)
 * - Niveau 2 : Accordéons HTML natifs (<details>) des 9 guides d'accordage & 7 fiches de lutherie
 *   reliés aux articles complets du Carnet d'Atelier (`/guides/...` & `/guides/pt/...`).
 */

import { AFINADOR_POLE_0_PANORAMA } from './afinadorPole0Panorama.js';
import { AFINADOR_POLE_1 } from './afinadorPole1.js';
import { AFINADOR_POLE_2 } from './afinadorPole2.js';
import { AFINADOR_POLE_3 } from './afinadorPole3.js';
import { AFINADOR_POLE_4 } from './afinadorPole4.js';
import { AFINADOR_DEEP_REFERENCE_GROUPS } from './afinadorDeepReferences.js';

export const AFINADOR_GUIDE = Object.freeze({
  slug: 'afinador',
  name: 'Afinador',
  isComplete: true,
  hasSvgShowcase: true,
  theme: 'dark',
  svgShowcaseCopy: Object.freeze({
    kicker: Object.freeze({
      fr: 'Schéma acoustique Cordel — Afinador',
      pt: 'Diagrama acústico Cordel — Afinador',
    }),
    title: Object.freeze({
      fr: 'Du Cadran Stroboscopique au Diapason Cloud de la Troupe',
      pt: 'Do Mostrador Estroboscópico ao Diapasão em Nuvem do Grupo',
    }),
    subtitle: Object.freeze({
      fr: 'Mesure impulsionnelle StrikeGate, calcul du La sur cloche (427–453 Hz auto / 415–466 Hz manuel) et ponts temps réel vers Sequenciador & Cantador.',
      pt: 'Medição impulsiva StrikeGate, cálculo do Lá pela campana (427–453 Hz auto / 415–466 Hz manual) e pontes em tempo real para Sequenciador & Cantador.',
    }),
  }),
  tagline: Object.freeze({
    fr: 'Accordeur acoustique multi-univers, Diapason de cloche & Banc de lutherie',
    pt: 'Afinador acústico multi-universos, Diapasão de campana & Bancada de luthieria',
  }),
  intro: Object.freeze({
    fr: 'Scellez l’empreinte sonore de votre batuque : mesurez vos fûts en salle bruyante avec StrikeGate, équilibrez chaque tirant en étoile, déduisez le diapason officiel depuis votre Gonguê et synchronisez toute la suite O Girador.',
    pt: 'Registre a identidade sonora do seu batuque: meça seus tambores em sala movimentada com StrikeGate, equilibre cada tirante em estrela, deduza o diapasão oficial a partir do Gonguê e sincronize toda a suíte O Girador.',
  }),
  audienceTags: Object.freeze([
    Object.freeze({ fr: 'Percussionnistes & Mestres', pt: 'Percussionistas & Mestres' }),
    Object.freeze({ fr: 'Luthiers & Référents Parc', pt: 'Luthiers & Referentes de Acervo' }),
    Object.freeze({ fr: 'Diapason [415–466 Hz] Cloud', pt: 'Diapasão [415–466 Hz] Nuvem' }),
  ]),
  ctaUrlKey: 'afinador',
  panorama: AFINADOR_POLE_0_PANORAMA,
  baseHighlights: Object.freeze([]),
  deepReferenceGroups: AFINADOR_DEEP_REFERENCE_GROUPS,
  platforms: Object.freeze([
    Object.freeze({
      id: 'bench',
      label: Object.freeze({
        fr: 'Atelier & Mobile PWA',
        pt: 'Oficina & Mobile PWA',
      }),
      status: 'ready',
      poles: Object.freeze([
        AFINADOR_POLE_1,
        AFINADOR_POLE_2,
        AFINADOR_POLE_3,
        AFINADOR_POLE_4,
      ]),
    }),
  ]),
});
