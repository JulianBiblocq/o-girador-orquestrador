/**
 * Pôle 1 d'Organizador : Vie de Troupe, Agenda & Présences (4 fiches phares, Option A).
 */

import { buildGuideCard } from '../guideSchemaHelpers.js';

export const ORGANIZADOR_POLE_1 = Object.freeze({
  id: 'pole-1',
  num: '01',
  title: Object.freeze({
    fr: 'Vie de Troupe, Agenda & Présences',
    pt: 'Vida do Grupo, Programação & Presenças',
  }),
  subtitle: Object.freeze({
    fr: 'Convocations, sondages d’ateliers par pupitre, covoiturage solidaire, messagerie interne et accueil des membres.',
    pt: 'Chamadas, enquetes de oficinas por naipe, carona solidária, mensagens internas e acolhimento de integrantes.',
  }),
  cards: Object.freeze([
    buildGuideCard({
      id: 'org-01-evenements-convocations',
      code: 'ORG-01',
      level: 'practice',
      title: {
        fr: 'Événements, convocations et sondages matriciels Dates × Pupitres',
        pt: 'Eventos, chamadas e enquetes matriciais Datas × Naipes',
      },
      goal: {
        fr: 'Planifier répétitions, concerts et ateliers tout en mesurant instantanément l’équilibre des pupitres.',
        pt: 'Planejar ensaios, apresentações e oficinas acompanhando em tempo real o equilíbrio dos naipes.',
      },
      context: {
        fr: 'Les dates restent au statut « Option » tant qu’elles ne sont pas confirmées. Les musiciens à double instrument sont comptés dans leur pupitre principal puis signalés en renfort.',
        pt: 'As datas ficam em "Opção" até a confirmação. Músicos com segundo instrumento entram na cota principal e aparecem como reforço disponível.',
      },
      steps: {
        fr: [
          'Créez une répétition, sortie, réunion ou un sondage d’atelier depuis le Registre des dates.',
          'Publiez la convocation pour recueillir les réponses Présent, Absent ou À confirmer par pupitre.',
          'Arbitrez la matrice Dates × Pupitres et confirmez le créneau retenu en 1 clic.',
        ],
        pt: [
          'Crie um ensaio, apresentação, reunião ou enquete de oficina no Registro de datas.',
          'Publique a chamada para receber confirmações Presente, Ausente ou A confirmar por naipe.',
          'Analise a matriz Datas × Naipes e confirme o horário escolhido em 1 clique.',
        ],
      },
      tip: {
        fr: 'Utilisez les relances ciblées pour notifier uniquement les sans-réponse d’un pupitre déficitaire avant la répétition.',
        pt: 'Use lembretes direcionados para avisar apenas quem ainda não respondeu em um naipe com baixa presença.',
      },
    }),
    buildGuideCard({
      id: 'org-02-pointage-covoiturage',
      code: 'ORG-02',
      level: 'practice',
      title: {
        fr: 'Pointage, covoiturage solidaire et feuille de route PDF',
        pt: 'Chamada, carona solidária e roteiro em PDF',
      },
      goal: {
        fr: 'Fluidifier les déplacements collectifs, passagers comme gros fûts, jusqu’au jour J.',
        pt: 'Facilitar o transporte coletivo de integrantes e instrumentos até o dia do evento.',
      },
      context: {
        fr: 'Chaque adhérent renseigne une fois sa capacité passagers et coffre dans son profil pour pré-remplir automatiquement ses propositions de trajet.',
        pt: 'Cada integrante informa uma vez a capacidade de passageiros e porta-malas no perfil para agilizar novas caronas.',
      },
      steps: {
        fr: [
          'Ouvrez la fiche d’un événement et activez le module Covoiturage et malles collectives.',
          'Associez lieu GPS, horaires de rassemblement, tenue attendue et programme musical.',
          'Exportez la feuille de route PDF consolidée pour l’ensemble du convoi.',
        ],
        pt: [
          'Abra a ficha de um evento e ative os módulos de Carona e malas coletivas.',
          'Defina local GPS, horários de encontro, figurino e repertório previsto.',
          'Exporte o roteiro completo em PDF para toda a equipe em deslocamento.',
        ],
      },
      tip: {
        fr: 'Les présences validées alimentent aussi directement les statistiques annuelles d’Assemblée Générale.',
        pt: 'As presenças confirmadas também alimentam diretamente os relatórios anuais da Assembleia Geral.',
      },
    }),
    buildGuideCard({
      id: 'org-03-messagerie-megaphone',
      code: 'ORG-03',
      level: 'practice',
      title: {
        fr: 'Messagerie Le Zap, salons Porte-Voix et mégaphone délégué',
        pt: 'Mensagens O Zap, salas Porta-Voz e avisos delegados',
      },
      goal: {
        fr: 'Séparer les échanges rapides des annonces importantes de la troupe et des commissions.',
        pt: 'Separar conversas rápidas dos comunicados prioritários da trupe e das comissões.',
      },
      context: {
        fr: 'Le Porte-Voix regroupe Le Zap (chat instantané), les salons thématiques par pôle et le mégaphone délégué permettant aux référents de diffuser des messages ciblés.',
        pt: 'O Porta-Voz reúne O Zap (chat rápido), salas temáticas por polo e avisos delegados para os responsáveis das comissões.',
      },
      steps: {
        fr: [
          'Rejoignez les salons liés à vos pupitres ou commissions pour centraliser les décisions.',
          'Diffusez un avis prioritaire via le mégaphone délégué avec notification immédiate.',
          'Épinglez les consignes de répétition ou liens utiles afin qu’ils restent visibles.',
        ],
        pt: [
          'Entre nas salas do seu naipe ou comissão para concentrar as decisões.',
          'Publique avisos prioritários com notificação imediata para o grupo alvo.',
          'Fixe orientações de ensaio ou links úteis para manter tudo sempre acessível.',
        ],
      },
      tip: {
        fr: 'Évitez de disperser vos convocations sur des groupes externes : tout reste lié à l’Agenda et aux droits d’accès.',
        pt: 'Evite espalhar chamadas em grupos externos: tudo permanece ligado à Programação e às permissões.',
      },
    }),
    buildGuideCard({
      id: 'org-04-accueil-parcours-membre',
      code: 'ORG-04',
      level: 'practice',
      title: {
        fr: 'Accueil, trombinoscope et parcours membre personnalisé',
        pt: 'Boas-vindas, mural de fotos e percurso do integrante',
      },
      goal: {
        fr: 'Offrir à chaque nouvel arrivant un tableau de bord clair dès sa première connexion.',
        pt: 'Oferecer a cada novo integrante um painel claro logo no primeiro acesso.',
      },
      context: {
        fr: 'Grâce au principe de Double Vue, un membre simple accède à son espace épuré sans surcharge administrative tandis que les référents voient leurs outils de pilotage.',
        pt: 'Com o princípio de Dupla Visão, o integrante vê um espaço limpo enquanto os responsáveis acessam as ferramentas de gestão.',
      },
      steps: {
        fr: [
          'Consultez l’Accueil pour retrouver annonces, prochains rendez-vous et alertes utiles.',
          'Mettez à jour vos coordonnées, pupitres souhaités, mensurations costume et véhicule dans Mon Profil.',
          'Lancez le parcours guidé « Premiers pas » pour découvrir les 6 écrans clés en quelques minutes.',
        ],
        pt: [
          'Consulte o Início para ver avisos, próximos eventos e lembretes úteis.',
          'Atualize contatos, naipes desejados, medidas de figurino e veículo em Meu Perfil.',
          'Inicie o tour guiado "Primeiros passos" para conhecer as 6 telas principais.',
        ],
      },
      tip: {
        fr: 'Le profil de chaque adhérent partage sa photo de façon unifiée dans Orquestrador et les autres applications O Girador.',
        pt: 'A foto de perfil de cada integrante é compartilhada automaticamente com o Orquestrador e os demais aplicativos.',
      },
    }),
  ]),
});
