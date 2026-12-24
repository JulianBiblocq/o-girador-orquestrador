/**
 * Pôle 2 d'Orquestrador : Catalogue Public de Rythmes & Pré-écoute Légère — 3 fiches (Option A).
 */

import { buildGuideCard } from '../guideSchemaHelpers.js';

export const ORQUESTRADOR_POLE_2 = Object.freeze({
  id: 'pole-2',
  num: '02',
  title: Object.freeze({
    fr: 'Catalogue Public de Rythmes & Pré-écoute Légère',
    pt: 'Catálogo Público de Ritmos & Pré-escuta Leve',
  }),
  subtitle: Object.freeze({
    fr: 'Découvrir les rythmes partagés, écouter des extraits sans alourdir la page et ouvrir les recettes de lutherie.',
    pt: 'Descobrir ritmos compartilhados, ouvir prévias leves e abrir fichas públicas de luthieria.',
  }),
  cards: Object.freeze([
    buildGuideCard({
      id: 'or-04-catalogue-filtres',
      code: 'OR-04',
      level: 'practice',
      title: {
        fr: 'Explorer et filtrer le Catalogue public (`/catalogue-public`)',
        pt: 'Explorar e filtrar o Catálogo público (`/catalogue-public`)',
      },
      goal: {
        fr: 'Repérer rapidement une séquence, une fiche culturelle ou un modèle d’instrument publié par la communauté.',
        pt: 'Encontrar rapidamente uma sequência, ficha cultural ou modelo de instrumento publicado pela comunidade.',
      },
      context: {
        fr: 'Seules les ressources explicitement marquées publiques (`isPublic == true`) apparaissent dans le Catalogue.',
        pt: 'Somente recursos marcados explicitamente como públicos (`isPublic == true`) aparecem no Catálogo.',
      },
      steps: {
        fr: [
          'Ouvrez `/catalogue-public` depuis l’accueil ou la navigation principale.',
          'Filtrez par univers culturel, instrument ou catégorie (rythmes, lutherie, fiches culturelles).',
          'Consultez la fiche détaillée et son lien direct vers l’application concernée.',
        ],
        pt: [
          'Abra `/catalogue-public` pela página inicial ou menu principal.',
          'Filtre por universo cultural, instrumento ou categoria (ritmos, luthieria, fichas culturais).',
          'Leia a ficha detalhada e use o link direto para a aplicação correspondente.',
        ],
      },
      tip: {
        fr: 'Les comptes-rendus internes et inventaires chiffrés ne sont jamais exposés dans le Catalogue public.',
        pt: 'Atas internas e inventários financeiros nunca são expostos no Catálogo público.',
      },
    }),
    buildGuideCard({
      id: 'or-05-preecoute-legere',
      code: 'OR-05',
      level: 'practice',
      title: {
        fr: 'Pré-écoute audio légère à la demande (`useAudioPreview`)',
        pt: 'Pré-escuta de áudio leve sob demanda (`useAudioPreview`)',
      },
      goal: {
        fr: 'Écouter un extrait de rythme instantanément sans lancer un second lecteur simultané ni charger tout le catalogue.',
        pt: 'Ouvrir uma prévia de ritmo na hora sem sobrepor dois áudios nem pesar o carregamento da página.',
      },
      context: {
        fr: 'Le contexte singleton `AudioPreviewProvider` garantit qu’un seul extrait joue à la fois sur toute la page.',
        pt: 'O contexto singleton `AudioPreviewProvider` garante apenas um áudio tocando por vez em todo o portal.',
      },
      steps: {
        fr: [
          'Cliquez sur le bouton de lecture d’une carte du catalogue ou d’un extrait illustré.',
          'Suivez la barre de progression légère et mettez en pause ou lancez une autre piste en un clic.',
          'En cas d’indisponibilité réseau, un message clair s’affiche sans bloquer le reste de la page.',
        ],
        pt: [
          'Clique no botão reproduzir de um cartão do catálogo ou trecho ilustrado.',
          'Acompanhe a barra leve de progresso e pause ou troque de faixa em um clique.',
          'Se houver falha de rede, um aviso claro aparece sem travar o restante da página.',
        ],
      },
      tip: {
        fr: 'Cette écoute rapide sert à choisir vos morceaux avant de les ouvrir dans Sequenciador pour un travail approfondi.',
        pt: 'Essa escuta rápida ajuda a selecionar peças antes de abri-las no Sequenciador para estudo completo.',
      },
    }),
    buildGuideCard({
      id: 'or-06-deeplink-lutherie',
      code: 'OR-06',
      level: 'studio',
      title: {
        fr: 'Liens directs de lutherie (`?lutherie=doc_…` / `model_…`)',
        pt: 'Links diretos de luthieria (`?lutherie=doc_…` / `model_…`)',
      },
      goal: {
        fr: 'Partager une recette d’atelier ou un plan de fût avec un aperçu SEO propre et une ouverture instantanée.',
        pt: 'Compartilhar uma receita de oficina ou projeto de tambor com prévia SEO limpa e abertura direta.',
      },
      context: {
        fr: 'Les fiches issues de `/documents` et `/instrument_models` sont assainies côté client sans aucun champ privé.',
        pt: 'As fichas de `/documents` e `/instrument_models` são higienizadas no cliente sem dados privados.',
      },
      steps: {
        fr: [
          'Ouvrez une fiche de lutherie depuis le Catalogue public pour obtenir son URL `?lutherie=`.',
          'Partagez ce lien directement : les balises `<title>`, `description` et `canonical` s’adaptent automatiquement.',
          'Cliquez sur la passerelle Afinador pour rejoindre les repères d’accordage associés à l’instrument.',
        ],
        pt: [
          'Abra uma ficha de luthieria no Catálogo público para obter sua URL `?lutherie=`.',
          'Compartilhe o link diretamente: `<title>`, `description` e `canonical` ajustam-se automaticamente.',
          'Use a ponte para o Afinador para conferir as referências de afinação do instrumento.',
        ],
      },
      tip: {
        fr: 'Le HTML TipTap des tutoriels importés est systématiquement nettoyé pour éliminer toute balise active.',
        pt: 'O HTML TipTap dos tutoriais importados é sempre higienizado para remover qualquer script ativo.',
      },
    }),
  ]),
});
