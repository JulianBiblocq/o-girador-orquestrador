/**
 * Pôle 4 d'Afinador : Banc d'Atelier & Lutherie — 3 fiches phares.
 */

import { buildGuideCard } from '../guideSchemaHelpers.js';

export const AFINADOR_POLE_4 = Object.freeze({
  id: 'pole-4',
  num: '04',
  title: Object.freeze({
    fr: 'Banc d’Atelier & Lutherie',
    pt: 'Bancada de Oficina & Luthieria',
  }),
  subtitle: Object.freeze({
    fr: 'Choisir et chauler ses peaux naturelles, tailler pirulito et bacalhau, limer une campane en sécurité et doser les abafadores.',
    pt: 'Escolher e calear peles naturais, confeccionar pirulito e bacalhau, limar campânula com segurança e dosar abafadores.',
  }),
  cards: Object.freeze([
    buildGuideCard({
      id: 'af-10-choix-peaux-naturelles',
      code: 'AF-10',
      level: 'studio',
      title: {
        fr: 'Choisir ses peaux naturelles : chaulée, rasée sans chaux ou avec poils',
        pt: 'Escolher peles naturais: caleada, raspada sem cal ou com pelo',
      },
      goal: {
        fr: 'Sélectionner la préparation de derme adaptée au timbre recherché et inspecter chaque peau à la lumière avant montage.',
        pt: 'Selecionar o preparo de couro adequado ao timbre desejado e inspecionar cada pele contra a luz antes da montagem.',
      },
      context: {
        fr: 'À tension égale, une peau avec poils reste très mate, une peau rasée sans chaux offre un grain chaud aux harmoniques riches et une peau chaulée délivre une projection franche et nerveuse.',
        pt: 'Na mesma tensão, o couro com pelo soa bem seco, a pele raspada sem cal entrega timbre quente com harmônicos amplos e a pele caleada projeta com resposta franca e nervosa.',
      },
      steps: {
        fr: [
          'Inspectez vos peaux par transparence devant une fenêtre : réservez la plus saine et épaisse pour la frappe, la plus fine et régulière pour la résonance.',
          'Arbitrez entre peau rasée (grave profond chaleureux) et peau chaulée (attaque nette et grande tenue).',
          'Pour préparer vous-même une peau d’Alfaia, suivez le tutoriel illustré en 11 étapes et 24 photos dans le Carnet d’Atelier ci-dessous.',
        ],
        pt: [
          'Inspecione as peles contra a luz: reserve a mais íntegra e espessa para a batedeira e a mais fina e regular para a resposta.',
          'Escolha entre pele raspada sem cal (grave profundo e quente) e pele caleada (ataque definido e grande sustentação).',
          'Para tratar você mesmo uma pele de Alfaia, siga o tutorial ilustrado de 11 etapas e 24 fotos no Caderno de Oficina abaixo.',
        ],
      },
      tip: {
        fr: 'Sur une Alfaia traditionnelle, l’anneau interne (`anel de madeira`) comme le cerclage externe (`aro de madeira`) sont en bois.',
        pt: 'Na Alfaia tradicional, tanto o anel interno (`anel de madeira`) quanto o aro externo (`aro de madeira`) são de madeira.',
      },
    }),
    buildGuideCard({
      id: 'af-11-zabumba-pirulito-bacalhau',
      code: 'AF-11',
      level: 'practice',
      diagramId: 'zabumba_mallets_compare',
      title: {
        fr: 'Fabrication & équilibre Pirulito / Bacalhau (Zabumba)',
        pt: 'Confecção & equilíbrio de Pirulito / Bacalhau (Zabumba)',
      },
      goal: {
        fr: 'Adapter le poids de la mailloche grave et la flexibilité du fouet aigu pour faire chanter les deux peaux sans fatigue.',
        pt: 'Ajustar o peso da maçaneta grave e a flexibilidade da vareta aguda para fazer as duas peles falarem sem fadiga.',
      },
      context: {
        fr: 'La géométrie des deux baguettes commande directement la séparation spectrale entre le grave rond du pirulito et le claquement sec du bacalhau.',
        pt: 'A geometria das duas baquetas comanda diretamente a separação sonora entre o grave cheio do pirulito e o estalo seco do bacalhau.',
      },
      steps: {
        fr: [
          'Confectionnez le pirulito sur un manche léger avec un noyau souple (mousse + laine ou cuir fin serré) pour éviter tout choc dur.',
          'Préparez un bacalhau long, fin et souple (bambou, bois flexible ou jonc synthétique) capable de fouetter la peau de réponse sans la marquer.',
          'Vérifiez le couple pirulito / bacalhau sur votre Zabumba une fois l’abafador de frappe positionné.',
        ],
        pt: [
          'Monte o pirulito em cabo leve com miolo macio (espuma envolta em lã ou couro fino firme) para evitar impacto duro.',
          'Prepare um bacalhau longo, fino e flexível (bambu, madeira maleável ou fibra) capaz de chicotear a pele resposta sem marcá-la.',
          'Teste o par pirulito / bacalhau na Zabumba depois de posicionar o abafador da pele batedeira.',
        ],
      },
      tip: {
        fr: 'Un bacalhau trop rigide fatigue le poignet et marque la peau fine de réponse ; privilégiez toujours une légère flexion naturelle.',
        pt: 'Um bacalhau rígido demais cansa o punho e marca a pele fina de resposta; prefira sempre uma leve flexibilidade natural.',
      },
    }),
    buildGuideCard({
      id: 'af-12-limage-cloche-abafadores',
      code: 'AF-12',
      level: 'studio',
      diagramId: 'bell_filing_lip',
      title: {
        fr: 'Retouche irréversible d’une campane à la lime & dosage des Abafadores',
        pt: 'Ajuste irreversível de campânula na lima & dosagem de Abafadores',
      },
      goal: {
        fr: 'Monter avec précision une cloche légèrement trop basse sans abîmer l’acier, et contrôler la queue de résonance des fûts.',
        pt: 'Subir com precisão uma campânula levemente grave sem danificar o aço e controlar a sobra de ressonância dos tambores.',
      },
      context: {
        fr: 'Limer la lèvre libre raccourcit la campane et monte sa fréquence ; à l’inverse, les abafadores internes ou externes apprivoisent les harmoniques trop longues des tambours en salle réverbérante.',
        pt: 'Limar a borda livre encurta a campânula e sobe a frequência; já os abafadores internos ou externos domam os harmônicos excessivos em salas reverberantes.',
      },
      steps: {
        fr: [
          'Pour une cloche : calez-la en mors doux (bois/cuir), ne touchez jamais au pli ni au dôme, et passez une lime douce à plat uniquement sur la lèvre libre.',
          'Laissez refroidir le fer au moins 30 secondes avant toute mesure dans le capteur Avant / Après d’Afinador (la chaleur abaisse temporairement la note).',
          'Pour les abafadores : posez de fines bandes de mousse à la néoprène contre la paroi interne de l’Alfaia ou un matage léger sur Zabumba/Pandeiro, puis activez le mode « Avec abafador ».',
        ],
        pt: [
          'Para a campânula: prenda em morsa protegida (madeira/couro), nunca toque na dobra ou no topo e passe lima fina plana apenas na borda livre.',
          'Deixe o ferro esfriar por pelo menos 30 segundos antes de medir no sensor Antes / Depois do Afinador (o calor baixa a nota temporariamente).',
          'Para abafadores: cole tiras finas de espuma com cola de contato na parede interna da Alfaia ou use controle leve na Zabumba/Pandeiro com o modo "Com abafador".',
        ],
      },
      tip: {
        fr: 'Retirez très peu de matière à chaque passe de lime : on peut toujours remonter une cloche d’un quart de ton, jamais redescendre.',
        pt: 'Remova pouquíssimo metal a cada passada de lima: sempre é possível subir mais um pouco, mas nunca descer a nota.',
      },
    }),
  ]),
});
