/**
 * Tableau comparatif bilingue FR | PT-BR des 7 familles instrumentales de la Bula O Girador.
 * Consommé par `bulaNotationArticleBuilder.mjs`.
 */

export function buildBulaExamplesTable(techLabel) {
  const columns = [
    { fr: 'Famille instrumentale', pt: 'Família instrumental' },
    { fr: 'Portée', pt: 'Pauta' },
    { fr: 'Symboles clés', pt: 'Símbolos-chave' },
    { fr: 'Têtes de notes & nuances', pt: 'Cabeças de nota & nuances' },
    { fr: 'Techniques Bula', pt: 'Técnicas Bula' },
  ];

  const rows = [
    {
      instrument: { fr: 'Alfaia (Marcação, Meião, Repique)', pt: 'Alfaia (Marcação, Meião, Repique)' },
      batterNote: { fr: '1 ligne (hampe bas)', pt: '1 linha (haste abaixo)' },
      resonantNote: { fr: 'D/d, E/e, A, I, X, C', pt: 'D/d, E/e, A, I, X, C' },
      interval: { fr: 'Normal, (ghost), slash, ×, ⊗', pt: 'Normal, (ghost), barra, ×, ⊗' },
      character: {
        fr: `${techLabel('alfaia_dominant', 'fr')} • ${techLabel('alfaia_macaneta', 'fr')} • ${techLabel('alfaia_abafado', 'fr')} • ${techLabel('alfaia_bacalhau', 'fr')}`,
        pt: `${techLabel('alfaia_dominant', 'pt')} • ${techLabel('alfaia_macaneta', 'pt')} • ${techLabel('alfaia_abafado', 'pt')} • ${techLabel('alfaia_bacalhau', 'pt')}`,
      },
    },
    {
      instrument: { fr: 'Caixa & Tarol', pt: 'Caixa & Tarol' },
      batterNote: { fr: '1 ligne (hampe bas)', pt: '1 linha (haste abaixo)' },
      resonantNote: { fr: 'D/d, E/e, A/a, F/f, R/r, X, C', pt: 'D/d, E/e, A/a, F/f, R/r, X, C' },
      interval: { fr: 'MAJ = droite / min = gauche (A,F,R)', pt: 'MAI = direita / min = esquerda (A,F,R)' },
      character: {
        fr: `${techLabel('caixa_rimshot', 'fr')} • ${techLabel('caixa_fla', 'fr')} • ${techLabel('caixa_rufada', 'fr')}`,
        pt: `${techLabel('caixa_rimshot', 'pt')} • ${techLabel('caixa_fla', 'pt')} • ${techLabel('caixa_rufada', 'pt')}`,
      },
    },
    {
      instrument: { fr: 'Gonguê', pt: 'Gonguê' },
      batterNote: { fr: '1 ligne (hampe haut)', pt: '1 linha (haste acima)' },
      resonantNote: { fr: 'G/g, A/a, M', pt: 'G/g, A/a, M' },
      interval: { fr: 'Dessous (grave), dessus (aigu), slash', pt: 'Abaixo (grave), acima (aguda), barra' },
      character: {
        fr: `${techLabel('gongue_grave', 'fr')} • ${techLabel('gongue_aigu', 'fr')} • ${techLabel('gongue_mute', 'fr')}`,
        pt: `${techLabel('gongue_grave', 'pt')} • ${techLabel('gongue_aigu', 'pt')} • ${techLabel('gongue_mute', 'pt')}`,
      },
    },
    {
      instrument: { fr: 'Agbê / Abê', pt: 'Agbê / Abê' },
      batterNote: { fr: '1 ligne (hampe haut)', pt: '1 linha (haste acima)' },
      resonantNote: { fr: 'E/e, D/d, S, V', pt: 'E/e, D/d, S, V' },
      interval: { fr: 'Triangles ◀/◁, ▶/▷, ▲, ▼', pt: 'Triângulos ◀/◁, ▶/▷, ▲, ▼' },
      character: {
        fr: `${techLabel('agbe_basse', 'fr')} • ${techLabel('agbe_retour', 'fr')} • ${techLabel('agbe_salto', 'fr')} • ${techLabel('agbe_volta', 'fr')}`,
        pt: `${techLabel('agbe_basse', 'pt')} • ${techLabel('agbe_retour', 'pt')} • ${techLabel('agbe_salto', 'pt')} • ${techLabel('agbe_volta', 'pt')}`,
      },
    },
    {
      instrument: { fr: 'Mineiro / Ganzá', pt: 'Mineiro / Ganzá' },
      batterNote: { fr: '1 ligne (hampe haut)', pt: '1 linha (haste acima)' },
      resonantNote: { fr: 'P/p, L, T/t', pt: 'P/p, L, T/t' },
      interval: { fr: 'Triangles plein/vide, losange', pt: 'Triângulos cheio/vazio, losango' },
      character: {
        fr: `${techLabel('mineiro_pousser', 'fr')} • ${techLabel('mineiro_lateral', 'fr')} • ${techLabel('mineiro_tirer', 'fr')}`,
        pt: `${techLabel('mineiro_pousser', 'pt')} • ${techLabel('mineiro_lateral', 'pt')} • ${techLabel('mineiro_tirer', 'pt')}`,
      },
    },
    {
      instrument: { fr: 'Timbal', pt: 'Timbal' },
      batterNote: { fr: '5 lignes (auto Palmas 1 ligne)', pt: '5 linhas (auto Palmas 1 linha)' },
      resonantNote: { fr: 'G, D, P, O, F, S, T, V, C', pt: 'G, D, P, O, F, S, T, V, C' },
      interval: { fr: '□ droite / • gauche • losange/barré', pt: '□ direita / • esquerda • losango/barra' },
      character: {
        fr: `${techLabel('timbal_basse', 'fr')} • ${techLabel('timbal_preso', 'fr')} • ${techLabel('timbal_aberto', 'fr')} • ${techLabel('timbal_slap_ferme', 'fr')}`,
        pt: `${techLabel('timbal_basse', 'pt')} • ${techLabel('timbal_preso', 'pt')} • ${techLabel('timbal_aberto', 'pt')} • ${techLabel('timbal_slap_ferme', 'pt')}`,
      },
    },
    {
      instrument: { fr: 'Palmas & Apito du Mestre', pt: 'Palmas & Apito do Mestre' },
      batterNote: { fr: '1 ligne (hampe haut)', pt: '1 linha (haste acima)' },
      resonantNote: { fr: 'C (⊗) • L, l, /, . • B, b, /, .', pt: 'C (⊗) • L, l, /, . • B, b, /, .' },
      interval: { fr: '⊗ clap, soufflets <> , 3 trémolos', pt: '⊗ palma, cresc./dim. <>, 3 trêmolos' },
      character: {
        fr: `${techLabel('palmas_clap', 'fr')} • ${techLabel('apito_short', 'fr')} • ${techLabel('apito_long', 'fr')} • ${techLabel('barulho', 'fr')}`,
        pt: `${techLabel('palmas_clap', 'pt')} • ${techLabel('apito_short', 'pt')} • ${techLabel('apito_long', 'pt')} • ${techLabel('barulho', 'pt')}`,
      },
    },
  ];

  return {
    title: {
      fr: 'Référentiel des 7 familles instrumentales de la Bula O Girador',
      pt: 'Referência das 7 famílias instrumentais da Bula O Girador',
    },
    note: {
      fr: 'Synthèse synchronisée automatiquement depuis la table canonique de frappes et le dictionnaire bilingue d’O Girador Organizador.',
      pt: 'Síntese sincronizada automaticamente a partir da tabela canônica de toques e do dicionário bilíngue do O Girador Organizador.',
    },
    columns,
    rows,
  };
}
