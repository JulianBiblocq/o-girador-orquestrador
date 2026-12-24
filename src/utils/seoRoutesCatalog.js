/**
 * Catalogue SEO partagé (SSOT) entre le gestionnaire client (`seoHeadManager.js`)
 * et la génération statique au build (`vite-plugins/staticRouteShellsPlugin.js`).
 */

export const ORQUESTRADOR_ORIGIN = 'https://o-girador.com';

export const STATIC_VIEW_SEO = Object.freeze({
  home: {
    path: '/',
    fr: {
      title: "O Girador Orquestrador — L'Écosystème des Percussions & Cultures Brésiliennes",
      description:
        "Hub Central de la plateforme O Girador : Séquenceur de rythmes brésiliens, gestion d'association Bloco et univers culturels.",
    },
    pt: {
      title: 'O Girador Orquestrador — Ecossistema das Percussões & Culturas Brasileiras',
      description:
        'Hub Central da plataforma O Girador: Sequenciador de ritmos brasileiros, gestão de associação e universos culturais.',
    },
  },
  ecosysteme: {
    path: '/ecosysteme',
    fr: {
      title: 'Écosystème & Interconnexions — O Girador Orquestrador',
      description:
        "Découvrez comment les 7 applications O Girador s'interconnectent en temps réel autour de votre troupe, de votre répertoire et de votre diapason.",
    },
    pt: {
      title: 'Ecossistema & Interconexões — O Girador Orquestrador',
      description:
        'Descubra como as 7 aplicações O Girador se conectam em tempo real em torno do seu grupo, repertório e diapasão.',
    },
  },
  'catalogue-public': {
    path: '/catalogue-public',
    fr: {
      title: 'Catalogue Ouvert & Fiches de Lutherie — O Girador Orquestrador',
      description:
        'Découvrez les rythmes, chorégraphies, fiches culturelles et recettes de lutherie partagés par les associations O Girador.',
    },
    pt: {
      title: 'Catálogo Aberto & Fichas de Luthieria — O Girador Orquestrador',
      description:
        'Descubra ritmos, coreografias, fichas culturais e tutoriais de luthieria compartilhados pelas associações O Girador.',
    },
  },
  tutos: {
    path: '/tutos',
    fr: {
      title: 'Tutoriels — O Girador Orquestrador',
      description: "Guides vidéo et parcours pas à pas pour prendre en main l'écosystème O Girador.",
    },
    pt: {
      title: 'Tutoriais — O Girador Orquestrador',
      description: 'Guias e percursos passo a passo para dominar o ecossistema O Girador.',
    },
  },
  'a-propos': {
    path: '/a-propos',
    fr: {
      title: 'À propos — O Girador Orquestrador',
      description:
        'Histoire et vision artisanale derrière O Girador, la suite dédiée aux musiques et cultures brésiliennes.',
    },
    pt: {
      title: 'Sobre — O Girador Orquestrador',
      description:
        'História e visão artesanal por trás do O Girador, a suíte dedicada às culturas brasileiras.',
    },
  },
  legal: {
    path: '/legal',
    fr: {
      title: 'Mentions Légales & CGU — O Girador Orquestrador',
      description:
        "Mentions légales, politique de confidentialité et conditions d'utilisation de la suite O Girador.",
    },
    pt: {
      title: 'Termos Legais & Privacidade — O Girador Orquestrador',
      description:
        'Avisos legais, política de privacidade e termos de uso da suíte O Girador.',
    },
  },
});

