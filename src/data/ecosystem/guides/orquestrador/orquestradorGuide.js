/**
 * Fiche complète à 2 niveaux de l'application O Girador Orquestrador (Lot E3).
 * - Niveau 1 : Panorama + Gravure SVG Tour de Contrôle + 4 pôles / 12 fiches phares (Option A)
 * - Niveau 2 : Accordéons `<details><summary>` sur SSO, Points d'Axé & gouvernance multi-univers.
 */

import { ORQUESTRADOR_POLE_0_PANORAMA } from './orquestradorPole0Panorama.js';
import { ORQUESTRADOR_POLE_1 } from './orquestradorPole1.js';
import { ORQUESTRADOR_POLE_2 } from './orquestradorPole2.js';
import { ORQUESTRADOR_POLE_3 } from './orquestradorPole3.js';
import { ORQUESTRADOR_POLE_4 } from './orquestradorPole4.js';
import { ORQUESTRADOR_DEEP_REFERENCE_GROUPS } from './orquestradorDeepReferences.js';

export const ORQUESTRADOR_GUIDE = Object.freeze({
  slug: 'orquestrador',
  name: 'Orquestrador',
  isComplete: true,
  hasSvgShowcase: true,
  theme: 'light',
  svgShowcaseCopy: Object.freeze({
    kicker: Object.freeze({
      fr: 'Schéma d’architecture Cordel — Orquestrador',
      pt: 'Diagrama de arquitetura Cordel — Orquestrador',
    }),
    title: Object.freeze({
      fr: 'Tour de Contrôle, SSO 1-Clic, Catalogue, Terreiro & Points d’Axé',
      pt: 'Torre de Controle, SSO 1-Clique, Catálogo, Terreiro & Pontos de Axé',
    }),
    subtitle: Object.freeze({
      fr: 'Le hub central qui fédère les 6 applications satellites, la banque de savoir-faire partagée et les règles uniques de sécurité.',
      pt: 'O hub central que integra os 6 aplicativos satélites, o acervo compartilhado e as regras únicas de segurança.',
    }),
  }),
  deepAccordionCopy: Object.freeze({
    kicker: Object.freeze({
      fr: 'Niveau 2 — Architecture & Gouvernance',
      pt: 'Nível 2 — Arquitetura & Governança',
    }),
    title: Object.freeze({
      fr: 'SSO inter-sous-domaines, Points d’Axé & multi-univers',
      pt: 'SSO entre subdomínios, Pontos de Axé & multi-universos',
    }),
    subtitle: Object.freeze({
      fr: 'Comprendre le fonctionnement du compte unique, le cycle de valorisation des créations et la séparation stricte des univers.',
      pt: 'Entenda como funcionam a conta única, o ciclo de valorização das criações e a separação dos universos.',
    }),
  }),
  tagline: Object.freeze({
    fr: 'Hub central, Compte SSO 1-clic, Catalogue public, Terreiro & Points d’Axé',
    pt: 'Hub central, Conta SSO 1-clique, Catálogo público, Terreiro & Pontos de Axé',
  }),
  intro: Object.freeze({
    fr: 'Pilotez l’ensemble de la suite O Girador depuis une tour de contrôle unique : authentification SSO vers les 6 satellites, pré-écoute légère du Catalogue public, échanges du Terreiro rémunérés en Points d’Axé et cartographie complète des ponts.',
    pt: 'Gerencie toda a suíte O Girador a partir de uma torre de controle única: acesso SSO aos 6 satélites, pré-escuta leve do Catálogo público, trocas do Terreiro em Pontos de Axé e mapa completo das pontes.',
  }),
  audienceTags: Object.freeze([
    Object.freeze({ fr: 'Mestres & Collectifs', pt: 'Mestres & Coletivos' }),
    Object.freeze({ fr: 'SSO 1-Clic & SSOT', pt: 'SSO 1-Clique & SSOT' }),
    Object.freeze({ fr: 'Terreiro & Points d’Axé', pt: 'Terreiro & Pontos de Axé' }),
  ]),
  ctaUrlKey: 'orquestrador',
  panorama: ORQUESTRADOR_POLE_0_PANORAMA,
  baseHighlights: Object.freeze([]),
  deepReferenceGroups: ORQUESTRADOR_DEEP_REFERENCE_GROUPS,
  platforms: Object.freeze([
    Object.freeze({
      id: 'hub-central',
      label: Object.freeze({
        fr: 'Hub Central & Réseau',
        pt: 'Hub Central & Rede',
      }),
      status: 'ready',
      poles: Object.freeze([
        ORQUESTRADOR_POLE_1,
        ORQUESTRADOR_POLE_2,
        ORQUESTRADOR_POLE_3,
        ORQUESTRADOR_POLE_4,
      ]),
    }),
  ]),
});
