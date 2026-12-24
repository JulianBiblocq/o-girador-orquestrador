/**
 * Constructeurs bilingues FR | PT-BR des articles 18 et 19 du Carnet d'Atelier :
 * - Article 18 : 6 cartes phonétiques du portugais brésilien chanté + Grammaire Vocale v2
 * - Article 19 : Lexique des Toadas (31 entrées : Orixás/Yorùbá, Maracatu, instruments, voix, studio)
 */

import { normalizeRule0Deep } from './rule0Normalizer.mjs';
import { VOCAL_GRAMMAR_TABLE_ROWS } from './cantadorGrammarTableData.mjs';

export function buildPortuguesePronunciationArticle({ soundCards, trFr, trBr, grammarVersion }) {
  const cardSteps = soundCards.map((card) => ({
    id: `phonetique-${card.id}`,
    title: {
      fr: `${trFr[card.titleKey]} — ${card.symbol}`,
      pt: `${trBr[card.titleKey]} — ${card.symbol}`,
    },
    body: {
      fr: `${trFr[card.ruleKey]} Exemples clés du répertoire : ${card.examples.join(', ')}.`,
      pt: `${trBr[card.ruleKey]} Exemplos-chave do repertório: ${card.examples.join(', ')}.`,
    },
    tip: {
      fr: `Écoute modèle dans Cantador (Livret Treino, carte « ${card.symbol} ») : ${card.speechSample}.`,
      pt: `Escuta modelo no Cantador (Livreto Treino, cartão « ${card.symbol} »): ${card.speechSample}.`,
    },
  }));

  cardSteps.push({
    id: 'grammaire-vocale-v2',
    title: {
      fr: `Grammaire Vocale Unifiée v${grammarVersion} : lire les durées sans collision`,
      pt: `Gramática Vocal Unificada v${grammarVersion}: ler durações sem colisão`,
    },
    body: {
      fr: 'Entre Organizador, Cantador et Sequenciador, chaque symbole possède un rôle unique : 0/𝄽 marque un silence explicite, _ prolonge la voyelle ou porte un mélisme legato, - découpe les syllabes internes, \' fusionne une élision vocalique, / soude une durée à cheval sur deux temps et ─── étend visuellement une note tenue.',
      pt: 'Entre Organizador, Cantador e Sequenciador, cada símbolo tem um papel único: 0/𝄽 marca silêncio explícito, _ prolonga a vogal ou carrega melisma legato, - separa sílabas internas, \' une uma elisão vocálica, / liga durações entre dois tempos e ─── estende visualmente uma nota sustentada.',
    },
    tip: {
      fr: 'Sur les fiches du Varal, la balise <u> signale le début de chaque syllabe en correspondance 1:1 avec le tiret « - » de l’Atelier Papier.',
      pt: 'Nas fichas do Varal, a tag <u> marca o início de cada sílaba em correspondência 1:1 com o hífen « - » da Oficina de Papel.',
    },
  });

  return normalizeRule0Deep({
    id: 'prononcer-portugais-bresilien-chante-sons-cles',
    category: 'vocal-culture',
    relatedAppSlug: 'cantador',
    secondaryAppSlug: 'sequenciador',
    diagramId: 'vocal-grammar-v2',
    locales: ['fr', 'pt-BR'],
    seoVerified: true,
    universeId: 'all',
    sourceType: 'official',
    authorAttribution: null,
    slugs: {
      fr: 'prononcer-portugais-bresilien-chante-sons-cles',
      pt: 'pronuncia-portugues-brasileiro-cantado-sons-chave',
    },
    title: {
      fr: 'Prononcer le portugais brésilien chanté : 6 sons clés & Grammaire Vocale v2',
      pt: 'Pronúncia do português brasileiro cantado: 6 sons-chave e Gramática Vocal v2',
    },
    subtitle: {
      fr: 'Les 6 cartes phonétiques du Nordeste & Yorùbá et la syntaxe des silences, mélismes et élisions.',
      pt: 'Os 6 cartões fonéticos do Nordeste e Yorùbá e a sintaxe de pausas, melismas e elisões.',
    },
    summary: {
      fr: 'Maîtrisez les nasales ão/-am, palatales nh/lh, x chuintant Yorùbá, finales douces -o/-e, r battu vs rr soufflé et ouvertures é/ó vs ê/ô avec le tableau complet de la Grammaire Vocale v2.',
      pt: 'Domine as nasais ão/-am, palatais nh/lh, x chiado Yorùbá, finais leves -o/-e, r simples vs rr soprado e aberturas é/ó vs ê/ô com a tabela completa da Gramática Vocal v2.',
    },
    seo: {
      fr: {
        title: 'Prononcer le portugais brésilien chanté (6 sons clés & Grammaire Vocale v2) | O Girador',
        description: 'Guide pratique FR/PT-BR de diction chantée (ão/-am, nh/lh, x Yorùbá, -o/-e, r/rr, é/ó vs ê/ô) et tableau de la Grammaire Vocale v2 de Cantador.',
      },
      pt: {
        title: 'Pronúncia do português brasileiro cantado (6 sons-chave e Gramática Vocal v2) | O Girador',
        description: 'Guia prático de dicção cantada (ão/-am, nh/lh, x Yorùbá, -o/-e, r/rr, é/ó vs ê/ô) e tabela da Gramática Vocal v2 do Cantador.',
      },
    },
    examplesTable: {
      title: { fr: 'Mémento de la Grammaire Vocale v2', pt: 'Resumo da Gramática Vocal v2' },
      note: {
        fr: 'Convention unifiée partagée par Organizador, Cantador et Sequenciador.',
        pt: 'Convenção unificada compartilhada por Organizador, Cantador e Sequenciador.',
      },
      columns: [
        { fr: 'Symbole', pt: 'Símbolo' },
        { fr: 'Rôle musical', pt: 'Papel musical' },
        { fr: 'Exemple', pt: 'Exemplo' },
        { fr: 'Comportement', pt: 'Comportamento' },
        { fr: 'Note technique', pt: 'Nota técnica' },
      ],
      rows: VOCAL_GRAMMAR_TABLE_ROWS,
    },
    steps: cardSteps,
  });
}

