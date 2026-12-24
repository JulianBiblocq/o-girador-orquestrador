/**
 * Fiche complète à 2 niveaux de l'application O Girador Dançador (Lot E3).
 * Accès direct ouvert vers `https://dancador.o-girador.com` (décision produit validée).
 * - Niveau 1 : Panorama + Schéma SVG scénique 1 m² + 4 pôles / 12 fiches (Option A)
 * - Niveau 2 : Accordéons `<details><summary>` sur l'orientation, `audio_masters` et le pont SSO.
 */

import { DANCADOR_POLE_0_PANORAMA } from './dancadorPole0Panorama.js';
import { DANCADOR_POLE_1 } from './dancadorPole1.js';
import { DANCADOR_POLE_2 } from './dancadorPole2.js';
import { DANCADOR_POLE_3 } from './dancadorPole3.js';
import { DANCADOR_POLE_4 } from './dancadorPole4.js';
import { DANCADOR_DEEP_REFERENCE_GROUPS } from './dancadorDeepReferences.js';

export const DANCADOR_GUIDE = Object.freeze({
  slug: 'dancador',
  name: 'Dançador',
  isComplete: true,
  hasSvgShowcase: true,
  theme: 'light',
  svgShowcaseCopy: Object.freeze({
    kicker: Object.freeze({
      fr: 'Schéma scénique Cordel — Dançador',
      pt: 'Diagrama cênico Cordel — Dançador',
    }),
    title: Object.freeze({
      fr: 'Grille métrique `1 m²`, Orientation Face/Dos/Miroir & Boucles `/sections`',
      pt: 'Grade métrica `1 m²`, Orientação Frente/Costas/Espelho & Loops `/sections`',
    }),
    subtitle: Object.freeze({
      fr: 'Placement du cortège autour du Batuque, repères Pied Gauche / Pied Droit lisibles à l’endroit et synchronisation sur les mesures de Sequenciador.',
      pt: 'Posicionamento do cortejo ao redor do Batuque, selos Pé Esquerdo / Pé Direito legíveis e sincronização com os compassos do Sequenciador.',
    }),
  }),
  deepAccordionCopy: Object.freeze({
    kicker: Object.freeze({
      fr: 'Niveau 2 — Repères Techniques',
      pt: 'Nível 2 — Referências Técnicas',
    }),
    title: Object.freeze({
      fr: 'Orientation Miroir/Dos, `audio_masters` & pont SSO avec Organizador',
      pt: 'Orientação Espelho/Costas, `audio_masters` & ponte SSO com Organizador',
    }),
    subtitle: Object.freeze({
      fr: 'Détails pratiques sur les pastilles latérales, la lecture des changements de tempo/signatures et le suivi collectif.',
      pt: 'Detalhes práticos sobre selos laterais, leitura de trocas de andamento/fórmulas e acompanhamento coletivo.',
    }),
  }),
  tagline: Object.freeze({
    fr: 'Studio chorégraphique, Formations métriques 1 m², Studio Caméra & Espace Élève',
    pt: 'Estúdio coreográfico, Formações métricas 1 m², Estúdio Câmera & Área do Aluno',
  }),
  intro: Object.freeze({
    fr: 'Construisez vos chorégraphies directement sur les mesures et signaux de Sequenciador, placez votre cortège sur grille `1 m²`, filmez avec repères de cadrage et offrez aux élèves un lecteur ralenti `0.25x–1.0x` à hauteur préservée.',
    pt: 'Monte suas coreografias sobre os compassos e sinais do Sequenciador, posicione o cortejo em grade `1 m²`, grave com guias de enquadramento e ofereça aos alunos reprodução lenta `0.25x–1.0x` com altura preservada.',
  }),
  audienceTags: Object.freeze([
    Object.freeze({ fr: 'Chorégraphes & Mestres', pt: 'Coreógrafos & Mestres' }),
    Object.freeze({ fr: 'Danseurs & Élèves', pt: 'Dançarinos & Alunos' }),
    Object.freeze({ fr: 'Accès direct ouvert', pt: 'Acesso direto aberto' }),
  ]),
  ctaUrlKey: 'dancador',
  panorama: DANCADOR_POLE_0_PANORAMA,
  baseHighlights: Object.freeze([]),
  deepReferenceGroups: DANCADOR_DEEP_REFERENCE_GROUPS,
  platforms: Object.freeze([
    Object.freeze({
      id: 'studio-danse',
      label: Object.freeze({
        fr: 'Studio & Espace Élève',
        pt: 'Estúdio & Área do Aluno',
      }),
      status: 'ready',
      poles: Object.freeze([
        DANCADOR_POLE_1,
        DANCADOR_POLE_2,
        DANCADOR_POLE_3,
        DANCADOR_POLE_4,
      ]),
    }),
  ]),
});
