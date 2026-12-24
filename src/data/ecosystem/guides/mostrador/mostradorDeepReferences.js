/**
 * Références techniques Niveau 2 pour `/applications/mostrador` :
 * architecture SEO multi-groupe (SSR, OpenGraph, domaine personnalisé), étanchéité
 * interne/public, circuit `gigs_pipeline` / bénévoles et les 8 fiches synchronisées.
 */

import mostradorSourceGuides from '../generated/mostradorSourceGuides.json' with { type: 'json' };

const MOSTRADOR_ARCHITECTURE_ARTICLES = Object.freeze([
  {
    id: 'mostrador-seo-ssr-multigroupe',
    title: {
      fr: 'Architecture SEO multi-groupe (SSR, OpenGraph & domaine personnalisé)',
      pt: 'Arquitetura SEO multigrupo (SSR, OpenGraph & domínio próprio)',
    },
    summary: {
      fr: 'Comment chaque collectif bénéficie d’une URL indexable, d’aperçus riches et d’un nom de domaine dédié sans serveur séparé.',
      pt: 'Como cada coletivo conta com URL indexável, prévias ricas e domínio próprio sem servidor separado.',
    },
    steps: [
      {
        id: 'ssr-1',
        title: {
          fr: 'Rendu dynamique `serveDynamicApp` côté serveur pour injecter `<title>`, `description` et balises OpenGraph propres au groupe.',
          pt: 'Renderização dinâmica `serveDynamicApp` no servidor injetando `<title>`, `description` e tags OpenGraph exclusivas do grupo.',
        },
      },
      {
        id: 'ssr-2',
        title: {
          fr: 'Routes propres `/nom-du-groupe` isolées des sous-domaines réservés de la suite O Girador.',
          pt: 'Rotas limpas `/nome-do-grupo` isoladas dos subdomínios reservados da suíte O Girador.',
        },
      },
      {
        id: 'ssr-3',
        title: {
          fr: 'Compatibilité domaine personnalisé pointant vers le même hébergement multi-tenant sans duplication de contenu.',
          pt: 'Compatibilidade com domínio personalizado apontando para a mesma hospedagem sem duplicação de conteúdo.',
        },
      },
    ],
  },
  {
    id: 'mostrador-etancheite-agenda',
    title: {
      fr: 'Étanchéité automatique entre événements internes et dates publiques',
      pt: 'Separação automática entre eventos internos e datas públicas',
    },
    summary: {
      fr: 'Garantie zéro fuite : répétitions privées, options et réunions de CA ne sortent jamais sur le portail public.',
      pt: 'Garantia zero vazamento: ensaios privados, opções e reuniões do Conselho nunca aparecem no portal público.',
    },
    steps: [
      {
        id: 'sec-1',
        title: {
          fr: 'Seuls les événements explicitement marqués publics et confirmés sont projetés dans l’Agenda live Mostrador.',
          pt: 'Apenas eventos explicitamente marcados como públicos e confirmados aparecem na Agenda ao vivo do Mostrador.',
        },
      },
      {
        id: 'sec-2',
        title: {
          fr: 'Les adresses privées de membres, montants de trésorerie et convocations restent strictement cloisonnés dans Organizador.',
          pt: 'Contatos privados de integrantes, valores financeiros e chamadas permanecem restritos ao Organizador.',
        },
      },
    ],
  },
  {
    id: 'mostrador-circuit-booking-benevoles',
    title: {
      fr: 'Circuit des demandes de devis concerts (`gigs_pipeline`) & appels à bénévoles',
      pt: 'Fluxo de pedidos de orçamento (`gigs_pipeline`) & chamados de voluntários',
    },
    summary: {
      fr: 'Boucle fermée entre le formulaire public et le suivi commercial ou associatif dans Organizador.',
      pt: 'Ciclo fechado entre o formulário público e o acompanhamento comercial ou associativo no Organizador.',
    },
    steps: [
      {
        id: 'book-1',
        title: {
          fr: 'Un programmateur remplit la demande Booking : une fiche est créée automatiquement dans le Kanban `gigs_pipeline`.',
          pt: 'Um contratante envia o formulário de show: uma ficha nasce automaticamente no Kanban `gigs_pipeline`.',
        },
      },
      {
        id: 'book-2',
        title: {
          fr: 'Le Bureau prépare devis, contrat et facture signés depuis la fiche sans jamais recopier les coordonnées.',
          pt: 'A Diretoria prepara orçamento, contrato e fatura assinados na ficha sem redigitar contatos.',
        },
      },
      {
        id: 'book-3',
        title: {
          fr: 'Les appels à bénévoles et demandes d’essai débutants suivent le même circuit centralisé côté Bureau.',
          pt: 'Chamados de voluntários e inscrições para aulas experimentais seguem o mesmo fluxo centralizado.',
        },
      },
    ],
  },
]);

export const MOSTRADOR_DEEP_REFERENCE_GROUPS = Object.freeze([
  Object.freeze({
    id: 'mostrador-architecture-seo',
    title: Object.freeze({
      fr: 'Architecture SEO multi-groupe, étanchéité & circuit Booking',
      pt: 'Arquitetura SEO multigrupo, privacidade & fluxo de shows',
    }),
    articles: MOSTRADOR_ARCHITECTURE_ARTICLES,
  }),
  Object.freeze({
    id: 'mostrador-source-guides',
    title: Object.freeze({
      fr: 'Référentiel complet des 8 écrans d’administration Mostrador',
      pt: 'Referência completa das 8 telas de administração do Mostrador',
    }),
    articles: Object.freeze([...mostradorSourceGuides]),
  }),
]);
