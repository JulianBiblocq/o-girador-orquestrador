import { ECOSYSTEM_LEGAL_LIST } from './legalNoticeContent';

export const LEGAL_VIEW_DATA = {
  fr: {
    backLabel: "Retour à l'accueil",
    pageTitle: 'Cadre Légal & RGPD',
    lastUpdated: 'Dernière mise à jour : 23 octobre 2026',
    tabs: [
      { id: 'mentions', label: 'Mentions Légales' },
      { id: 'cgu', label: 'Conditions Générales (CGU)' },
      { id: 'privacy', label: 'Politique de Confidentialité' },
    ],
    mentions: {
      heading: 'Mentions Légales',
      editorTitle: '1. Éditeur du site',
      editorLead: `La plateforme O Girador (${ECOSYSTEM_LEGAL_LIST}) est conçue, développée et éditée par Julian Biblocq.`,
      publisherLabel: 'Responsable de publication :',
      contactLabel: 'Email de contact :',
      siteLabel: 'Site officiel :',
      hostTitle: '2. Hébergement & Infrastructure',
      hostBody: "L'hébergement statique, l'authentification et l'infrastructure de base de données temps réel sont assurés par Google Firebase / Google Cloud (Google Ireland Limited, Gordon House, Barrow Street, Dublin 4, Irlande).",
    },
    cgu: {
      heading: "Conditions Générales d'Utilisation",
      sections: [
        {
          title: '1. Objet du Service & Licence du Logiciel',
          body: "La plateforme O Girador fournit un ensemble d'outils numériques dédiés à la transmission, l'apprentissage et la pratique du Maracatu de Baque Virado. Le code source (licence UNLICENSED - Tous droits réservés), l'architecture de la Roda circulaire 360°, les algorithmes de micro-timing (Balanço), l'identité graphique Cordel et les 143 échantillons acoustiques enregistrés (/Mixdown/) sont la propriété intellectuelle exclusive de l'éditeur. Le web scraping, la redistribution des banques sonores et l'entraînement de modèles d'IA sans accord écrit sont formellement interdits.",
        },
        {
          title: "2. Propriété des Œuvres, Toadas & Statut d'Hébergeur",
          body: "Les Mestres, compositeurs, batuqueiros et nations de Maracatu conservent 100 % de leurs droits d'auteur sur leurs rythmes, paroles de toadas et voix enregistrées. O Girador intervient exclusivement en qualité d'hébergeur technique et de carnet de notes musical pour faciliter l'étude et la mémoire collective au sein des groupes autorisés.",
        },
        {
          title: '3. Procédure Amiable de Paternité & Retrait (« Notice & Take Action »)',
          body: "Tout auteur ou Mestre reconnaissant une toada dans le catalogue peut à tout moment demander l'attribution de son nom ou le retrait immédiat du contenu via le bouton dédié (« C'est votre texte ? ») ou par email à contact@o-girador.com. Le traitement est effectué sous 48 heures ouvrées sur simple justification.",
        },
        {
          title: '4. Comptes, Formules & Rétention des Données (Usage Équitable)',
          body: "L'accès gratuit permet l'écoute et l'entraînement. Les formules payantes et la licence pérenne sont soumises à un usage équitable (Fair Use) du stockage cloud. En cas de fin d'abonnement, les créations et presets personnels restent préservés en mode consultation pendant au moins 12 mois.",
        },
      ],
    },
    privacy: {
      heading: 'Politique de Confidentialité (RGPD & LGPD)',
      collectedTitle: '1. Données collectées',
      collectedLead: "Dans le cadre de l'utilisation de la plateforme, nous collectons exclusivement les données strictement nécessaires au service :",
      collectedItems: [
        'Adresse email et nom (via Google Authentication)',
        'Identifiant unique Google (UID)',
        'Localisation géographique facultative pour la cartographie mondiale des groupes',
        "Presets, arrangements et données musicales créés par l'utilisateur",
      ],
      purposeTitle: '2. Finalité du traitement & Zéro Revente',
      purposeBody: 'Ces données servent uniquement à assurer la synchronisation cloud de vos projets et la gestion de votre espace client. Nous ne vendons ni ne cédons aucune donnée personnelle à des tiers.',
      cookiesTitle: '3. Cookies techniques',
      cookiesBody: "La plateforme utilise exclusivement des cookies techniques nécessaires à l'authentification et au maintien de session (Firebase Auth). Aucun traceur publicitaire n'est exploité.",
      rightsTitle: '4. Vos droits (Accès, Rectification, Suppression)',
      rightsBody: "Conformément au RGPD européen et à la LGPD brésilienne, vous disposez d'un droit d'accès, d'exportation, de rectification et d'effacement complet de vos données sur simple demande par email à :",
    },
  },
  br: {
    backLabel: 'Voltar ao início',
    pageTitle: 'Marco Legal, LGPD & RGPD',
    lastUpdated: 'Última atualização: 23 de outubro de 2026',
    tabs: [
      { id: 'mentions', label: 'Informações Legais' },
      { id: 'cgu', label: 'Termos de Uso (CGU)' },
      { id: 'privacy', label: 'Política de Privacidade' },
    ],
    mentions: {
      heading: 'Informações Legais',
      editorTitle: '1. Editor da plataforma',
      editorLead: `A plataforma O Girador (${ECOSYSTEM_LEGAL_LIST}) é concebida, desenvolvida e editada por Julian Biblocq.`,
      publisherLabel: 'Responsável pela publicação:',
      contactLabel: 'E-mail de contato:',
      siteLabel: 'Site oficial:',
      hostTitle: '2. Hospedagem & Infraestrutura',
      hostBody: 'A hospedagem estática, a autenticação e a infraestrutura de banco de dados em tempo real são fornecidas pelo Google Firebase / Google Cloud (Google Ireland Limited, Gordon House, Barrow Street, Dublin 4, Irlanda).',
    },
    cgu: {
      heading: 'Termos Gerais de Uso',
      sections: [
        {
          title: '1. Objeto do Serviço & Licença do Software',
          body: 'A plataforma O Girador oferece um conjunto de ferramentas digitais dedicadas à transmissão, ao aprendizado e à prática do Maracatu de Baque Virado. O código-fonte (licença UNLICENSED - Todos os direitos reservados), a arquitetura da Roda circular 360°, os algoritmos de micro-timing (Balanço), a identidade visual em Xilogravura de Cordel e as 143 amostras acústicas gravadas (/Mixdown/) são propriedade intelectual exclusiva do editor. A raspagem automatizada (web scraping), a redistribuição dos bancos sonoros e o treinamento de modelos de inteligência artificial sem autorização expressa por escrito são estritamente proibidos.',
        },
        {
          title: '2. Propriedade das Obras, Toadas & Condição de Provedor Técnico',
          body: 'Os Mestres, compositores, batuqueiros e Nações de Maracatu conservam 100% dos seus direitos autorais sobre seus ritmos, letras de toadas e vozes gravadas. O Girador atua exclusivamente como provedor de hospedagem técnica e caderno musical para facilitar o estudo e a memória coletiva dentro dos grupos autorizados.',
        },
        {
          title: '3. Procedimento Amigável de Autoria & Retirada (« Notice & Take Action »)',
          body: 'Qualquer autor ou Mestre que reconheça uma toada no catálogo pode solicitar a qualquer momento o crédito oficial de seu nome ou a retirada imediata do conteúdo pelo botão dedicado (« Esta letra é sua? ») ou pelo e-mail contact@o-girador.com. O atendimento ocorre em até 48 horas úteis mediante simples comprovação.',
        },
        {
          title: '4. Contas, Planos & Retenção de Dados (Uso Justo)',
          body: 'O acesso gratuito permite a escuta e o treino. Os planos pagos e a licença vitalícia estão sujeitos ao uso justo (Fair Use) do armazenamento em nuvem. Em caso de encerramento da assinatura, as criações e presets pessoais permanecem preservados em modo de consulta por pelo menos 12 meses.',
        },
      ],
    },
    privacy: {
      heading: 'Política de Privacidade (LGPD & RGPD)',
      collectedTitle: '1. Dados coletados',
      collectedLead: 'No âmbito da utilização da plataforma, coletamos exclusivamente os dados estritamente necessários ao funcionamento do serviço:',
      collectedItems: [
        'Endereço de e-mail e nome (via Google Authentication)',
        'Identificador único Google (UID)',
        'Localização geográfica opcional para o mapa mundial dos grupos',
        'Presets, arranjos e dados musicais criados pelo usuário',
      ],
      purposeTitle: '2. Finalidade do tratamento & Zero Revenda',
      purposeBody: 'Esses dados servem unicamente para garantir a sincronização em nuvem dos seus projetos e a gestão do seu espaço do cliente. Não vendemos nem cedemos nenhum dado pessoal a terceiros.',
      cookiesTitle: '3. Cookies técnicos',
      cookiesBody: 'A plataforma utiliza exclusivamente cookies técnicos necessários à autenticação e à manutenção da sessão (Firebase Auth). Nenhum rastreador publicitário é utilizado.',
      rightsTitle: '4. Seus direitos (Acesso, Retificação, Exclusão)',
      rightsBody: 'Em conformidade com a LGPD brasileira e o RGPD europeu, você dispõe do direito de acesso, exportação, retificação e exclusão completa dos seus dados mediante simples solicitação por e-mail para:',
    },
  },
};
