/**
 * Pôle 1 de Dançador : Table Chorégraphique Multi-Pistes & Signaux Sequenciador — 3 fiches (Option A).
 */

import { buildGuideCard } from '../guideSchemaHelpers.js';

export const DANCADOR_POLE_1 = Object.freeze({
  id: 'pole-1',
  num: '01',
  title: Object.freeze({
    fr: 'Table Chorégraphique Multi-Pistes & Signaux Sequenciador',
    pt: 'Linha Coreográfica Multifaixa & Sinais Sequenciador',
  }),
  subtitle: Object.freeze({
    fr: 'Construire le fil de la chorégraphie sur les vraies mesures, changements de tempo et signaux du groupe.',
    pt: 'Montar o fluxo da coreografia sobre os compassos reais, mudanças de andamento e sinais do grupo.',
  }),
  cards: Object.freeze([
    buildGuideCard({
      id: 'da-01-table-multipistes',
      code: 'DA-01',
      level: 'studio',
      title: {
        fr: 'Assemblage multi-pistes des blocs de pas sur la règle de mesures',
        pt: 'Montagem multifaixa dos blocos de passos na régua de compassos',
      },
      goal: {
        fr: 'Visualiser en un coup d’œil la succession des pas, variations et transitions sur toute la durée du morceau.',
        pt: 'Visualizar de imediato a sequência de passos, variações e transições ao longo de toda a música.',
      },
      context: {
        fr: 'La table chorégraphique aligne chaque bloc redimensionnable (`ResizableBlock`) sur la grille rythmique du morceau.',
        pt: 'A linha coreográfica alinha cada bloco redimensionável (`ResizableBlock`) à grade rítmica da peça.',
      },
      steps: {
        fr: [
          'Sélectionnez ou créez une chorégraphie puis chargez la piste audio maîtresse depuis le catalogue.',
          'Glissez les tuiles de pas depuis la palette vers les pistes éditables et ajustez leur durée en mesures.',
          'Utilisez le menu contextuel rapide pour dupliquer une séquence, insérer une variante ou ouvrir la prévisualisation.',
        ],
        pt: [
          'Selecione ou crie uma coreografia e carregue a faixa de áudio principal do catálogo.',
          'Arraste os passos da paleta para as faixas editáveis e ajuste a duração em compassos.',
          'Use o menu de contexto rápido para duplicar uma sequência, criar variação ou abrir a prévia.',
        ],
      },
      tip: {
        fr: 'Créez des programmes d’entraînement pour regrouper plusieurs chorégraphies et les associer à un événement d’agenda.',
        pt: 'Crie programas de ensaio para agrupar várias coreografias e vinculá-las a um evento da agenda.',
      },
    }),
    buildGuideCard({
      id: 'da-02-signaux-mesures-sequenciador',
      code: 'DA-02',
      level: 'studio',
      title: {
        fr: 'Alignement sur les signaux et changements de mesure de Sequenciador',
        pt: 'Alinhamento aos sinais e mudanças de compasso do Sequenciador',
      },
      goal: {
        fr: 'Synchroniser les transitions dansées exactement sur les appels d’apito, viradas et modulations rythmiques.',
        pt: 'Sincronizar as transições de dança exatamente nas chamadas de apito, viradas e modulações rítmicas.',
      },
      context: {
        fr: 'Le pont `sequenciadorAudioBridge` importe les métadonnées de tempo, signatures et repères de sections depuis `audio_masters`.',
        pt: 'A ponte `sequenciadorAudioBridge` importa andamento, fórmulas e seções diretamente de `audio_masters`.',
      },
      steps: {
        fr: [
          'Associez un master issu de Sequenciador dans la bibliothèque audio de la chorégraphie.',
          'Vérifiez sur la piste dédiée les marqueurs de signaux et changements de signature reportés automatiquement.',
          'Placez vos transitions et placements de cortège en face des appels repérés avant de lancer la lecture synchronisée.',
        ],
        pt: [
          'Associe um master vindo do Sequenciador na biblioteca de áudio da coreografia.',
          'Confira na faixa de sinais os marcadores e trocas de fórmula importados automaticamente.',
          'Posicione transições e formações junto às chamadas antes de testar a leitura sincronizada.',
        ],
      },
      tip: {
        fr: 'Conservez la même piste audio maîtresse dans Sequenciador et Dançador pour éviter tout glissement entre danse et batuque.',
        pt: 'Mantenha o mesmo áudio principal no Sequenciador e Dançador para evitar descompasso entre dança e batuque.',
      },
    }),
    buildGuideCard({
      id: 'da-03-coaching-sous-titres',
      code: 'DA-03',
      level: 'practice',
      title: {
        fr: 'Repères de coaching vocal et sous-titres pédagogiques',
        pt: 'Dicas de coaching vocal e legendas pedagógicas',
      },
      goal: {
        fr: 'Guider les danseurs pendant le décompte sans interrompre la musique grâce à des consignes audio et visuelles brèves.',
        pt: 'Orientar os dançarinos durante a contagem sem parar a música com dicas breves de áudio e legenda.',
      },
      context: {
        fr: 'Chaque pas peut recevoir des consignes enregistrées et des sous-titres affichés dans le lecteur élève.',
        pt: 'Cada passo aceita instruções gravadas e legendas exibidas automaticamente no reprodutor do aluno.',
      },
      steps: {
        fr: [
          'Ouvrez les contrôles de coaching d’un pas depuis le catalogue ou l’éditeur.',
          'Rédigez un repère court (ex. « Poids à gauche sur le 1 ») ou enregistrez une courte indication vocale.',
          'Activez ou masquez les bannières de coaching à la volée pendant la prévisualisation chorégraphique.',
        ],
        pt: [
          'Abra os controles de coaching de um passo no catálogo ou no editor.',
          'Escreva um lembrete curto (ex.: « Peso à esquerda no 1 ») ou grave uma dica vocal rápida.',
          'Ative ou oculte as legendas de coaching em tempo real durante a prévia coreográfica.',
        ],
      },
      tip: {
        fr: 'Privilégiez des consignes de 4 à 6 mots pour qu’elles restent lisibles en mouvement sur mobile.',
        pt: 'Prefira frases de 4 a 6 palavras para garantir leitura rápida em movimento no celular.',
      },
    }),
  ]),
});