function buildThemeStep(id, titleFr, titlePt, items) {
  return {
    id,
    title: { fr: `${titleFr} (${items.length})`, pt: `${titlePt} (${items.length})` },
    body: {
      fr: items.map((it) => `${it.br} (${it.phonetique}) : ${it.fr}`).join(' • '),
      pt: items.map((it) => `${it.br} (${it.phonetique}): ${it.pt}`).join(' • '),
    },
    tip: {
      fr: items.map((it) => `${it.br} — ${it.conseilDiction}`).join(' | '),
      pt: items.map((it) => `${it.br} — ${it.conseilDictionPt}`).join(' | '),
    },
  };
}

export function buildToadaLexiconArticle({ entries }) {
  const byId = new Map(entries.map((item) => [item.id, item]));
  const pick = (ids) => ids.map((id) => byId.get(id)).filter(Boolean);

  const orixasIds = ['axe', 'xango', 'oxum', 'yemanja', 'ogum', 'iansa', 'orixa', 'nago'];
  const maracatuIds = ['calunga', 'dama_do_paco', 'terreiro', 'rainha', 'maracatu', 'baque_virado', 'nacao', 'toada', 'loa', 'mestre'];
  const instrumentsIds = ['alfaia', 'gongue', 'agbe'];
  const voiceRolesIds = ['puxador', 'coro'];
  const studioIds = ['compasso', 'anacruse', 'andamento', 'afinacao', 'melisma', 'elisao', 'tomada', 'clique_guia'];

  const themeOf = (id) => {
    if (orixasIds.includes(id)) return { fr: 'Orixás & Yorùbá', pt: 'Orixás e Yorùbá' };
    if (maracatuIds.includes(id)) return { fr: 'Maracatu Nação', pt: 'Maracatu Nação' };
    if (instrumentsIds.includes(id)) return { fr: 'Instrument', pt: 'Instrumento' };
    if (voiceRolesIds.includes(id)) return { fr: 'Rôle vocal', pt: 'Papel vocal' };
    return { fr: 'Studio & Métrique', pt: 'Estúdio e Métrica' };
  };

  return normalizeRule0Deep({
    id: 'lexique-toadas-maracatu-yoruba-voix',
    category: 'vocal-culture',
    relatedAppSlug: 'cantador',
    secondaryAppSlug: 'organizador',
    diagramId: null,
    locales: ['fr', 'pt-BR'],
    seoVerified: true,
    universeId: 'maracatu',
    sourceType: 'official',
    authorAttribution: null,
    slugs: {
      fr: 'lexique-toadas-maracatu-yoruba-voix',
      pt: 'lexico-toadas-maracatu-yoruba-voz',
    },
    title: {
      fr: 'Lexique des Toadas : Maracatu, Yorùbá, Instruments & Voix (31 entrées)',
      pt: 'Léxico das Toadas: Maracatu, Yorùbá, Instrumentos e Voz (31 entradas)',
    },
    subtitle: {
      fr: 'Définitions bilingues FR | PT-BR, phonétique naturelle et conseils de diction chantée.',
      pt: 'Definições bilíngues FR | PT-BR, fonética natural e dicas de dicção cantada.',
    },
    summary: {
      fr: 'Référentiel complet des 31 mots essentiels rencontrés dans les toadas de Maracatu Nação (Baque Virado et Baque Solto) : Orixás, cortège royal, Alfaia, Gonguê, Agbê / Abê, rôles vocaux et studio.',
      pt: 'Referência completa das 31 palavras essenciais das toadas de Maracatu Nação (Baque Virado e Baque Solto): Orixás, corte real, Alfaia, Gonguê, Agbê / Abê, papéis vocais e estúdio.',
    },
    seo: {
      fr: {
        title: 'Lexique des Toadas de Maracatu, Yorùbá & Voix (31 entrées FR/PT-BR) | O Girador',
        description: 'Les 31 termes essentiels des toadas de Maracatu Nação : Orixás, Yorùbá/Nagô, Baque Virado vs Baque Solto, Agbê/Abê, Puxador/Coro et studio vocal.',
      },
      pt: {
        title: 'Léxico das Toadas de Maracatu, Yorùbá e Voz (31 entradas) | O Girador',
        description: 'Os 31 termos essenciais das toadas de Maracatu Nação: Orixás, Yorùbá/Nagô, Baque Virado vs Baque Solto, Agbê/Abê, Puxador/Coro e estúdio vocal.',
      },
    },
    examplesTable: {
      title: { fr: 'Index synthétique des 31 termes', pt: 'Índice sintético dos 31 termos' },
      note: {
        fr: 'Chaque entrée inclut sa prononciation chantée et son conseil de diction extrait de Cantador.',
        pt: 'Cada entrada traz sua pronúncia cantada e dica de dicção extraída do Cantador.',
      },
      columns: [
        { fr: 'Terme', pt: 'Termo' },
        { fr: 'Thématique', pt: 'Tema' },
        { fr: 'Définition', pt: 'Definição' },
        { fr: 'Phonétique', pt: 'Fonética' },
        { fr: 'Conseil de diction', pt: 'Dica de dicção' },
      ],
      rows: entries.map((it) => ({
        instrument: { fr: it.br, pt: it.br },
        batterNote: themeOf(it.id),
        resonantNote: { fr: it.fr, pt: it.pt },
        interval: { fr: it.phonetique, pt: it.phonetique },
        character: { fr: it.conseilDiction, pt: it.conseilDictionPt },
      })),
    },
    steps: [
      buildThemeStep('lex-orixas-yoruba', 'Orixás & héritage Yorùbá / Nagô', 'Orixás e herança Yorùbá / Nagô', pick(orixasIds)),
      buildThemeStep('lex-maracatu-corte', 'Maracatu Nação (Baque Virado vs Baque Solto) & cortège', 'Maracatu Nação (Baque Virado vs Baque Solto) e corte', pick(maracatuIds)),
      buildThemeStep('lex-instruments', 'Instruments du cortège (dont Agbê / Abê)', 'Instrumentos do cortejo (incluindo Agbê / Abê)', pick(instrumentsIds)),
      buildThemeStep('lex-roles-vocaux', 'Rôles vocaux : Mestre/Mestra tirador(a), Puxador & Coro', 'Papéis vocais: Mestre/Mestra tirador(a), Puxador e Coro', pick(voiceRolesIds)),
      buildThemeStep('lex-studio-metrique', 'Studio vocal, métrique & phrasé', 'Estúdio vocal, métrica e fraseado', pick(studioIds)),
    ],
  });
}
