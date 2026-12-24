/**
 * Ponts périphériques de la Roda O Girador :
 * - 5 arcs du cercle principal (`layer: 'ring'`)
 * - 1 lien satellite extérieur (`layer: 'satellite'`)
 * Parité bilingue stricte FR | PT-BR, vocabulaire métier conforme à la Règle 0.
 */

export const ECOSYSTEM_RING_AND_SATELLITE_BRIDGES = Object.freeze([
  {
    id: 'organizador-afinador',
    anchorId: 'pont-organizador-afinador',
    from: 'organizador',
    to: 'afinador',
    direction: 'two-way',
    layer: 'ring',
    shortLabel: {
      fr: 'Fûts, pouces & diapason',
      pt: 'Tambores, polegadas & diapasão',
    },
    summary: {
      fr: "L'inventaire physique du parc instrumental alimente directement Afinador (diamètres en pouces, peaux, tirants, séries multiples) et renvoie en temps réel le diapason officiel du groupe sur Organizador.",
      pt: 'O inventário físico do acervo instrumental alimenta diretamente o Afinador (diâmetros em polegadas, peles, tirantes, múltiplas séries) e exibe em tempo real o diapasão oficial do grupo no Organizador.',
    },
    payloadItems: {
      fr: [
        'Diamètres réels en pouces, types de peaux et nombre de tirants par fût',
        'Séries multiples par pupitre et fiches d’entretien du parc instrumental',
        'Affichage temps réel du diapason officiel de la troupe dans Organizador',
      ],
      pt: [
        'Diâmetros reais em polegadas, tipos de pele e número de tirantes por tambor',
        'Séries múltiplas por naipe e fichas de manutenção do acervo instrumental',
        'Exibição em tempo real do diapasão oficial do grupo no Organizador',
      ],
    },
  },
  {
    id: 'afinador-cantador',
    anchorId: 'pont-afinador-cantador',
    from: 'afinador',
    to: 'cantador',
    direction: 'one-way',
    layer: 'ring',
    shortLabel: {
      fr: 'Diapason La [415–466 Hz]',
      pt: 'Diapasão Lá [415–466 Hz]',
    },
    summary: {
      fr: "Le diapason de référence mesuré sur le Batuque cale automatiquement la cabine vocale, le Piano Roll, la détection de justesse et l'ambitus dans Cantador, tout en sanctuarisant la hauteur d'origine de chaque enregistrement.",
      pt: 'O diapasão de referência medido no Batuque ajusta automaticamente a cabine vocal, o Piano Roll, a detecção de afinação e o âmbito no Cantador, preservando intacta a altura original de cada gravação.',
    },
    payloadItems: {
      fr: [
        'Fréquence de référence La bornée [415–466 Hz] partagée via le nuage du groupe',
        'Alignement du Piano Roll, du suivi de justesse et du calcul d’ambitus',
        'Sanctuarisation de la hauteur d’enregistrement des Toadas déjà captées',
      ],
      pt: [
        'Frequência de referência Lá [415–466 Hz] compartilhada na nuvem do grupo',
        'Alinhamento do Piano Roll, do detector de afinação e do cálculo de âmbito',
        'Preservação da altura original das Toadas já gravadas na cabine',
      ],
    },
  },
  {
    id: 'cantador-sequenciador',
    anchorId: 'pont-cantador-sequenciador',
    from: 'cantador',
    to: 'sequenciador',
    direction: 'two-way',
    layer: 'ring',
    shortLabel: {
      fr: 'Double bounce & Boucles',
      pt: 'Duplo bounce & Loops',
    },
    summary: {
      fr: "Sequenciador exporte la piste percussions seules (`baqueAudioUrl`) et des boucles d'atelier `/sections` sans coupure de résonance vers la cabine Cantador, tandis que les packs vocaux Toadas reviennent au ratio exact de diapason avec saut SSO aller-retour.",
      pt: 'O Sequenciador exporta a trilha só de percussão (`baqueAudioUrl`) e loops de estudo `/sections` sem corte de ressonância para a cabine do Cantador, enquanto os pacotes vocais de Toadas retornam no ratio exato de diapasão com salto SSO de ida e volta.',
    },
    payloadItems: {
      fr: [
        'Piste percussions seules (baqueAudioUrl) dédiée à la prise de voix en cabine',
        'Boucles d’atelier /sections préservant la résonance naturelle des fûts',
        'Import des packs vocaux Toadas au ratio relatif de diapason et saut SSO aller-retour',
      ],
      pt: [
        'Trilha só de percussão (baqueAudioUrl) dedicada à captação vocal em cabine',
        'Loops de ensaio /sections que preservam a ressonância natural dos tambores',
        'Importação dos pacotes vocais de Toadas no ratio relativo de diapasão e SSO ida e volta',
      ],
    },
  },
  {
    id: 'sequenciador-dancador',
    anchorId: 'pont-sequenciador-dancador',
    from: 'sequenciador',
    to: 'dancador',
    direction: 'two-way',
    layer: 'ring',
    shortLabel: {
      fr: 'Mix, Mesures & Ralenti',
      pt: 'Mix, Compassos & Câmera lenta',
    },
    summary: {
      fr: "Les masters audio arrivent dans Dançador avec mesures dépliées et signaux du Mestre : mix complet par défaut, bascule Percussions seules, boucles `/sections` ralenties de 0.25x à 1.0x sans perte de hauteur et aller-retour SSO.",
      pt: 'Os masters de áudio chegam ao Dançador com compassos desdobrados e sinais do Mestre: mix completo por padrão, alternância para Percussão solo, loops `/sections` desacelerados de 0.25x a 1.0x sem alterar o tom e SSO de ida e volta.',
    },
    payloadItems: {
      fr: [
        'Masters audio synchronisés avec mesures dépliées et signaux du Mestre',
        'Écoute en mix complet par défaut avec bascule instantanée Percussions seules',
        'Boucles d’atelier /sections ralenties de 0.25x à 1.0x sans décalage de hauteur et retour SSO',
      ],
      pt: [
        'Masters de áudio sincronizados com compassos desdobrados e sinais do Mestre',
        'Audição em mix completo por padrão com alternância imediata para Percussão solo',
        'Loops de oficina /sections de 0.25x a 1.0x sem perda de afinação e retorno SSO',
      ],
    },
  },
  {
    id: 'dancador-organizador',
    anchorId: 'pont-dancador-organizador',
    from: 'dancador',
    to: 'organizador',
    direction: 'two-way',
    layer: 'ring',
    shortLabel: {
      fr: 'Chorégraphies, Répertoire & Quiz',
      pt: 'Coreografias, Repertório & Quiz',
    },
    summary: {
      fr: "Chaque chorégraphie se relie aux fiches du Répertoire d'Organizador, ouvre automatiquement la Table Mestre en édition ou le Lecteur Élève selon le rôle, alimente les révisions d'événement et génère les questions de quiz Danse.",
      pt: 'Cada coreografia vincula-se às fichas do Repertório no Organizador, abre automaticamente a Mesa do Mestre em edição ou o Leitor do Aluno conforme o papel, apoia revisões de evento e gera questões de quiz de Dança.',
    },
    payloadItems: {
      fr: [
        'Liaison directe des chorégraphies aux fiches morceaux du Répertoire',
        'Ouverture contextuelle Table Mestre (édition) ou Lecteur Élève selon le rôle',
        'Raccourcis de révision dans l’agenda d’événement et banque de quiz Danse',
      ],
      pt: [
        'Vínculo direto das coreografias às fichas de músicas do Repertório',
        'Abertura contextual na Mesa do Mestre (edição) ou Leitor do Aluno por papel',
        'Atalhos de revisão na agenda de eventos e questões de quiz de Dança',
      ],
    },
  },
  {
    id: 'organizador-mostrador',
    anchorId: 'pont-organizador-mostrador',
    from: 'organizador',
    to: 'mostrador',
    direction: 'two-way',
    layer: 'satellite',
    shortLabel: {
      fr: 'Agenda, Dossiers Pro & Bénévoles',
      pt: 'Agenda, Dossiês Pro & Voluntários',
    },
    summary: {
      fr: "Organizador publie sans double saisie les dates publiques, galeries, campagnes de recrutement et dossiers techniques sur Mostrador, et récupère automatiquement les inscriptions bénévoles et demandes de contact.",
      pt: 'O Organizador publica sem retrabalho datas públicas, galerias, campanhas de recrutamento e dossiês técnicos no Mostrador, recebendo de volta inscrições de voluntários e contatos.',
    },
    payloadItems: {
      fr: [
        'Publication automatique des dates publiques, galeries et recrutements',
        'Diffusion des dossiers presse et fiches techniques à jour sur la vitrine',
        'Remontée directe des inscriptions bénévoles et demandes de contact dans Organizador',
      ],
      pt: [
        'Publicação automática de datas públicas, galerias e chamadas de recrutamento',
        'Difusão de dossiês de imprensa e mapas técnicos atualizados na vitrine',
        'Retorno direto das inscrições de voluntários e contatos no Organizador',
      ],
    },
  },
]);
