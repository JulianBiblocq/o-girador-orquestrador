/**
 * Fiche complète à 2 niveaux de l'application O Girador Organizador (Lot E2).
 * - Niveau 1 : Panorama + Gravure SVG Cordel + 4 pôles / 16 fiches phares (Option A)
 * - Niveau 2 : Accordéons `<details><summary>` couvrant les 12 pôles fonctionnels
 *   (guides synchronisés + doubles vues Membre / Bureau + article Carnet Bula).
 */

import { ORGANIZADOR_POLE_0_PANORAMA } from './organizadorPole0Panorama.js';
import { ORGANIZADOR_POLE_1 } from './organizadorPole1.js';
import { ORGANIZADOR_POLE_2 } from './organizadorPole2.js';
import { ORGANIZADOR_POLE_3 } from './organizadorPole3.js';
import { ORGANIZADOR_POLE_4 } from './organizadorPole4.js';
import { ORGANIZADOR_DEEP_REFERENCE_GROUPS } from './organizadorDeepReferences.js';

export const ORGANIZADOR_GUIDE = Object.freeze({
  slug: 'organizador',
  name: 'Organizador',
  isComplete: true,
  hasSvgShowcase: true,
  theme: 'light',
  svgShowcaseCopy: Object.freeze({
    kicker: Object.freeze({
      fr: 'Schéma d’architecture Cordel — Organizador',
      pt: 'Diagrama de arquitetura Cordel — Organizador',
    }),
    title: Object.freeze({
      fr: 'Les 4 piliers associatifs & les 6 ponts O Girador',
      pt: 'Os 4 pilares associativos & as 6 pontes O Girador',
    }),
    subtitle: Object.freeze({
      fr: 'Un socle unique (SSOT) qui alimente le portail Mostrador, le parc Afinador, le studio Sequenciador, Cantador, Dançador et Orquestrador.',
      pt: 'Uma base única (SSOT) que alimenta o portal Mostrador, o acervo Afinador, o estúdio Sequenciador, Cantador, Dançador e Orquestrador.',
    }),
  }),
  deepAccordionCopy: Object.freeze({
    kicker: Object.freeze({
      fr: 'Niveau 2 — Référentiel des 12 pôles',
      pt: 'Nível 2 — Referência dos 12 polos',
    }),
    title: Object.freeze({
      fr: 'Tous les guides détaillés d’Organizador (Double Vue Membre / Bureau)',
      pt: 'Todos os guias detalhados do Organizador (Dupla Visão Integrante / Diretoria)',
    }),
    subtitle: Object.freeze({
      fr: 'Dépliez chaque pôle pour consulter les procédures pas-à-pas, les doubles points de vue Membre/Bureau et ouvrir la fiche Bula du Carnet d’Atelier.',
      pt: 'Abra cada polo para ler os procedimentos passo a passo, as duplas visões Integrante/Diretoria e acessar a ficha Bula no Caderno de Oficina.',
    }),
  }),
  tagline: Object.freeze({
    fr: 'Gestion d’association, Agenda, Répertoire Bula, Lutherie & Trésorerie',
    pt: 'Gestão de associação, Programação, Repertório Bula, Luthieria & Tesouraria',
  }),
  intro: Object.freeze({
    fr: 'Centralisez toute la vie de votre collectif dans un espace bilingue cloisonné par droits : convocations, sondages par pupitre, partitions Bula, parc chiffré en pouces, costumes, diffusion pro et pilotage de Mostrador.',
    pt: 'Centralize toda a vida do seu coletivo em um espaço bilíngue com permissões: chamadas, enquetes por naipe, partituras Bula, acervo em polegadas, figurinos, difusão de shows e controle do Mostrador.',
  }),
  audienceTags: Object.freeze([
    Object.freeze({ fr: 'Membres & Musiciens', pt: 'Integrantes & Músicos' }),
    Object.freeze({ fr: 'Mestres & Formateurs', pt: 'Mestres & Instrutores' }),
    Object.freeze({ fr: 'Bureau, Lutherie & Diffusion', pt: 'Diretoria, Luthieria & Difusão' }),
  ]),
  ctaUrlKey: 'organizador',
  panorama: ORGANIZADOR_POLE_0_PANORAMA,
  baseHighlights: Object.freeze([]),
  deepReferenceGroups: ORGANIZADOR_DEEP_REFERENCE_GROUPS,
  platforms: Object.freeze([
    Object.freeze({
      id: 'association',
      label: Object.freeze({
        fr: 'Espace Troupe & Bureau',
        pt: 'Espaço Grupo & Diretoria',
      }),
      status: 'ready',
      poles: Object.freeze([
        ORGANIZADOR_POLE_1,
        ORGANIZADOR_POLE_2,
        ORGANIZADOR_POLE_3,
        ORGANIZADOR_POLE_4,
      ]),
    }),
  ]),
});