export const APP_GUIDE_SEO = Object.freeze({
  orquestrador: {
    fr: {
      title: 'O Girador Orquestrador — Guide du Hub Central & Réseau',
      description:
        "Pilotez votre association, accédez au catalogue ouvert, aux luthiers partenaires et au réseau des collectifs O Girador.",
    },
    pt: {
      title: 'O Girador Orquestrador — Guia do Hub Central & Rede',
      description:
        'Acompanhe sua associação, explore o catálogo aberto, artesãos parceiros e a rede de coletivos O Girador.',
    },
  },
  organizador: {
    fr: {
      title: 'O Girador Organizador — Guide Complet : 12 Pôles, Agenda, Bula & Lutherie',
      description:
        'Découvrez les 4 piliers et 12 pôles d’O Girador Organizador : agenda et sondages, répertoire Bula percussions, lutherie en pouces synchronisée Afinador, trésorerie et diffusion.',
    },
    pt: {
      title: 'O Girador Organizador — Guia Completo: 12 Polos, Agenda, Bula & Luthieria',
      description:
        'Explore os 4 pilares e 12 polos do O Girador Organizador: agenda e enquetes, repertório Bula de percussão, luthieria em polegadas sincronizada com Afinador, tesouraria e difusão.',
    },
  },
  mostrador: {
    fr: {
      title: 'O Girador Mostrador — Guide de la Vitrine Publique SSR & Espace Booking',
      description:
        'Vitrine publique multi-groupe sans maintenance : SEO local, agenda live filtré, dossier pro PDF, formulaire Booking vers gigs_pipeline et appels à bénévoles.',
    },
    pt: {
      title: 'O Girador Mostrador — Guia da Vitrine Pública SSR & Espaço do Contratante',
      description:
        'Vitrine pública multigrupo sem manutenção: SEO local, agenda ao vivo filtrada, portfólio pro PDF, formulário de shows para gigs_pipeline e chamados de voluntários.',
    },
  },
  sequenciador: {
    fr: {
      title: 'O Girador Sequenciador — Guide Atelier Interactif, Roda 360° & Balanço',
      description:
        'Découvrez les 5 pôles et 27 fiches d’action de Sequenciador : Roda 360°, Éditeur multipiste, Balanço, Mixeur 48 kHz, La Place 140° et Bounce Cloud.',
    },
    pt: {
      title: 'O Girador Sequenciador — Guia Oficina Interativa, Roda 360° & Balanço',
      description:
        'Explore os 5 polos e 27 fichas práticas do Sequenciador: Roda 360°, Editor multifaixa, Balanço, Mixador 48 kHz, A Praça 140° e Bounce em Nuvem.',
    },
  },
  cantador: {
    fr: {
      title: 'O Girador Cantador — Guide du Laboratoire Vocal & Toadas',
      description:
        'Studio vocal Puxador/Coro, découpage syllabique, karaoké au tempo, ambitus et accordage au diapason de la cloche.',
    },
    pt: {
      title: 'O Girador Cantador — Guia do Laboratório Vocal & Toadas',
      description:
        'Estúdio vocal Puxador/Coro, divisão silábica, karaokê no andamento, âmbito vocal e alinhamento ao diapasão da campana.',
    },
  },
  afinador: {
    fr: {
      title: 'O Girador Afinador — Guide de l’Accordeur Acoustique Multi-Univers',
      description:
        'Scellez l’empreinte sonore du batuque, équilibrez chaque tirant et partagez le diapason officiel avec toute la troupe.',
    },
    pt: {
      title: 'O Girador Afinador — Guia do Afinador Acústico Multi-Universos',
      description:
        'Registre a identidade sonora do batuque, equilibre cada tirante e compartilhe o diapasão oficial com todo o grupo.',
    },
  },
  dancador: {
    fr: {
      title: 'O Girador Dançador — Guide du Studio Chorégraphique',
      description:
        'Construisez vos chorégraphies, cataloguez les pas par niveau et synchronisez la danse sur la pulsation du Sequenciador.',
    },
    pt: {
      title: 'O Girador Dançador — Guia do Estúdio Coreográfico',
      description:
        'Monte coreografias, organize passos por nível e sincronize a dança com a pulsação do Sequenciador.',
    },
  },
});

export const UNKNOWN_APP_SEO = Object.freeze({
  fr: {
    title: 'Application introuvable — O Girador Orquestrador',
    description: "Cette fiche applicative n'existe pas dans l'écosystème O Girador.",
  },
  pt: {
    title: 'Aplicação não encontrada — O Girador Orquestrador',
    description: 'Esta ficha de aplicação não existe no ecossistema O Girador.',
  },
});

export const CARNET_INDEX_SEO = Object.freeze({
  fr: {
    title: "Carnet d'Atelier & Culture — Accordage & Lutherie | O Girador",
    description:
      "Guides pratiques d'accordage, fiches de lutherie illustrées (chaulage de peau d'Alfaia, limage de cloche, abafadores) et savoir-faire des percussions brésiliennes.",
  },
  pt: {
    title: 'Caderno de Oficina & Cultura — Afinação & Luthieria | O Girador',
    description:
      'Guias práticos de afinação, fichas ilustradas de luthieria (tratamento de pele de Alfaia na cal, ajuste de campânula, abafadores) e saberes das percussões brasileiras.',
  },
});

export const UNKNOWN_CARNET_SEO = Object.freeze({
  fr: {
    title: "Guide introuvable — Carnet d'Atelier O Girador",
    description: "Ce guide d'atelier n'existe pas dans le Carnet O Girador.",
  },
  pt: {
    title: 'Guia não encontrado — Caderno de Oficina O Girador',
    description: 'Este guia de oficina não existe no Caderno O Girador.',
  },
});
