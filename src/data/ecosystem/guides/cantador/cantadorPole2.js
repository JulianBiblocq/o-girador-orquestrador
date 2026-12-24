/**
 * Pôle 2 de Cantador : Mélodie, Piano Roll & Grammaire Vocale v2 — 3 fiches phares (Option A).
 */

import { buildGuideCard } from '../guideSchemaHelpers.js';

export const CANTADOR_POLE_2 = Object.freeze({
  id: 'pole-2',
  num: '02',
  title: Object.freeze({
    fr: 'Mélodie, Piano Roll & Grammaire Vocale v2',
    pt: 'Melodia, Piano Roll & Gramática Vocal v2',
  }),
  subtitle: Object.freeze({
    fr: 'Découper les syllabes, coder les mélismes legato, les élisions et les soudures de durée sans collision.',
    pt: 'Dividir sílabas, registrar melismas legato, elisões e ligaduras de duração sem colisão.',
  }),
  cards: Object.freeze([
    buildGuideCard({
      id: 'ca-04-piano-roll-mestre-coro',
      code: 'CA-04',
      level: 'studio',
      diagramId: 'vocal-grammar-v2',
      title: {
        fr: 'Édition Piano Roll *Mestre / Puxador* et *Coro* en Grammaire Vocale v2',
        pt: 'Edição Piano Roll *Mestre / Puxador* e *Coro* em Gramática Vocal v2',
      },
      goal: {
        fr: 'Aligner visuellement chaque note chantée sur la grille rythmique avec une distinction nette entre appel soliste et réponse du chœur.',
        pt: 'Alinhar visualmente cada nota cantada na grade rítmica com separação clara entre solo e resposta do coro.',
      },
      context: {
        fr: 'La Grammaire Vocale v2 (`grammarVersion: 2`) garantit une lecture identique entre Organizador, Cantador et Sequenciador.',
        pt: 'A Gramática Vocal v2 (`grammarVersion: 2`) garante leitura idêntica entre Organizador, Cantador e Sequenciador.',
      },
      steps: {
        fr: [
          'Placez les syllabes d’attaque sur les subdivisions du Piano Roll en distinguant les pistes Puxador et Coro.',
          'Utilisez `0` (badge `𝄽`) pour tout silence explicite et `_` pour prolonger une voyelle ou glisser en mélisme legato.',
          'Séparez les syllabes internes par `-`, liez les élisions par `\'` et soudez les durées inter-temps par `/`.',
        ],
        pt: [
          'Posicione as sílabas de ataque nas subdivisões do Piano Roll separando as faixas Puxador e Coro.',
          'Use `0` (selo `𝄽`) para silêncio explícito e `_` para prolongar vogal ou ligar melisma legato.',
          'Separe sílabas internas com `-`, una elisões com `\'` e ligue durações entre tempos com `/`.',
        ],
      },
      tip: {
        fr: 'La migration `v1 → v2` est idempotente à la lecture : vos anciennes Toadas conservent leur intention musicale.',
        pt: 'A migração `v1 → v2` é idempotente na leitura: suas Toadas antigas preservam a intenção musical.',
      },
    }),
    buildGuideCard({
      id: 'ca-05-coupe-syllabique-varal',
      code: 'CA-05',
      level: 'studio',
      title: {
        fr: 'Bijection syllabique `<u>` (Varal) ↔ `-` (Atelier Papier)',
        pt: 'Bijeção silábica `<u>` (Varal) ↔ `-` (Oficina de Papel)',
      },
      goal: {
        fr: 'Conserver un texte lisible sans tirets pour les élèves sur le Varal tout en gardant un calage rythmique exact.',
        pt: 'Manter a letra limpa sem hífens para os alunos no Varal preservando o alinhamento rítmico exato.',
      },
      context: {
        fr: 'Les balises `<u>` dans `parolesOriginales` marquent le début de chaque syllabe (`<u>m</u>ar<u>c</u>a<u>ç</u>ão`).',
        pt: 'As tags `<u>` em `parolesOriginales` marcam o início de cada sílaba (`<u>m</u>ar<u>c</u>a<u>ç</u>ão`).',
      },
      steps: {
        fr: [
          'Dans l’éditeur, placez une balise `<u>` devant chaque attaque syllabique importante.',
          'Vérifiez la correspondance `1:1` avec les coupes `-` (`MAR- CA- ÇÃO`) générées dans l’Atelier Papier.',
          'Contrôlez que les extensions visuelles `───` disparaissent bien des vues karaoké et extractions de paroles.',
        ],
        pt: [
          'No editor, marque cada ataque silábico importante com a tag `<u>`.',
          'Confira a correspondência `1:1` com os hífens `-` (`MAR- CA- ÇÃO`) gerados na Oficina de Papel.',
          'Valide que as extensões visuais `───` são filtradas das telas karaokê e exportações de letra.',
        ],
      },
      tip: {
        fr: 'N’utilisez jamais un `-` isolé pour coder un silence ou une tenue : ce rôle est réservé à `0` et `_`.',
        pt: 'Nunca use um `-` isolado para indicar pausa ou sustentação: esse papel pertence a `0` e `_`.',
      },
    }),
    buildGuideCard({
      id: 'ca-06-elisions-soudures',
      code: 'CA-06',
      level: 'practice',
      title: {
        fr: 'Maîtriser les élisions vocaliques (`\'`) et soudures de durée (`/`)',
        pt: 'Dominar elisões vocálicas (`\'`) e ligaduras de duração (`/`)',
      },
      goal: {
        fr: 'Respecter le balanço naturel du portugais chanté lorsque deux voyelles se rejoignent ou franchissent un temps fort.',
        pt: 'Respeitar o balanço natural do português cantado quando duas vogais se unem ou cruzam o tempo forte.',
      },
      context: {
        fr: 'L’apostrophe ASCII `\'` code les élisions (`E\'O`, `d\'água`) et `/` relie des durées (`4/4`, `1/4/3`) sans briser les signatures `[sig:4/4]`.',
        pt: 'O apóstrofo ASCII `\'` codifica elisões (`E\'O`, `d\'água`) e `/` liga durações (`4/4`, `1/4/3`) sem quebrar `[sig:4/4]`.',
      },
      steps: {
        fr: [
          'Repérez dans la phrase les rencontres de voyelles chantées sur une seule subdivision et normalisez-les avec `\'`.',
          'Quand une syllabe traverse la barre de temps, écrivez sa durée soudée avec `/` (ex. `1/4/3`).',
          'Relancez la lecture Piano Roll pour entendre la liaison fluide sans double attaque de consonne.',
        ],
        pt: [
          'Identifique encontros de vogais cantadas numa só subdivisão e normalize com apóstrofo ASCII `\'`.',
          'Quando uma sílaba atravessar a barra de tempo, registre sua duração ligada com `/` (ex.: `1/4/3`).',
          'Ouça novamente no Piano Roll para confirmar a passagem fluida sem duplo ataque.',
        ],
      },
      tip: {
        fr: 'Les accords entre crochets `[G/B]` et les signatures `[sig:4/4]` sont protégés avant l’analyse des soudures `/`.',
        pt: 'Acordes entre colchetes `[G/B]` e fórmulas `[sig:4/4]` são protegidos antes da análise das ligaduras `/`.',
      },
    }),
  ]),
});
