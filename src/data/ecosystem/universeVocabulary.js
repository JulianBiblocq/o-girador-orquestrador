/**
 * Vocabulaire musical et intitulés officiels bilingues (FR | PT-BR) des 5 univers O Girador.
 * Respecte strictement la Règle 0, zéro mot « IA » et zéro terme « Bateria » hors Samba.
 */

export const SUPPORTED_UNIVERSE_KEYS = Object.freeze([
  'maracatu',
  'batucada',
  'sambareggae',
  'samba',
  'capoeira',
]);

export const UNIVERSE_LABELS = Object.freeze({
  maracatu: { fr: 'Maracatu de Baque Virado', pt: 'Maracatu de Baque Virado' },
  batucada: { fr: 'Batucada', pt: 'Bloco de Rua' },
  sambareggae: { fr: 'Samba-Reggae & Blocos Afro', pt: 'Samba-Reggae & Blocos Afro' },
  samba: { fr: 'Bateria de Samba', pt: 'Bateria de Samba' },
  capoeira: { fr: 'Capoeira', pt: 'Capoeira' },
});

export const UNIVERSE_VOCABULARY = Object.freeze({
  maracatu: {
    fr: {
      rhythms: 'baques',
      chants: 'toadas',
      singerPair: 'puxador et chœur',
      tuningFocus: 'la cloche gonguê de référence, les alfaias, caixas et agbês',
      tuningShort: 'Caler les fûts sur le gonguê de référence',
      danceFocus: 'les pas et déplacements de cortège',
    },
    pt: {
      rhythms: 'baques',
      chants: 'toadas',
      singerPair: 'puxador e coro',
      tuningFocus: 'o gonguê de referência, as alfaias, caixas e agbês',
      tuningShort: 'Afinar os tambores pelo gonguê de referência',
      danceFocus: 'os passos e deslocamentos de cortejo',
    },
  },
  batucada: {
    fr: {
      rhythms: 'rythmes et breaks (breques)',
      chants: 'chants et appels vocaux',
      singerPair: 'soliste et chœur',
      tuningFocus: 'les surdos, caixas, repiques et agogôs',
      tuningShort: 'Accorder surdos, caixas, repiques et agogôs',
      danceFocus: 'les déplacements de défilé',
    },
    pt: {
      rhythms: 'ritmos e breques',
      chants: 'cantos e chamadas vocais',
      singerPair: 'solista e coro',
      tuningFocus: 'os surdos, caixas, repiques e agogôs',
      tuningShort: 'Afinar surdos, caixas, repiques e agogôs',
      danceFocus: 'os deslocamentos de desfile',
    },
  },
  sambareggae: {
    fr: {
      rhythms: 'grooves et levadas afro-bahianaises',
      chants: 'chants du bloco',
      singerPair: 'voix principale et chœur',
      tuningFocus: 'les surdos (fundo, dobra, resposta) et timbais',
      tuningShort: 'Étager surdos (fundo, dobra, resposta) et timbais',
      danceFocus: 'les chorégraphies de rue',
    },
    pt: {
      rhythms: 'grooves e levadas afro-baianas',
      chants: 'cantos do bloco',
      singerPair: 'voz principal e coro',
      tuningFocus: 'os surdos (fundo, dobra, resposta) e timbais',
      tuningShort: 'Escalonar surdos (fundo, dobra, resposta) e timbais',
      danceFocus: 'as coreografias de rua',
    },
  },
  samba: {
    fr: {
      rhythms: 'levadas et convenções par naipe',
      chants: 'sambas-enredo',
      singerPair: 'intérprete et chœur',
      tuningFocus: 'les surdos (primeira, segunda, terceira), caixas, repiniques et tamborins',
      tuningShort: 'Accorder surdos, caixas, repiniques et tamborins',
      danceFocus: 'les évolutions de défilé',
    },
    pt: {
      rhythms: 'levadas e convenções por naipe',
      chants: 'sambas-enredo',
      singerPair: 'intérprete e coro',
      tuningFocus: 'os surdos (primeira, segunda, terceira), caixas, repiniques e tamborins',
      tuningShort: 'Afinar surdos, caixas, repiniques e tamborins',
      danceFocus: 'as evoluções de desfile',
    },
  },
  capoeira: {
    fr: {
      rhythms: 'toques de roda',
      chants: 'ladainhas, chulas et corridos',
      singerPair: 'soliste et chœur',
      tuningFocus: 'les berimbaus (gunga, médio, viola), pandeiros et atabaque',
      tuningShort: 'Accorder berimbaus (gunga, médio, viola), pandeiros et atabaque',
      danceFocus: 'les mouvements dans la roda',
    },
    pt: {
      rhythms: 'toques de roda',
      chants: 'ladainhas, chulas e corridos',
      singerPair: 'solista e coro',
      tuningFocus: 'os berimbaus (gunga, médio, viola), pandeiros e atabaque',
      tuningShort: 'Afinar berimbaus (gunga, médio, viola), pandeiros e atabaque',
      danceFocus: 'os movimentos na roda',
    },
  },
});

export function normalizeUniverseKey(universe) {
  const key = String(universe || '').trim().toLowerCase().replace(/[^a-z]/g, '');
  return SUPPORTED_UNIVERSE_KEYS.includes(key) ? key : 'maracatu';
}

export function normalizeSummaryLang(language) {
  return String(language || 'fr').toLowerCase().startsWith('pt') ? 'pt' : 'fr';
}
