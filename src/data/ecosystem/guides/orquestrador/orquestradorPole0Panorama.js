/**
 * Pôle 0 (Panorama) de la fiche applicative O Girador Orquestrador.
 * Présente les 4 piliers du hub central et les 2 parcours (Visiteur vs Mestre / Admin).
 */

export const ORQUESTRADOR_POLE_0_PANORAMA = Object.freeze({
  id: 'panorama',
  num: '00',
  title: Object.freeze({
    fr: 'Panorama du Hub Central & Tour de Contrôle',
    pt: 'Panorama do Hub Central & Torre de Controle',
  }),
  subtitle: Object.freeze({
    fr: 'La porte d’entrée unique de la suite O Girador : compte partagé avec saut SSO en 1 clic vers les 6 applications satellites, Catalogue public de rythmes, Terreiro communautaire, Points d’Axé et cartographie interactive de l’écosystème.',
    pt: 'A porta de entrada única da suíte O Girador: conta unificada com salto SSO em 1 clique para os 6 satélites, Catálogo público de ritmos, Terreiro comunitário, Pontos de Axé e mapa interativo do ecossistema.',
  }),
  pillars: Object.freeze([
    {
      id: 'sso-hub',
      icon: 'layers',
      title: Object.freeze({
        fr: 'Compte Unique & SSO 1-Clic',
        pt: 'Conta Única & SSO 1-Clique',
      }),
      description: Object.freeze({
        fr: 'Connectez-vous une seule fois et ouvrez Organizador, Mostrador, Afinador, Cantador, Sequenciador ou Dançador.',
        pt: 'Entre uma única vez e abra Organizador, Mostrador, Afinador, Cantador, Sequenciador ou Dançador.',
      }),
    },
    {
      id: 'catalogue-cloud',
      icon: 'disc',
      title: Object.freeze({
        fr: 'Catalogue Public & Pré-écoute',
        pt: 'Catálogo Público & Pré-escuta',
      }),
      description: Object.freeze({
        fr: 'Parcourez les rythmes, fiches de lutherie et tutoriels partagés avec lecteur audio léger intégré.',
        pt: 'Explore ritmos, fichas de luthieria e guias compartilhados com reprodutor de áudio leve integrado.',
      }),
    },
    {
      id: 'terreiro-axe',
      icon: 'waves',
      title: Object.freeze({
        fr: 'Terreiro & Points d’Axé',
        pt: 'Terreiro & Pontos de Axé',
      }),
      description: Object.freeze({
        fr: 'Échangez des créations entre collectifs grâce au barème équitable (Varal +10, Lutherie/Séquence +25, Combo +40, Bundle +60).',
        pt: 'Compartilhe criações entre coletivos com tabela justa (Varal +10, Luthieria/Seq. +25, Combo +40, Bundle +60).',
      }),
    },
    {
      id: 'cockpit-univers',
      icon: 'cloud',
      title: Object.freeze({
        fr: 'Cockpit Groupe & Carte Roda',
        pt: 'Cockpit do Grupo & Roda',
      }),
      description: Object.freeze({
        fr: 'Pilotez les accès par univers culturel et visualisez tous les ponts temps réel sur `/ecosysteme`.',
        pt: 'Gerencie acessos por universo cultural e visualize todas as pontes em tempo real em `/ecosysteme`.',
      }),
    },
  ]),
  tracks: Object.freeze([
    {
      id: 'practice',
      badge: Object.freeze({
        fr: 'Parcours Découverte · Catalogue & Guides',
        pt: 'Percurso Descoberta · Catálogo & Guias',
      }),
      title: Object.freeze({
        fr: 'Explorer librement les univers, le Carnet d’Atelier et les ponts',
        pt: 'Explorar livremente universos, Caderno de Oficina e pontes',
      }),
      points: Object.freeze({
        fr: Object.freeze([
          'Écoutez les extraits légers du Catalogue public et filtrez par univers culturel ou type de ressource.',
          'Consultez les 19 articles bilingues du Carnet d’Atelier (`/guides` & `/guides/pt`) : accordage, lutherie, Bula, chant et lexique.',
          'Naviguez dans la Roda d’accueil et le 8e panneau `/ecosysteme` pour comprendre chaque flux de données.',
        ]),
        pt: Object.freeze([
          'Ouça prévias leves do Catálogo público e filtre por universo cultural ou tipo de recurso.',
          'Leia os 19 artigos bilíngues do Caderno de Oficina (`/guides` & `/guides/pt`): afinação, luthieria, Bula, canto e léxico.',
          'Navegue pela Roda inicial e pelo 8º painel `/ecosysteme` para entender cada fluxo de dados.',
        ]),
      }),
    },
    {
      id: 'studio',
      badge: Object.freeze({
        fr: 'Parcours Mestre & Bureau · Pilotage & Terreiro',
        pt: 'Percurso Mestre & Diretoria · Gestão & Terreiro',
      }),
      title: Object.freeze({
        fr: 'Ordonner les accès de la troupe et valoriser vos créations partagées',
        pt: 'Organizar os acessos do grupo e valorizar criações compartilhadas',
      }),
      points: Object.freeze({
        fr: Object.freeze([
          'Lancez n’importe quelle application satellite en un clic grâce au jeton SSO sécurisé `getCrossAppAuthToken`.',
          'Publiez des fiches de lutherie ou des séquences dans le Terreiro pour recevoir des Points d’Axé et des dividendes à chaque import.',
          'Supervisez l’espace groupe, les droits par univers et la visibilité vitrine depuis le tableau de bord dédié.',
        ]),
        pt: Object.freeze([
          'Abra qualquer aplicativo satélite em um clique com o token SSO seguro `getCrossAppAuthToken`.',
          'Publique fichas de luthieria ou sequências no Terreiro para ganhar Pontos de Axé e dividendos por importação.',
          'Gerencie o espaço do grupo, permissões por universo e visibilidade da vitrine no painel dedicado.',
        ]),
      }),
    },
  ]),
});
