/**
 * Pôle 3 de Mostrador : Agenda Public, Espace Organisateur Pro & Recrutement / Bénévoles
 * (2 fiches, Option A). Aligné sur `vitrine-organisateur` & `vitrine-recrutement`.
 */

import { buildGuideCard } from '../guideSchemaHelpers.js';

export const MOSTRADOR_POLE_3 = Object.freeze({
  id: 'pole-3',
  num: '03',
  title: Object.freeze({
    fr: 'Agenda Public, Espace Organisateur Pro & Recrutement / Bénévoles',
    pt: 'Agenda Pública, Espaço do Contratante & Recrutamento / Voluntários',
  }),
  subtitle: Object.freeze({
    fr: 'Dates publiques filtrées, ressources pro téléchargeables, formulaire Booking vers gigs_pipeline et accueil des bénévoles.',
    pt: 'Datas públicas filtradas, materiais profissionais, formulário para gigs_pipeline e chamado de voluntários.',
  }),
  cards: Object.freeze([
    buildGuideCard({
      id: 'mos-07-espace-organisateur-pro',
      code: 'MOS-07',
      level: 'studio',
      title: {
        fr: 'Espace Organisateur Pro, fiche technique & devis Booking',
        pt: 'Espaço do Contratante, ficha técnica & pedidos de show',
      },
      goal: {
        fr: 'Fournir aux festivals, mairies et programmateurs tous les éléments nécessaires pour vous programmer.',
        pt: 'Entregar a festivais, prefeituras e produtores todos os dados necessários para contratar seu grupo.',
      },
      context: {
        fr: 'Les demandes envoyées depuis le formulaire Booking créent automatiquement un dossier qualifié dans le pipeline `gigs_pipeline` d’Organizador.',
        pt: 'Os pedidos enviados pelo formulário criam automaticamente uma proposta qualificada no funil `gigs_pipeline` do Organizador.',
      },
      steps: {
        fr: [
          'Déposez à jour votre dossier de présentation artistique et votre fiche technique PDF.',
          'Précisez vos formats de jeu (déambulation, scène fixe, initiation) et jauges d’effectif.',
          'Vérifiez les coordonnées de contact diffusion pour recevoir directement les demandes de devis dans `gigs_pipeline`.',
        ],
        pt: [
          'Mantenha atualizados o portfólio artístico e a ficha técnica em PDF.',
          'Detalhe os formatos de apresentação (desfile, palco, oficina aberta) e tamanhos de formação.',
          'Confira o canal de contato de produção para receber pedidos de orçamento direto em `gigs_pipeline`.',
        ],
      },
      tip: {
        fr: 'L’agenda live affiché juste à côté ne publie jamais vos répétitions internes ni vos options non confirmées.',
        pt: 'A agenda ao vivo nunca expõe ensaios internos nem datas ainda em opção.',
      },
    }),
    buildGuideCard({
      id: 'mos-08-recrutement-benevoles',
      code: 'MOS-08',
      level: 'practice',
      title: {
        fr: 'Recrutement, ateliers découverte & appels à bénévoles',
        pt: 'Recrutamento, oficinas abertas & chamados de voluntários',
      },
      goal: {
        fr: 'Accueillir les futurs membres débutants et mobiliser des bénévoles lors des grands événements.',
        pt: 'Receber novos integrantes iniciantes e mobilizar voluntários nos grandes eventos.',
      },
      context: {
        fr: 'Vous ouvrez ou fermez la prise de contact selon la période de la saison afin d’adapter les inscriptions aux capacités d’accueil.',
        pt: 'Você abre ou encerra os formulários conforme o calendário da temporada e a capacidade de cada naipe.',
      },
      steps: {
        fr: [
          'Rédigez le message de bienvenue et précisez les pupitres ouverts au recrutement.',
          'Indiquez les jours, horaires et salles des répétitions ou séances d’essai.',
          'Activez les appels à bénévoles ou fermez la prise de contact d’inscription selon la période de la saison.',
        ],
        pt: [
          'Escreva a mensagem de boas-vindas e informe quais naipes ou alas estão com vagas.',
          'Detalhe dias, horários e locais de ensaio ou aulas experimentais.',
          'Ative os chamados de voluntários ou encerre inscrições conforme o período da temporada.',
        ],
      },
      tip: {
        fr: 'Chaque nouvelle candidature arrive centralisée dans votre espace Bureau sans saturer vos boîtes mail personnelles.',
        pt: 'Cada novo interesse chega centralizado na Diretoria sem lotar e-mails pessoais.',
      },
    }),
  ]),
});
