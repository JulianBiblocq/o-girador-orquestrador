/**
 * Assembleur Niveau 2 pour `/applications/cantador` :
 * réutilise dynamiquement les Articles 18 & 19 synchronisés depuis `o-girador-vocal-lab`
 * dans le Carnet d'Atelier (`vocal-culture`).
 */

import { CARNET_ARTICLES } from '../../carnet/carnetRegistry.js';

const CANTADOR_CARNET_ARTICLES = Object.freeze(
  CARNET_ARTICLES.filter((a) => a.relatedAppSlug === 'cantador' && a.category === 'vocal-culture')
);

const GRAMMAR_SUMMARY_ARTICLE = Object.freeze({
  id: 'cantador-memento-grammaire-v2',
  slugs: {
    fr: 'prononcer-portugais-bresilien-chante-sons-cles',
    pt: 'pronuncia-portugues-brasileiro-cantado-sons-chave',
  },
  title: {
    fr: 'Mémento rapide : Grammaire Vocale v2 & 6 règles de diction',
    pt: 'Resumo rápido: Gramática Vocal v2 & 6 regras de dicção',
  },
  summary: {
    fr: 'Rôles exacts de 0/𝄽, _, -, \', /, ─── et <u> + clés de prononciation brésilienne chantée.',
    pt: 'Papéis exatos de 0/𝄽, _, -, \', /, ─── e <u> + chaves de pronúncia brasileira cantada.',
  },
  steps: [
    { id: 'gv-0', title: { fr: '`0` / `𝄽` : silence vocal explicite (filtré hors karaoké).', pt: '`0` / `𝄽`: silêncio vocal explícito (oculto no karaokê).' } },
    { id: 'gv-u', title: { fr: '`_` : tenue de voyelle ou mélisme legato sans ré-attaque.', pt: '`_`: sustentação de vogal ou melisma legato sem novo ataque.' } },
    { id: 'gv-d', title: { fr: '`-` : coupe syllabique interne (bijection 1:1 avec `<u>` du Varal).', pt: '`-`: divisão silábica interna (bijeção 1:1 com `<u>` do Varal).' } },
    { id: 'gv-a', title: { fr: "`'` : élision vocalique ASCII (`E'O`, `d'água`) sur une subdivision.", pt: "`'`: elisão vocálica ASCII (`E'O`, `d'água`) na mesma subdivisão." } },
    { id: 'gv-s', title: { fr: '`/` : soudure de durée à cheval sur deux temps (`4/4`, `1/4/3`).', pt: '`/` : ligadura de duração entre dois tempos (`4/4`, `1/4/3`).' } },
  ],
});

const LEXICON_PREVIEW_ARTICLE = Object.freeze({
  id: 'cantador-apercu-lexique-31',
  slugs: {
    fr: 'lexique-toadas-maracatu-yoruba-voix',
    pt: 'lexico-toadas-maracatu-yoruba-voz',
  },
  title: {
    fr: 'Aperçu par thématique du lexique des Toadas (31 entrées bilingues)',
    pt: 'Visão por tema do léxico das Toadas (31 entradas bilíngues)',
  },
  summary: {
    fr: 'Couverture complète : Orixás & Yorùbá (8), Maracatu Nação & cortège (10), instruments (3), rôles vocaux (2) et studio vocal (8).',
    pt: 'Cobertura completa: Orixás e Yorùbá (8), Maracatu Nação e corte (10), instrumentos (3), papéis vocais (2) e estúdio vocal (8).',
  },
  steps: [
    { id: 'lx-1', title: { fr: 'Orixás & Yorùbá / Nagô (8) : Axé, Xangô, Oxum, Iemanjá, Ogum, Iansã, Orixá, Nagô.', pt: 'Orixás e Yorùbá / Nagô (8): Axé, Xangô, Oxum, Iemanjá, Ogum, Iansã, Orixá, Nagô.' } },
    { id: 'lx-2', title: { fr: 'Maracatu Nação & cortège (10) : Maracatu, Baque Virado vs Baque Solto, Nação, Toada, Loa, Mestre, Calunga, Dama do Paço, Rainha, Terreiro.', pt: 'Maracatu Nação e corte (10): Maracatu, Baque Virado vs Baque Solto, Nação, Toada, Loa, Mestre, Calunga, Dama do Paço, Rainha, Terreiro.' } },
    { id: 'lx-3', title: { fr: 'Instruments du cortège (3) : Alfaia, Gonguê, Agbê / Abê.', pt: 'Instrumentos do cortejo (3): Alfaia, Gonguê, Agbê / Abê.' } },
    { id: 'lx-4', title: { fr: 'Rôles vocaux (2) : Mestre/Mestra tirador(a) de toada / O Puxador, O Coro.', pt: 'Papéis vocais (2): Mestre/Mestra tirador(a) de toada / O Puxador, O Coro.' } },
    { id: 'lx-5', title: { fr: 'Studio & métrique (8) : Compasso, Anacruse, Andamento, Afinação, Melisma, Elisão, Tomada de voz, Clique guia.', pt: 'Estúdio e métrica (8): Compasso, Anacruse, Andamento, Afinação, Melisma, Elisão, Tomada de voz, Clique guia.' } },
  ],
});

export const CANTADOR_DEEP_REFERENCE_GROUPS = Object.freeze([
  Object.freeze({
    id: 'cantador-articles-carnet',
    title: Object.freeze({
      fr: 'Articles complets Chant & Culture du Carnet (Articles 18 & 19)',
      pt: 'Artigos completos Canto e Cultura do Caderno (Artigos 18 & 19)',
    }),
    articles: CANTADOR_CARNET_ARTICLES,
  }),
  Object.freeze({
    id: 'cantador-memento-diction-lexique',
    title: Object.freeze({
      fr: 'Mémentos rapides : Grammaire Vocale v2 & 31 termes du lexique',
      pt: 'Resumos rápidos: Gramática Vocal v2 & 31 termos do léxico',
    }),
    articles: Object.freeze([GRAMMAR_SUMMARY_ARTICLE, LEXICON_PREVIEW_ARTICLE]),
  }),
]);
