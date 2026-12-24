/**
 * Fiche complète à 2 niveaux de l'application O Girador Mostrador (Lot E2).
 * - Niveau 1 : Panorama + Gravure SVG Cordel + 3 pôles / 8 fiches (Option A)
 * - Niveau 2 : Accordéons `<details><summary>` sur le SEO SSR multi-groupe,
 *   l'étanchéité agenda interne/public, le circuit `gigs_pipeline` et les 8 écrans sources.
 */

import { MOSTRADOR_POLE_0_PANORAMA } from './mostradorPole0Panorama.js';
import { MOSTRADOR_POLE_1 } from './mostradorPole1.js';
import { MOSTRADOR_POLE_2 } from './mostradorPole2.js';
import { MOSTRADOR_POLE_3 } from './mostradorPole3.js';
import { MOSTRADOR_DEEP_REFERENCE_GROUPS } from './mostradorDeepReferences.js';

export const MOSTRADOR_GUIDE = Object.freeze({
  slug: 'mostrador',
  name: 'Mostrador',
  isComplete: true,
  hasSvgShowcase: true,
  theme: 'light',
  svgShowcaseCopy: Object.freeze({
    kicker: Object.freeze({
      fr: 'Schéma d’architecture Cordel — Mostrador',
      pt: 'Diagrama de arquitetura Cordel — Mostrador',
    }),
    title: Object.freeze({
      fr: 'De l’Agenda Organizador au Portail Public SSR & Booking',
      pt: 'Da Programação no Organizador ao Portal Público SSR & Shows',
    }),
    subtitle: Object.freeze({
      fr: 'Une seule source de vérité : vos dates confirmées et votre dossier pro rayonnent en ligne pendant que les demandes reviennent dans gigs_pipeline.',
      pt: 'Uma única fonte de verdade: datas confirmadas e portfólio pro ganham a web enquanto pedidos retornam ao gigs_pipeline.',
    }),
  }),
  deepAccordionCopy: Object.freeze({
    kicker: Object.freeze({
      fr: 'Niveau 2 — Architecture & Administration',
      pt: 'Nível 2 — Arquitetura & Administração',
    }),
    title: Object.freeze({
      fr: 'SEO multi-groupe, étanchéité des dates & 8 guides détaillés',
      pt: 'SEO multigrupo, privacidade das datas & 8 guias detalhados',
    }),
    subtitle: Object.freeze({
      fr: 'Consultez les garanties techniques de mise en ligne ainsi que chaque écran de paramétrage synchronisé depuis Organizador.',
      pt: 'Confira as garantias técnicas de publicação e cada tela de configuração sincronizada a partir do Organizador.',
    }),
  }),
  tagline: Object.freeze({
    fr: 'Vitrine publique instantanée, SEO par troupe, Agenda Live & Espace Booking Pro',
    pt: 'Vitrine pública instantânea, SEO por grupo, Agenda ao Vivo & Espaço do Contratante',
  }),
  intro: Object.freeze({
    fr: 'Faites rayonner votre troupe sans maintenance technique : site public SSR multi-groupe, galerie HD, dossier organisateur pro, agenda synchronisé et formulaire de devis relié directement au pipeline concerts d’Organizador.',
    pt: 'Divulgue seu grupo sem manutenção técnica: site público SSR multigrupo, galeria HD, portfólio pro, agenda sincronizada e formulário de orçamento ligado diretamente ao funil de shows do Organizador.',
  }),
  audienceTags: Object.freeze([
    Object.freeze({ fr: 'Visiteurs & Programmateurs', pt: 'Visitantes & Contratantes' }),
    Object.freeze({ fr: 'Communication & Diffusion', pt: 'Comunicação & Difusão' }),
    Object.freeze({ fr: 'Synchronisé Organizador', pt: 'Sincronizado Organizador' }),
  ]),
  ctaUrlKey: 'mostrador',
  panorama: MOSTRADOR_POLE_0_PANORAMA,
  baseHighlights: Object.freeze([]),
  deepReferenceGroups: MOSTRADOR_DEEP_REFERENCE_GROUPS,
  platforms: Object.freeze([
    Object.freeze({
      id: 'web',
      label: Object.freeze({
        fr: 'Portail Web & Mobile',
        pt: 'Portal Web & Mobile',
      }),
      status: 'ready',
      poles: Object.freeze([
        MOSTRADOR_POLE_1,
        MOSTRADOR_POLE_2,
        MOSTRADOR_POLE_3,
      ]),
    }),
  ]),
});
