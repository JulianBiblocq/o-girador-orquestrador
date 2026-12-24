/**
 * Pôle 2 de Dançador : Catalogue de Pas, Orientation Scène & Formations SVG — 3 fiches (Option A).
 */

import { buildGuideCard } from '../guideSchemaHelpers.js';

export const DANCADOR_POLE_2 = Object.freeze({
  id: 'pole-2',
  num: '02',
  title: Object.freeze({
    fr: 'Catalogue de Pas, Orientation Scène & Formations SVG',
    pt: 'Catálogo de Passos, Orientação Cênica & Formações SVG',
  }),
  subtitle: Object.freeze({
    fr: 'Classer les pas, orienter les appuis (Face / Dos / Miroir) et valider les formations sur une grille métrique 1 m².',
    pt: 'Organizar os passos, orientar os apoios (Frente / Costas / Espelho) e validar formações em grade métrica 1 m².',
  }),
  cards: Object.freeze([
    buildGuideCard({
      id: 'da-04-grille-metrique-formations',
      code: 'DA-04',
      level: 'studio',
      diagramId: 'dancador-stage-orientation',
      title: {
        fr: 'Formations de cortège sur grille métrique `1 m²` & zone Batuque',
        pt: 'Formações de cortejo em grade métrica `1 m²` & área Batuque',
      },
      goal: {
        fr: 'Vérifier sur plan que tous les danseurs et la zone Batuque tiennent physiquement dans la scène ou la rue.',
        pt: 'Conferir no plano se todo o elenco e o espaço do Batuque cabem fisicamente no palco ou na rua.',
      },
      context: {
        fr: 'Le moteur `stageMetricMath` contrôle l’envergure entre danseurs (`confortable`, `serre`, `impossible`) et les collisions avec le Batuque.',
        pt: 'O motor `stageMetricMath` verifica o espaçamento (`confortable`, `serre`, `impossible`) e colisões com o Batuque.',
      },
      steps: {
        fr: [
          'Réglez la largeur et la profondeur réelles du lieu en mètres pour tracer la grille `1 m²`.',
          'Positionnez la zone Batuque puis placez vos danseurs en ligne, quinconce, cortège ou cercle.',
          'Observez l’alerte de densité et les trajectoires interpolées lors du passage d’une formation à la suivante.',
        ],
        pt: [
          'Defina largura e profundidade reais do espaço em metros para gerar a grade `1 m²`.',
          'Posicione a área do Batuque e distribua os dançarinos em linha, diagonal, cortejo ou roda.',
          'Observe os alertas de espaçamento e as trajetórias interpoladas entre duas formações.',
        ],
      },
      tip: {
        fr: 'Exportez un plan de placement en PDF pour distribuer les repères au sol avant une balance ou un défilé.',
        pt: 'Exporte o mapa de posicionamento em PDF para orientar a equipe antes da passagem de som ou desfile.',
      },
    }),
    buildGuideCard({
      id: 'da-05-orientation-face-dos-miroir',
      code: 'DA-05',
      level: 'practice',
      title: {
        fr: 'Orientation scénique *Face / Dos / Miroir* & pastilles Pied Gauche / Droit',
        pt: 'Orientação cênica *Frente / Costas / Espelho* & selos Pé Esquerdo / Direito',
      },
      goal: {
        fr: 'Supprimer toute confusion droite/gauche entre la captation vidéo et l’apprentissage des élèves.',
        pt: 'Eliminar qualquer confusão direita/esquerda entre a gravação e o estudo dos alunos.',
      },
      context: {
        fr: '`StepFootOrientationOverlay` place les pastilles anatomiques lisibles (sans effet miroir sur le texte) selon `priseDeVue` (`face` ou `dos`).',
        pt: '`StepFootOrientationOverlay` posiciona selos anatômicos legíveis (sem espelhar o texto) conforme `priseDeVue` (`face` ou `dos`).',
      },
      steps: {
        fr: [
          'Indiquez sur chaque fiche de pas s’il a été filmé de face ou de dos.',
          'Quand un pas est filmé de face, le lecteur active automatiquement le mode Miroir par défaut côté élève.',
          'Vérifiez que les pastilles Pied Gauche et Pied Droit suivent fidèlement le retournement à l’écran.',
        ],
        pt: [
          'Informe em cada ficha se o passo foi gravado de frente ou de costas.',
          'Quando gravado de frente, o modo Espelho é ativado por padrão para o aluno.',
          'Confira se os selos Pé Esquerdo e Pé Direito acompanham corretamente a inversão na tela.',
        ],
      },
      tip: {
        fr: 'Pour les signes gestuels de direction, les pastilles basculent automatiquement en « Côté Gauche / Côté Droit ».',
        pt: 'Para sinais manuais de direção, os selos mudam automaticamente para « Lado Esquerdo / Lado Direito ».',
      },
    }),
    buildGuideCard({
      id: 'da-06-catalogue-pas-dossiers',
      code: 'DA-06',
      level: 'studio',
      title: {
        fr: 'Catalogue de pas, signaux, niveaux et notes culturelles',
        pt: 'Catálogo de passos, sinais, níveis e notas culturais',
      },
      goal: {
        fr: 'Centraliser le vocabulaire chorégraphique de la troupe avec son contexte culturel et son niveau pédagogique.',
        pt: 'Centralizar o vocabulário coreográfico do grupo com contexto cultural e nível pedagógico.',
      },
      context: {
        fr: 'Chaque pas regroupe sa vidéo, sa vignette, ses consignes de coaching, son niveau et un dossier thématique.',
        pt: 'Cada passo reúne vídeo, miniatura, dicas de coaching, nível e pasta temática.',
      },
      steps: {
        fr: [
          'Classez vos pas et signaux dans des dossiers clairs (Base, Marches, Salutations, Viradas).',
          'Complétez la fiche culturelle et l’angle de prise de vue (`face` / `dos`) pour chaque entrée.',
          'Filtrez rapidement le catalogue par statut de révision enseignant avant la mise à disposition aux élèves.',
        ],
        pt: [
          'Organize passos e sinais em pastas claras (Base, Marchas, Saudações, Viradas).',
          'Preencha a ficha cultural e o ângulo de câmera (`face` / `dos`) de cada item.',
          'Filtre rapidamente por status de revisão do professor antes de liberar aos alunos.',
        ],
      },
      tip: {
        fr: 'Les ressources du catalogue restent en cache local hors-ligne pour travailler en salle sans connexion.',
        pt: 'Os itens do catálogo ficam em cache offline para ensaiar em qualquer sala sem internet.',
      },
    }),
  ]),
});
