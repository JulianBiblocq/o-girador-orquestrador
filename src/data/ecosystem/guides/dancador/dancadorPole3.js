/**
 * Pôle 3 de Dançador : Studio Caméra, Repères de Cadrage & Découpage — 3 fiches (Option A).
 */

import { buildGuideCard } from '../guideSchemaHelpers.js';

export const DANCADOR_POLE_3 = Object.freeze({
  id: 'pole-3',
  num: '03',
  title: Object.freeze({
    fr: 'Studio Caméra, Repères de Cadrage & Découpage de Vignettes',
    pt: 'Estúdio Câmera, Guias de Enquadramento & Corte de Miniaturas',
  }),
  subtitle: Object.freeze({
    fr: 'Capturer des vidéos de référence nettes au tempo, cadrer en carré et découper chaque prise proprement.',
    pt: 'Captar vídeos de referência nítidos no tempo, enquadrar em quadrado e recortar cada tomada com precisão.',
  }),
  cards: Object.freeze([
    buildGuideCard({
      id: 'da-07-camera-precompte-cadrage',
      code: 'DA-07',
      level: 'studio',
      title: {
        fr: 'Captation au pré-compte avec repères de cadrage (`FramingGuideOverlay`)',
        pt: 'Captação com pré-contagem e guias de enquadramento (`FramingGuideOverlay`)',
      },
      goal: {
        fr: 'Filmer un pas entier (tête à pieds) dans le rythme dès le premier essai sans sortir du cadre.',
        pt: 'Gravar o passo inteiro (cabeça aos pés) no ritmo já na primeira tentativa sem sair do quadro.',
      },
      context: {
        fr: 'Le Studio Caméra superpose les repères visuels de cadrage, synchronise l’audio du morceau et lance un compte à rebours.',
        pt: 'O Estúdio Câmera sobrepõe guias visuais, sincroniza o áudio da música e dispara uma contagem regressiva.',
      },
      steps: {
        fr: [
          'Choisissez votre caméra, l’orientation vidéo et la section musicale cible dans le Studio Caméra.',
          'Placez-vous à l’intérieur des repères de cadrage pour garder les appuis bien visibles au sol.',
          'Testez le niveau audio puis déclenchez l’enregistrement guidé par le pré-compte.',
        ],
        pt: [
          'Escolha a câmera, a orientação do vídeo e a seção musical alvo no Estúdio Câmera.',
          'Posicione-se dentro das linhas de enquadramento mantendo os pés visíveis no chão.',
          'Teste o áudio e inicie a gravação guiada pela contagem regressiva.',
        ],
      },
      tip: {
        fr: 'Vous pouvez également importer une vidéo déjà filmée sur votre téléphone puis l’aligner sur la même règle de mesures.',
        pt: 'Você também pode importar um vídeo já gravado no celular e alinhá-lo na mesma régua de compassos.',
      },
    }),
    buildGuideCard({
      id: 'da-08-decoupage-multi-mesures',
      code: 'DA-08',
      level: 'studio',
      title: {
        fr: 'Découpage précis de la prise par mesures (`MeasureSliceRibbon`)',
        pt: 'Recorte preciso da tomada por compassos (`MeasureSliceRibbon`)',
      },
      goal: {
        fr: 'Extraire plusieurs clips propres (appel, base, variation) à partir d’une seule prise continue.',
        pt: 'Extrair vários clipes limpos (chamada, base, variação) a partir de uma única gravação contínua.',
      },
      context: {
        fr: 'La frise de découpage ancre les bornes de début et de fin sur les mesures de la piste maîtresse.',
        pt: 'A faixa de corte fixa os limites de início e fim nos compassos exatos da faixa principal.',
      },
      steps: {
        fr: [
          'Dans la phase d’édition (`VideoReviewer`), vérifiez le calage du premier temps fort de votre vidéo.',
          'Placez vos ancres de coupe multi-segments sur la frise des mesures pour isoler chaque passage.',
          'Relisez en boucle chaque segment découpé avant de valider l’enregistrement dans le catalogue.',
        ],
        pt: [
          'Na etapa de revisão (`VideoReviewer`), confira o alinhamento do primeiro tempo forte do vídeo.',
          'Marque as âncoras de corte na régua de compassos para isolar cada passagem.',
          'Reproduza cada trecho em loop antes de salvar definitivamente no catálogo.',
        ],
      },
      tip: {
        fr: 'La résolution automatique de durée WebM évite les barres de progression bloquées après captation sur navigateur.',
        pt: 'A resolução automática de duração WebM evita barras de tempo travadas após gravar no navegador.',
      },
    }),
    buildGuideCard({
      id: 'da-09-recadrage-carre-vignettes',
      code: 'DA-09',
      level: 'studio',
      title: {
        fr: 'Recadrage carré (`SquareFocusCrop`) & sélection de vignettes',
        pt: 'Recorte quadrado (`SquareFocusCrop`) & escolha de miniaturas',
      },
      goal: {
        fr: 'Produire des vignettes nettes et centrées sur la posture clé pour les cartes du catalogue et la frise.',
        pt: 'Gerar miniaturas nítidas e centralizadas na postura-chave para os cartões do catálogo.',
      },
      context: {
        fr: '`SquareFocusCropControl` et `ThumbnailSelector` permettent de choisir l’instant idéal et de recadrer sans déformation.',
        pt: '`SquareFocusCropControl` e `ThumbnailSelector` permitem escolher o instante exato sem distorcer a imagem.',
      },
      steps: {
        fr: [
          'Extrayez les vignettes clés de la prise via le sélecteur dédié (`photoThumbnailExtractor`).',
          'Déplacez le cadre carré sur la zone d’action souhaitée (buste, pas, bras ou signe).',
          'Validez l’aperçu : la miniature WebP légère s’applique aussitôt sur la fiche du pas.',
        ],
        pt: [
          'Extraia as miniaturas principais da tomada pelo seletor dedicado (`photoThumbnailExtractor`).',
          'Mova o recorte quadrado para a região de ação desejada (tronco, pés, braços ou sinal).',
          'Confirme a prévia: a miniatura WebP leve atualiza imediatamente o cartão do passo.',
        ],
      },
      tip: {
        fr: 'Choisissez un arrêt franc sur un appui caractéristique pour reconnaître le pas d’un coup d’œil dans la palette.',
        pt: 'Escolha um instante firme de um apoio característico para identificar o passo rapidamente na paleta.',
      },
    }),
  ]),
});
