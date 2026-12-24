/**
 * Fiche complète à 2 niveaux de l'application O Girador Cantador (Lot E3).
 * - Niveau 1 : Panorama + Schéma SVG Grammaire Vocale v2 + 4 pôles / 12 fiches phares (Option A)
 * - Niveau 2 : Accordéons `<details><summary>` reliés aux Articles 18 & 19 du Carnet d'Atelier.
 */

import { CANTADOR_POLE_0_PANORAMA } from './cantadorPole0Panorama.js';
import { CANTADOR_POLE_1 } from './cantadorPole1.js';
import { CANTADOR_POLE_2 } from './cantadorPole2.js';
import { CANTADOR_POLE_3 } from './cantadorPole3.js';
import { CANTADOR_POLE_4 } from './cantadorPole4.js';
import { CANTADOR_DEEP_REFERENCE_GROUPS } from './cantadorDeepReferences.js';

export const CANTADOR_GUIDE = Object.freeze({
  slug: 'cantador',
  name: 'Cantador',
  isComplete: true,
  hasSvgShowcase: true,
  theme: 'light',
  svgShowcaseCopy: Object.freeze({
    kicker: Object.freeze({
      fr: 'Schéma vocal Cordel — Cantador',
      pt: 'Diagrama vocal Cordel — Cantador',
    }),
    title: Object.freeze({
      fr: 'Piano Roll *Mestre / Puxador* + *Coro* & Grammaire Vocale v2',
      pt: 'Piano Roll *Mestre / Puxador* + *Coro* & Gramática Vocal v2',
    }),
    subtitle: Object.freeze({
      fr: 'Alignement sur le diapason La [415–466 Hz] publié par Afinador et syntaxe claire des tenues, coupes syllabiques, élisions, soudures et silences.',
      pt: 'Alinhamento ao diapasão Lá [415–466 Hz] publicado pelo Afinador e sintaxe clara de sustentações, hífens, elisões, ligaduras e pausas.',
    }),
  }),
  deepAccordionCopy: Object.freeze({
    kicker: Object.freeze({
      fr: 'Niveau 2 — Chant & Culture (Articles 18 & 19)',
      pt: 'Nível 2 — Canto e Cultura (Artigos 18 & 19)',
    }),
    title: Object.freeze({
      fr: 'Prononciation brésilienne chantée, Grammaire Vocale v2 & Lexique des Toadas',
      pt: 'Pronúncia brasileira cantada, Gramática Vocal v2 & Léxico das Toadas',
    }),
    subtitle: Object.freeze({
      fr: 'Dépliez un mémento rapide ou ouvrez les articles complets synchronisés depuis Cantador (6 cartes phonétiques et 31 termes bilingues).',
      pt: 'Abra um resumo rápido ou acesse os artigos completos sincronizados do Cantador (6 cartões fonéticos e 31 termos bilíngues).',
    }),
  }),
  tagline: Object.freeze({
    fr: 'Laboratoire vocal Puxador/Coro, Ambitus, Karaoké 60 FPS & Diction des Toadas',
    pt: 'Laboratório vocal Puxador/Coro, Âmbito, Karaokê 60 FPS & Dicção das Toadas',
  }),
  intro: Object.freeze({
    fr: 'Travaillez les chants brésiliens dans un studio fidèle au terrain : cabine calée sur le diapason de la cloche, accompagnement percussions seules (`baqueAudioUrl`), Piano Roll en Grammaire Vocale v2, 6 cartes phonétiques PT-BR et partitions deux portées.',
    pt: 'Estude os cantos brasileiros em um estúdio fiel ao ensaio: cabine alinhada ao diapasão da campana, faixa só percussão (`baqueAudioUrl`), Piano Roll em Gramática Vocal v2, 6 cartões fonéticos PT-BR e partituras em duas pautas.',
  }),
  audienceTags: Object.freeze([
    Object.freeze({ fr: 'Mestres, Puxadores & Chœurs', pt: 'Mestres, Puxadores & Coros' }),
    Object.freeze({ fr: 'Grammaire Vocale v2', pt: 'Gramática Vocal v2' }),
    Object.freeze({ fr: '6 Cartes Phonétiques · 31 Termes', pt: '6 Cartões Fonéticos · 31 Termos' }),
  ]),
  ctaUrlKey: 'cantador',
  panorama: CANTADOR_POLE_0_PANORAMA,
  baseHighlights: Object.freeze([]),
  deepReferenceGroups: CANTADOR_DEEP_REFERENCE_GROUPS,
  platforms: Object.freeze([
    Object.freeze({
      id: 'studio-vocal',
      label: Object.freeze({
        fr: 'Cabine & Livret Treino',
        pt: 'Cabine & Livreto Treino',
      }),
      status: 'ready',
      poles: Object.freeze([
        CANTADOR_POLE_1,
        CANTADOR_POLE_2,
        CANTADOR_POLE_3,
        CANTADOR_POLE_4,
      ]),
    }),
  ]),
});
