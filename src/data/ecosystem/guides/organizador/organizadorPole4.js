/**
 * Pôle 4 d'Organizador : Bureau, Diffusion Concerts & Trésorerie (4 fiches phares, Option A).
 */

import { buildGuideCard } from '../guideSchemaHelpers.js';

export const ORGANIZADOR_POLE_4 = Object.freeze({
  id: 'pole-4',
  num: '04',
  title: Object.freeze({
    fr: 'Bureau, Diffusion Concerts & Trésorerie',
    pt: 'Diretoria, Difusão de Shows & Tesouraria',
  }),
  subtitle: Object.freeze({
    fr: 'Prospection et contrats, cotisations et comptabilité, gouvernance CA/AG et pilotage de Mostrador.',
    pt: 'Prospecção e contratos, mensalidades e contabilidade, Conselho/AG e gestão do Mostrador.',
  }),
  cards: Object.freeze([
    buildGuideCard({
      id: 'org-13-pipeline-contrats-diffusion',
      code: 'ORG-13',
      level: 'studio',
      title: {
        fr: 'Pipeline de contrats (gigs_pipeline) & carnet de prospection',
        pt: 'Funil de contratos (gigs_pipeline) & caderno de prospecção',
      },
      goal: {
        fr: 'Suivre chaque demande de spectacle du premier contact jusqu’à la facture signée.',
        pt: 'Acompanhar cada pedido de apresentação desde o primeiro contato até a fatura assinada.',
      },
      context: {
        fr: 'Le Kanban multi-saisons intègre la mémoire tarifaire, les signatures contrôlées Présidence/Trésorerie et les demandes envoyées depuis Mostrador.',
        pt: 'O quadro Kanban multitemporada integra histórico de cachês, assinaturas controladas e pedidos vindos do Mostrador.',
      },
      steps: {
        fr: [
          'Enregistrez un contact manuellement, via CSV ou depuis les formulaires reçus sur Mostrador.',
          'Faites avancer le dossier sur le Kanban (Devis, Option, Contrat, Facturé) avec mémoire du dernier tarif.',
          'Demandez la signature du Bureau et envoyez directement les PDF signés depuis la fiche.',
        ],
        pt: [
          'Cadastre contatos manualmente, por CSV ou a partir dos formulários enviados pelo Mostrador.',
          'Avance a proposta no Kanban (Orçamento, Opção, Contrato, Faturado) com memória de cachê.',
          'Solicite a assinatura da Diretoria e envie os PDFs assinados diretamente pela ficha.',
        ],
      },
      tip: {
        fr: 'Rattachez silencieusement les dates passées à l’Agenda afin d’enrichir automatiquement vos bilans d’AG.',
        pt: 'Vincule datas passadas à Programação para enriquecer automaticamente seus balanços da AG.',
      },
    }),
    buildGuideCard({
      id: 'org-14-cotisations-tresorerie',
      code: 'ORG-14',
      level: 'studio',
      title: {
        fr: 'Adhésions, cotisations, frais kilométriques & bilans comptables',
        pt: 'Adesões, mensalidades, reembolsos & balanços financeiros',
      },
      goal: {
        fr: 'Tenir une trésorerie associative transparente, prête pour les rapports de fin de saison.',
        pt: 'Manter uma tesouraria associativa transparente e pronta para os relatórios da temporada.',
      },
      context: {
        fr: 'Soldes consolidés, pointage des cotisations et cautions, notes de frais avancés et bilans d’événements fonctionnent sans doublon.',
        pt: 'Saldos consolidados, controle de mensalidades e cauções, reembolsos e balanços de eventos funcionam sem duplicidade.',
      },
      steps: {
        fr: [
          'Suivez la synthèse des comptes et pointez les cotisations ou exonérations par membre.',
          'Validez et remboursez les frais kilométriques ou achats avancés pour l’atelier.',
          'Exportez les écritures CSV/PDF consolidées pour la présentation en Assemblée Générale.',
        ],
        pt: [
          'Acompanhe o resumo das contas e registre mensalidades ou isenções por integrante.',
          'Valide e reembolse despesas quilométricas ou compras adiantadas para a oficina.',
          'Exporte os dados em CSV/PDF consolidado para a apresentação em Assembleia Geral.',
        ],
      },
      tip: {
        fr: 'Toutes les opérations sont cloisonnées par badge : seule la Trésorerie (ou le rôle délégué) voit les montants détaillés.',
        pt: 'Todas as operações respeitam as insígnias: apenas a Tesouraria (ou papel autorizado) acessa os valores detalhados.',
      },
    }),
    buildGuideCard({
      id: 'org-15-gouvernance-droits-secretariat',
      code: 'ORG-15',
      level: 'studio',
      title: {
        fr: 'Gouvernance CA/AG, badges hiérarchiques, droits & secrétariat',
        pt: 'Governança Conselho/AG, insígnias, permissões & secretaria',
      },
      goal: {
        fr: 'Organiser les décisions statutaires et déléguer finement chaque pôle sans partager de mot de passe.',
        pt: 'Organizar decisões estatutárias e delegar cada polo com segurança sem compartilhar senhas.',
      },
      context: {
        fr: 'Le Secrétariat et la Gouvernance regroupent annuaire, documents officiels, procès-verbaux et matrice de permissions par badge.',
        pt: 'Secretaria e Governança reúnem cadastro, documentos oficiais, atas e matriz de permissões por insígnia.',
      },
      steps: {
        fr: [
          'Définissez vos badges (ex. Mestre, Trésorerie, Lutherie) avec libellés inclusifs et héritages.',
          'Cochez précisément les pôles et sous-onglets délégués dans la matrice de droits d’accès.',
          'Convoquez vos séances CA/AG, archivez les PV et projetez le rapport annuel consolidé.',
        ],
        pt: [
          'Crie suas insígnias (ex.: Mestre, Tesouraria, Luthieria) com rótulos e heranças.',
          'Marque exatamente os polos e sub-abas delegados na matriz de permissões.',
          'Convoque reuniões de Conselho/AG, arquive atas e projete o relatório anual consolidado.',
        ],
      },
      tip: {
        fr: 'Activez uniquement les pôles utiles à la taille actuelle de votre collectif depuis le module Configuration.',
        pt: 'Ative apenas os polos necessários ao momento atual do seu coletivo no módulo Configuração.',
      },
    }),
    buildGuideCard({
      id: 'org-16-pilotage-mostrador',
      code: 'ORG-16',
      level: 'practice',
      title: {
        fr: 'Pilotage en 1 clic du portail public Mostrador',
        pt: 'Gestão em 1 clique da vitrine pública Mostrador',
      },
      goal: {
        fr: 'Mettre à jour votre site public directement depuis l’outil de gestion sans maintenance technique.',
        pt: 'Atualizar seu site público diretamente pela ferramenta de gestão sem manutenção técnica.',
      },
      context: {
        fr: 'Les dates marquées publiques, le dossier pro, la galerie et le thème couleur se synchronisent immédiatement sur Mostrador.',
        pt: 'Datas marcadas como públicas, portfólio pro, galeria e tema de cores sincronizam imediatamente no Mostrador.',
      },
      steps: {
        fr: [
          'Ouvrez le pôle Mostrador dans Organizador pour ajuster titre, description SEO et palette.',
          'Déposez votre dossier artistique PDF, vos photos sélectionnées et vos liens réseaux.',
          'Cochez « Afficher sur Mostrador » sur vos concerts confirmés : l’agenda public se met à jour seul.',
        ],
        pt: [
          'Abra o polo Mostrador no Organizador para ajustar título, descrição SEO e paleta.',
          'Envie seu portfólio artístico em PDF, fotos escolhidas e links de redes sociais.',
          'Marque "Exibir no Mostrador" nos shows confirmados: a agenda pública atualiza sozinha.',
        ],
      },
      tip: {
        fr: 'Les répétitions internes et options non confirmées restent strictement invisibles du grand public.',
        pt: 'Ensaios internos e opções não confirmadas permanecem totalmente invisíveis ao público externo.',
      },
    }),
  ]),
});
