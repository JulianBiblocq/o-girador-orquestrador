/**
 * Pôle 0 (Panorama) de la fiche applicative O Girador Mostrador.
 * Présente la promesse métier de la vitrine publique SSR synchronisée avec Organizador
 * et les 2 parcours : Visiteur & Programmateur vs Responsable Communication.
 */

export const MOSTRADOR_POLE_0_PANORAMA = Object.freeze({
  id: 'panorama',
  num: '00',
  title: Object.freeze({
    fr: 'Panorama du Portail Public Synchronisé',
    pt: 'Panorama do Portal Público Sincronizado',
  }),
  subtitle: Object.freeze({
    fr: 'Un portail public professionnel mis à jour automatiquement depuis Organizador : aucune maintenance technique, un référencement local soigné par troupe et un retour direct des demandes de concerts.',
    pt: 'Um portal público profissional atualizado automaticamente pelo Organizador: sem manutenção técnica, SEO local por grupo e retorno direto de pedidos de shows.',
  }),
  pillars: Object.freeze([
    {
      id: 'ssr-seo',
      icon: 'cloud',
      title: Object.freeze({
        fr: 'Portail SSR & SEO',
        pt: 'Portal SSR & SEO',
      }),
      description: Object.freeze({
        fr: 'URL dédiée par troupe (`/nom-du-groupe` ou domaine propre) avec balises OpenGraph et indexation instantanée.',
        pt: 'URL dedicada por grupo (`/nome-do-grupo` ou domínio próprio) com OpenGraph e indexação rápida.',
      }),
    },
    {
      id: 'identity-cordel',
      icon: 'disc',
      title: Object.freeze({
        fr: 'Apparence & Médias',
        pt: 'Aparência & Mídias',
      }),
      description: Object.freeze({
        fr: 'Couleurs identitaires, histoire du collectif, galerie photos/vidéos HD et liens réseaux officiels.',
        pt: 'Cores oficiais, história do coletivo, galeria HD de fotos e vídeos e links de redes sociais.',
      }),
    },
    {
      id: 'live-agenda-pro',
      icon: 'layers',
      title: Object.freeze({
        fr: 'Agenda & Dossier Pro',
        pt: 'Agenda & Portfólio Pro',
      }),
      description: Object.freeze({
        fr: 'Dates publiques filtrées automatiquement (zéro répétition interne exposée) et fiche technique PDF.',
        pt: 'Datas públicas filtradas automaticamente (zero ensaio interno exposto) e ficha técnica PDF.',
      }),
    },
    {
      id: 'booking-volunteers',
      icon: 'gauge',
      title: Object.freeze({
        fr: 'Booking & Bénévoles',
        pt: 'Shows & Voluntários',
      }),
      description: Object.freeze({
        fr: 'Formulaires reliés au pipeline `gigs_pipeline` d’Organizador et aux campagnes d’appels à bénévoles.',
        pt: 'Formulários ligados ao funil `gigs_pipeline` do Organizador e aos chamados de voluntários.',
      }),
    },
  ]),
  tracks: Object.freeze([
    {
      id: 'practice',
      badge: Object.freeze({
        fr: 'Parcours Visiteur & Programmateur · Découverte & Booking',
        pt: 'Percurso Visitante & Contratante · Descoberta & Shows',
      }),
      title: Object.freeze({
        fr: 'Découvrir l’univers du groupe, vérifier l’agenda et demander un devis',
        pt: 'Conhecer a identidade do grupo, conferir a agenda e pedir orçamento',
      }),
      points: Object.freeze({
        fr: Object.freeze([
          'Parcourez la présentation culturelle, la galerie HD et les prochaines sorties publiques confirmées.',
          'Téléchargez le dossier artistique, la fiche technique et les formats de jeu depuis l’Espace Organisateur Pro.',
          'Envoyez une demande de concert ou une candidature de bénévole / nouvel élève en quelques secondes.',
        ]),
        pt: Object.freeze([
          'Explore a apresentação cultural, a galeria HD e as próximas datas públicas confirmadas.',
          'Baixe o portfólio artístico, o mapa técnico e os formatos de palco no Espaço do Contratante.',
          'Envie um pedido de show ou inscrição para voluntariado e novas turmas em poucos segundos.',
        ]),
      }),
    },
    {
      id: 'studio',
      badge: Object.freeze({
        fr: 'Parcours Responsable Communication · Zéro Double Saisie',
        pt: 'Percurso Comunicação · Zero Redigitação',
      }),
      title: Object.freeze({
        fr: 'Piloter l’image publique et le référencement sans toucher au code',
        pt: 'Gerenciar a imagem pública e o SEO sem mexer em código',
      }),
      points: Object.freeze({
        fr: Object.freeze([
          'Renseignez une seule fois titre SEO, ville d’ancrage, aperçu de partage et palette dans Organizador.',
          'Publiez un concert en cochant une simple case sur l’Agenda : répétitions et options restent privées.',
          'Recevez chaque demande de devis directement qualifiée dans votre tableau Kanban de diffusion.',
        ]),
        pt: Object.freeze([
          'Preencha uma única vez título SEO, cidade-sede, capa de compartilhamento e paleta no Organizador.',
          'Publique um show marcando uma simples opção na Programação: ensaios e opções seguem privados.',
          'Receba cada pedido de orçamento já organizado no seu quadro Kanban de difusão.',
        ]),
      }),
    },
  ]),
});
