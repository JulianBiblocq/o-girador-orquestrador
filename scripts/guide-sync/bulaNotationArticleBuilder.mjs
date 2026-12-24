/**
 * Constructeur pédagogique bilingue FR | PT-BR du 17e article du Carnet d'Atelier :
 * « Lire une Bula & tablature percussions brésiliennes ».
 * Consomme directement les libellés vérifiés issus d'`o-girador-organizador`.
 */

import { normalizeRule0Deep } from './rule0Normalizer.mjs';
import { buildBulaExamplesTable } from './bulaNotationTableData.mjs';

export function buildBulaNotationArticle({
  techLabel,
  equipLabel,
  timbalHandFr,
  timbalHandPt,
  verifiedSymbolsCount,
}) {
  const steps = [
    {
      id: 'bula-principes-portees',
      title: { fr: 'Comprendre une Bula et choisir la bonne portée (1 ligne vs 5 lignes)', pt: 'Entender a Bula e escolher a pauta certa (1 linha vs 5 linhas)' },
      body: {
        fr: 'Dans O Girador, la Bula (légende dynamique) accompagne chaque partition pour associer sans ambiguïté un emplacement graphique à un geste corporel. Les fûts et accessoires à deux zones (Alfaia, Caixa, Tarol, Gonguê, Agbê, Mineiro, Palmas, Apito) s’écrivent sur une portée épurée à 1 ligne (au-dessus, sur la ligne, en dessous). Seul le Timbal utilise une portée à 5 lignes (bascule automatique en Palmas 1 ligne si la piste ne contient que des frappes C/c).',
        pt: 'No O Girador, a Bula (legenda dinâmica) acompanha cada partitura para ligar sem ambiguidade cada símbolo gráfico ao gesto corporal. Os tambores e acessórios de duas zonas usam pauta limpa de 1 linha (acima, na linha, abaixo). Apenas o Timbal usa pauta de 5 linhas (alternando automaticamente para Palmas em 1 linha quando a trilha só tem toques C/c).',
      },
      tip: {
        fr: 'L’orientation des hampes distingue immédiatement les rôles : hampes en bas sur Alfaias et Caixa/Tarol ; hampes en haut sur Gonguê, Agbê, Mineiro, Palmas et Apito.',
        pt: 'A direção das hastes separa rapidamente os naipes: hastes para baixo em Alfaias e Caixa/Tarol; hastes para cima em Gonguê, Agbê, Mineiro, Palmas e Apito.',
      },
    },
    {
      id: 'bula-nuances-glyphes',
      title: { fr: 'Déchiffrer les nuances, majuscules/minuscules et têtes de notes', pt: 'Decifrar nuances, maiúsculas/minúsculas e cabeças de nota' },
      body: {
        fr: 'Sur les grilles et dans les partitions gravées, la majuscule désigne un coup franc ou accentué (volume fort ou frappe ouverte), tandis que la minuscule code une nuance faible ou une ghost note affichée entre parenthèses (d). Les têtes spéciales précisent la technique : note barrée pour abafado, rimshot ou bacalhau ; croix × pour aro (cerclage) ; croix cerclée ⊗ pour clic de baguettes ou palma ; triple barre de trémolo pour rufada ou barulho ; petite note d’agrément pour le fla/flam.',
        pt: 'Nas grades e partituras gravadas, a letra maiúscula representa um toque firme ou acentuado, enquanto a minúscula indica toque fraco ou ghost note entre parênteses (d). As cabeças especiais definem a técnica: nota cortada para abafado, rimshot ou bacalhau; × para aro; ⊗ para clique de baquetas ou palma; três barras de trêmolo para rufada ou barulho; apojatura pequena para fla/flam.',
      },
      tip: {
        fr: `Le moteur d’Organizador vérifie automatiquement ${verifiedSymbolsCount} combinaisons de frappes canoniques entre le Sequenciador et l’export MusicXML 4.0.`,
        pt: `O motor do Organizador valida automaticamente ${verifiedSymbolsCount} combinações canônicas de toques entre o Sequenciador e a exportação MusicXML 4.0.`,
      },
    },
    {
      id: 'bula-alfaia',
      title: { fr: 'Alfaia : équipements et lecture main dominante / main faible', pt: 'Alfaia: equipamentos e leitura mão dominante / mão fraca' },
      body: {
        fr: `Sur Marcação, Meião et Repique, trois équipements sont déclarés dans la Bula : ${equipLabel('macaneta', 'fr')}, ${equipLabel('fina', 'fr')} et ${equipLabel('bacalhau', 'fr')}. Au-dessus de la ligne se lit la ${techLabel('alfaia_dominant', 'fr')} (D / d) ; en dessous se lit la ${techLabel('alfaia_macaneta', 'fr')} (E / e). En mode gaucher, la permutation D↔E et d↔e est appliquée automatiquement sans casser le sens musical.`,
        pt: `Em Marcação, Meião e Repique, três equipamentos aparecem na Bula: ${equipLabel('macaneta', 'pt')}, ${equipLabel('fina', 'pt')} e ${equipLabel('bacalhau', 'pt')}. Acima da linha lê-se a ${techLabel('alfaia_dominant', 'pt')} (D / d); abaixo lê-se a ${techLabel('alfaia_macaneta', 'pt')} (E / e). No modo canhoto, a troca D↔E e d↔e ocorre automaticamente.`,
      },
      tip: {
        fr: 'Ne confondez pas Abafado (A : tête oblique sous la ligne) et Bacalhau (I : tête barrée avec fouet sur le fût ou la peau).',
        pt: 'Não confunda Abafado (A: cabeça barra inclinada abaixo da linha) com Bacalhau (I: cabeça cortada com toque de vareta fina).',
      },
    },
    {
      id: 'bula-caixa-tarol',
      title: { fr: 'Caixa & Tarol : règle stricte de casse sur A/a, F/f et R/r', pt: 'Caixa & Tarol: regra rígida de caixa alta/baixa em A/a, F/f e R/r' },
      body: {
        fr: `Pour la Caixa et le Tarol, D/d et E/e codent les frappes simples (forte ou coup faible). En revanche, sur A/a (${techLabel('caixa_rimshot', 'fr')}), F/f (${techLabel('caixa_fla', 'fr')}) et R/r (${techLabel('caixa_rufada', 'fr')}), la casse indique strictement la MAIN (majuscule = main droite au-dessus, minuscule = main gauche en dessous), jamais une ghost note.`,
        pt: `Na Caixa e no Tarol, D/d e E/e indicam toques simples (forte ou fraco). Já em A/a (${techLabel('caixa_rimshot', 'pt')}), F/f (${techLabel('caixa_fla', 'pt')}) e R/r (${techLabel('caixa_rufada', 'pt')}), maiúscula ou minúscula define exclusivamente a MÃO (maiúscula = direita acima, minúscula = esquerda abaixo), nunca uma ghost note.`,
      },
      tip: {
        fr: 'Les repères X (Aro) et C (Clic baguettes) sont partagés à l’identique entre Alfaias, Caixa et Tarol.',
        pt: 'Os símbolos X (Aro) e C (Clique de baquetas) são idênticos entre Alfaias, Caixa e Tarol.',
      },
    },
    {
      id: 'bula-cloches-hochets',
      title: { fr: 'Gonguê, Agbê / Abê et Mineiro / Ganzá : zones et triangles directionnels', pt: 'Gonguê, Agbê / Abê e Mineiro / Ganzá: zonas e triângulos direcionais' },
      body: {
        fr: `Sur le Gonguê, deux zones claires organisent la ligne : ${techLabel('gongue_grave', 'fr')} (G en dessous) et ${techLabel('gongue_aigu', 'fr')} (A au-dessus), complétées par M (${techLabel('gongue_mute', 'fr')}). L’Agbê / Abê emploie des triangles horizontaux (◀ paume gauche basse, ▶ retour droite filet) et verticaux (▲ Salto, ▼ Volta). Le Mineiro / Ganzá note les allers-retours en triangles haut/bas (P pousser, T tirer) et le coup latéral (L).`,
        pt: `No Gonguê, duas regiões organizam a linha: ${techLabel('gongue_grave', 'pt')} (G abaixo) e ${techLabel('gongue_aigu', 'pt')} (A acima), além de M (${techLabel('gongue_mute', 'pt')}). O Agbê / Abê usa triângulos horizontais (◀ palma esquerda grave, ▶ retorno direita rede) e verticais (▲ Salto, ▼ Volta). O Mineiro / Ganzá registra ida e volta em triângulos (P empurrar, T puxar) e toque lateral (L).`,
      },
      tip: {
        fr: 'Un triangle vide (◁ / ▷ / △ / ▽) traduit systématiquement une attaque plus légère qu’un triangle plein.',
        pt: 'Um triângulo vazado (◁ / ▷ / △ / ▽) indica sempre um toque mais leve do que o triângulo cheio.',
      },
    },
    {
      id: 'bula-timbal',
      title: { fr: 'Timbal sur 5 lignes et légende de mains □ / •', pt: 'Timbal em 5 linhas e legenda de mãos □ / •' },
      body: {
        fr: `Le Timbal étage ses timbres du grave à l’aigu sur 5 lignes : G (${techLabel('timbal_basse', 'fr')}), D (${techLabel('timbal_doigts', 'fr')}), P (${techLabel('timbal_preso', 'fr')}), O (${techLabel('timbal_aberto', 'fr')}), F (Fla Aberto), S (${techLabel('timbal_slap_ferme', 'fr')}), T (${techLabel('timbal_slap_ouvert', 'fr')}), V (Fla claqué) et C (Clap/Palma). Sous la portée s’affiche la légende : ${timbalHandFr}.`,
        pt: `O Timbal distribui os timbres do grave ao agudo em 5 linhas: G (${techLabel('timbal_basse', 'pt')}), D (${techLabel('timbal_doigts', 'pt')}), P (${techLabel('timbal_preso', 'pt')}), O (${techLabel('timbal_aberto', 'pt')}), F (Fla Aberto), S (${techLabel('timbal_slap_ferme', 'pt')}), T (${techLabel('timbal_slap_ouvert', 'pt')}), V (Fla estalado) e C (Palma/Clap). Abaixo da pauta aparece a legenda: ${timbalHandPt}.`,
      },
      tip: {
        fr: 'Si une piste Timbal ne contient que des frappes C ou c, Organizador bascule automatiquement en portée Palmas 1 ligne avec tête ⊗.',
        pt: 'Se uma faixa de Timbal contiver apenas toques C ou c, o Organizador alterna automaticamente para pauta Palmas de 1 linha com cabeça ⊗.',
      },
    },
    {
      id: 'bula-apito-barulho',
      title: { fr: 'Palmas, Apito du Mestre et cycle dynamique Barulho (B → b → / → .)', pt: 'Palmas, Apito do Mestre e ciclo dinâmico Barulho (B → b → / → .)' },
      body: {
        fr: 'Les appels collectifs sont gravés sans ambiguïté. Sur l’Apito du Mestre, C code un sifflet court, L un sifflet tenu, l un crescendo (<), / un diminuendo (>) et . l’arrêt sec. Sur tout fût, le cycle Barulho suit la même syntaxe de soufflet (B début de roulement tenu à 3 trémolos, b crescendo, / diminuendo, . arrêt sec) pour unifier la lecture du batuque.',
        pt: 'As chamadas coletivas são escritas sem ambiguidade. No Apito do Mestre, C representa apito curto, L apito longo, l crescendo (<), / diminuendo (>) e . corte seco. Em qualquer tambor, o ciclo Barulho segue a mesma sintaxe de dinâmica (B início do rufo sustentado com 3 trêmolos, b crescendo, / diminuendo, . corte seco).',
      },
      tip: {
        fr: 'En répétition, travaillez d’abord les départs et arrêts secs de Barulho en lisant le cycle sur une seule ligne avant d’ouvrir les nuances collectives.',
        pt: 'No ensaio, treine primeiro as entradas e cortes secos do Barulho em uma linha antes de ampliar as dinâmicas coletivas.',
      },
    },
  ];

  return normalizeRule0Deep({
    id: 'lire-bula-tablature-percussions-bresiliennes',
    category: 'notation',
    relatedAppSlug: 'organizador',
    secondaryAppSlug: 'sequenciador',
    locales: ['fr', 'pt-BR'],
    seoVerified: true,
    universeId: 'all',
    sourceType: 'official',
    authorAttribution: null,
    slugs: {
      fr: 'lire-bula-tablature-percussions-bresiliennes',
      pt: 'como-ler-bula-tablatura-percussao-brasileira',
    },
    title: {
      fr: 'Lire une Bula et une tablature de percussions brésiliennes',
      pt: 'Como ler uma Bula e tablatura de percussão brasileira',
    },
    subtitle: {
      fr: 'Portées 1 et 5 lignes, nuances, ghost notes, têtes de notes et conventions par famille instrumentale',
      pt: 'Pautas de 1 e 5 linhas, nuances, ghost notes, cabeças de nota e convenções por família instrumental',
    },
    summary: {
      fr: 'Maîtrisez la lecture des partitions et tablatures O Girador : majuscules/minuscules, coups barrés, triangles Agbê, Timbal 5 lignes, Palmas et Apito du Mestre.',
      pt: 'Domine a leitura das partituras e tablaturas O Girador: maiúsculas/minúsculas, notas cortadas, triângulos de Agbê, Timbal 5 linhas, Palmas e Apito do Mestre.',
    },
    seo: {
      fr: {
        title: 'Lire une Bula & Tablature Percussions Brésiliennes | Carnet O Girador',
        description: 'Guide complet FR/PT-BR pour lire une Bula percussions : Alfaia, Caixa, Tarol, Gonguê, Agbê, Mineiro, Timbal 5 lignes, Palmas et Apito du Mestre.',
      },
      pt: {
        title: 'Como Ler Bula & Tablatura de Percussão Brasileira | Caderno O Girador',
        description: 'Guia completo PT-BR/FR para ler uma Bula de percussão: Alfaia, Caixa, Tarol, Gonguê, Agbê, Mineiro, Timbal 5 linhas, Palmas e Apito do Mestre.',
      },
    },
    diagramId: 'bula-percussion-staff',
    safetyWarning: null,
    examplesTable: buildBulaExamplesTable(techLabel),
    steps,
  });
}
