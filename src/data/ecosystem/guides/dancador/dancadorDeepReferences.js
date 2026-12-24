/**
 * Références techniques Niveau 2 pour `/applications/dancador` :
 * repères latéraux Miroir vs Dos au public, synchronisation `audio_masters`,
 * et liaison SSO avec le Répertoire & Quiz d'Organizador.
 */

const DANCADOR_DEEP_ARTICLES = Object.freeze([
  {
    id: 'dancador-reperes-lateraux-miroir-dos',
    title: {
      fr: 'Repères latéraux en danse : mode Miroir vs vue Dos au public',
      pt: 'Referências laterais na dança: modo Espelho vs visão Costas para o público',
    },
    summary: {
      fr: 'Comment `StepFootOrientationOverlay` garantit une lecture droite/gauche sans erreur quelle que soit l’angle de captation.',
      pt: 'Como `StepFootOrientationOverlay` garante leitura direita/esquerda exata em qualquer ângulo de gravação.',
    },
    steps: [
      { id: 'ml-1', title: { fr: 'Prise de vue `face` : le mode miroir est activé par défaut (`determinerMiroirInitial`) pour imiter le face-à-face devant un miroir.', pt: 'Câmera `face`: o modo espelho inicia ativo (`determinerMiroirInitial`) reproduzindo o estudo diante do espelho.' } },
      { id: 'ml-2', title: { fr: 'Prise de vue `dos` : lecture directe sans inversion, le danseur à l’écran partage exactement votre gauche et votre droite.', pt: 'Câmera `dos`: leitura direta sem inversão; o dançarino na tela compartilha sua esquerda e direita reais.' } },
      { id: 'ml-3', title: { fr: 'Les pastilles Pied Gauche / Pied Droit (ou Côté Gauche / Côté Droit pour les signes) restent toujours lisibles à l’endroit.', pt: 'Os selos Pé Esquerdo / Pé Direito (ou Lado Esquerdo / Lado Direito para sinais) nunca são invertidos.' } },
    ],
  },
  {
    id: 'dancador-sync-audio-masters',
    title: {
      fr: 'Synchronisation des tempos, signatures et sections depuis `audio_masters`',
      pt: 'Sincronização de andamentos, fórmulas e seções via `audio_masters`',
    },
    summary: {
      fr: 'Lecture directe des métadonnées publiées par Sequenciador pour conserver une règle de mesures fidèle.',
      pt: 'Leitura direta dos metadados publicados pelo Sequenciador para manter a régua de compassos fiel.',
    },
    steps: [
      { id: 'am-1', title: { fr: 'Les changements de tempo et signatures rythmiques sont décodés par `sequenciadorAudioBridge` et `sequenciadorPayloadDecoder`.', pt: 'Trocas de andamento e fórmulas de compasso são lidas por `sequenciadorAudioBridge` e `sequenciadorPayloadDecoder`.' } },
      { id: 'am-2', title: { fr: 'Les frontières `/sections` alimentent à la fois la frise de découpage du Studio Caméra et les boucles continues côté élève.', pt: 'Os limites `/sections` alimentam tanto o corte do Estúdio Câmera quanto os loops contínuos do aluno.' } },
      { id: 'am-3', title: { fr: 'Les pistes distinctes `audioUrl` et `baqueAudioUrl` activent la bascule instantanée Mix / Percussions seules.', pt: 'As faixas `audioUrl` e `baqueAudioUrl` habilitam a troca imediata Mix / Só percussão.' } },
    ],
  },
  {
    id: 'dancador-pont-organizador-sso',
    title: {
      fr: 'Liaison SSO avec le Répertoire, l’Agenda et le Carnet d’aisance d’Organizador',
      pt: 'Ligação SSO com o Repertório, Agenda e progresso do Organizador',
    },
    summary: {
      fr: 'Navigation fluide entre fiches morceaux, répétitions programmées et suivi collectif des danseurs.',
      pt: 'Navegação direta entre fichas de música, ensaios agendados e acompanhamento coletivo da dança.',
    },
    steps: [
      { id: 'so-1', title: { fr: 'L’accès s’effectue en un clic par jeton SSO (`crossAppAuth`) avec retour direct vers Organizador (`OrganizadorBackButton`).', pt: 'O acesso ocorre em um clique via SSO (`crossAppAuth`) com botão de retorno ao Organizador (`OrganizadorBackButton`).' } },
      { id: 'so-2', title: { fr: 'Les programmes chorégraphiques peuvent être rattachés aux événements d’agenda et consultés avant la répétition.', pt: 'Programas coreográficos podem ser ligados aos eventos da agenda para consulta antes do ensaio.' } },
      { id: 'so-3', title: { fr: 'Le suivi `carnetAisance` synthétise la progression des pas et aide les formateurs à cibler les passages à revoir.', pt: 'O registro `carnetAisance` resume o domínio dos passos e ajuda o instrutor a focar nas revisões.' } },
    ],
  },
]);

export const DANCADOR_DEEP_REFERENCE_GROUPS = Object.freeze([
  Object.freeze({
    id: 'dancador-architecture-guides',
    title: Object.freeze({
      fr: 'Orientation scénique, synchronisation `audio_masters` & ponts SSO',
      pt: 'Orientação cênica, sincronização `audio_masters` & pontes SSO',
    }),
    articles: DANCADOR_DEEP_ARTICLES,
  }),
]);
