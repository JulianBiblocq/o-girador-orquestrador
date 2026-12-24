/**
 * Pôle 2 de Mostrador : Présentation, Galerie Médias & Réseaux Sociaux (3 fiches, Option A).
 * Aligné sur `vitrine-presentation`, `vitrine-galerie` et `vitrine-reseaux`.
 */

import { buildGuideCard } from '../guideSchemaHelpers.js';

export const MOSTRADOR_POLE_2 = Object.freeze({
  id: 'pole-2',
  num: '02',
  title: Object.freeze({
    fr: 'Présentation, Galerie Médias & Réseaux Sociaux',
    pt: 'Apresentação, Galeria de Mídias & Redes Sociais',
  }),
  subtitle: Object.freeze({
    fr: 'Récit culturel de la troupe, galerie HD photo/vidéo et passerelles vers vos canaux officiels.',
    pt: 'História cultural do grupo, galeria HD de fotos e vídeos e links para seus canais oficiais.',
  }),
  cards: Object.freeze([
    buildGuideCard({
      id: 'mos-04-presentation-histoire',
      code: 'MOS-04',
      level: 'practice',
      title: {
        fr: 'Présentation, histoire & esprit du groupe',
        pt: 'Apresentação, história & espírito da trupe',
      },
      goal: {
        fr: 'Présenter les origines culturelles, la direction artistique et la richesse des pupitres de la troupe.',
        pt: 'Apresentar as origens culturais, a direção artística e a força dos naipes do grupo.',
      },
      context: {
        fr: 'Les sections narratives s’adaptent automatiquement à la langue du visiteur et aux formats mobiles.',
        pt: 'As seções institucionais adaptam-se automaticamente à leitura no celular e no computador.',
      },
      steps: {
        fr: [
          'Racontez l’histoire de l’association et la tradition culturelle portée par la troupe.',
          'Présentez la direction artistique, l’ensemble instrumental et la section chorégraphique.',
          'Structurez vos paragraphes et visuels pour offrir une lecture claire sur mobile.',
        ],
        pt: [
          'Conte a trajetória da associação e a tradição cultural celebrada pelo grupo.',
          'Apresente a direção artística, o conjunto instrumental e a ala coreográfica aos visitantes.',
          'Organize textos e imagens para garantir leitura agradável no celular e no computador.',
        ],
      },
      tip: {
        fr: 'Privilégiez des paragraphes courts et précis pour retenir l’attention des programmateurs dès la première lecture.',
        pt: 'Use parágrafos curtos e claros para prender a atenção de produtores logo na primeira leitura.',
      },
    }),
    buildGuideCard({
      id: 'mos-05-galerie-medias',
      code: 'MOS-05',
      level: 'practice',
      title: {
        fr: 'Galerie photo HD & captations vidéo publiques',
        pt: 'Galeria de fotos HD & vídeos públicos',
      },
      goal: {
        fr: 'Valoriser l’énergie des cortèges et concerts tout en respectant les crédits photographiques.',
        pt: 'Valorizar a energia dos cortejos e palcos respeitando sempre os créditos fotográficos.',
      },
      context: {
        fr: 'Vous choisissez librement l’ordre d’affichage des clichés et ajoutez les liens YouTube ou Vimeo phares.',
        pt: 'Você ordena livremente as fotografias e adiciona links dos vídeos de destaque no YouTube ou Vimeo.',
      },
      steps: {
        fr: [
          'Téléversez ou sélectionnez des clichés haute définition en mentionnant les crédits photo.',
          'Ajoutez les liens de vos captations vidéo phares (YouTube ou Vimeo).',
          'Ordonnez les médias pour valoriser l’énergie des cortèges et des spectacles.',
        ],
        pt: [
          'Envie ou selecione fotos em alta definição informando os créditos fotográficos.',
          'Adicione links dos vídeos de destaque do grupo (YouTube ou Vimeo).',
          'Ordene a galeria para valorizar a energia dos cortejos e palcos.',
        ],
      },
      tip: {
        fr: 'Placez en première position une photo horizontale lumineuse de cortège : c’est celle qui inspire le plus confiance.',
        pt: 'Coloque uma foto horizontal bem iluminada de cortejo em primeiro lugar para causar ótimo impacto visual.',
      },
    }),
    buildGuideCard({
      id: 'mos-06-reseaux-infolettre',
      code: 'MOS-06',
      level: 'practice',
      title: {
        fr: 'Réseaux sociaux & infolettre publique',
        pt: 'Redes sociais & informativo público',
      },
      goal: {
        fr: 'Convertir vos visiteurs ponctuels en public fidèle averti des prochains concerts.',
        pt: 'Transformar visitantes ocasionais em público fiel informado sobre os próximos shows.',
      },
      context: {
        fr: 'Mostrador centralise vos liens Instagram, Facebook, YouTube ou SoundCloud ainsi que le formulaire d’abonnement public.',
        pt: 'O Mostrador reúne seus links de Instagram, Facebook, YouTube ou SoundCloud junto ao formulário de inscrição.',
      },
      steps: {
        fr: [
          'Renseignez les adresses officielles Instagram, Facebook, YouTube ou SoundCloud du groupe.',
          'Configurez le formulaire d’inscription à l’infolettre pour recueillir les abonnés publics.',
          'Testez chaque lien externe afin de garantir une redirection fluide depuis Mostrador.',
        ],
        pt: [
          'Insira os endereços oficiais de Instagram, Facebook, YouTube ou SoundCloud da trupe.',
          'Configure o formulário de inscrição no informativo para cadastrar o público interessado.',
          'Teste cada link externo para garantir o redirecionamento correto no Mostrador.',
        ],
      },
      tip: {
        fr: 'Les abonnés récoltés peuvent être repris directement dans le Studio Communication d’Organizador.',
        pt: 'Os inscritos podem ser acompanhados diretamente no Estúdio Comunicação do Organizador.',
      },
    }),
  ]),
});
