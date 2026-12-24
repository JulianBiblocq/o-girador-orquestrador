/**
 * Pôle 1 de Cantador : Cabine & Calage au Diapason La — 3 fiches phares (Option A).
 */

import { buildGuideCard } from '../guideSchemaHelpers.js';

export const CANTADOR_POLE_1 = Object.freeze({
  id: 'pole-1',
  num: '01',
  title: Object.freeze({
    fr: 'Cabine & Calage au Diapason La',
    pt: 'Cabine & Alinhamento ao Diapasão Lá',
  }),
  subtitle: Object.freeze({
    fr: 'Enregistrer sa voix au diapason de la cloche sur l’accompagnement percussions seules et des boucles sans coupure.',
    pt: 'Gravar a voz no diapasão da campana sobre o acompanhamento só de percussão e loops contínuos.',
  }),
  cards: Object.freeze([
    buildGuideCard({
      id: 'ca-01-diapason-cloche',
      code: 'CA-01',
      level: 'studio',
      title: {
        fr: 'Calage automatique au diapason officiel La [415–466 Hz]',
        pt: 'Alinhamento automático ao diapasão oficial Lá [415–466 Hz]',
      },
      goal: {
        fr: 'Garantir que toutes les voix enregistrées vibrent à la même hauteur que la cloche et les tambours du groupe.',
        pt: 'Garantir que todas as vozes gravadas vibrem na mesma altura da campana e dos tambores do grupo.',
      },
      context: {
        fr: 'Cantador lit `referencePitchHz` (défaut 440 Hz, borné [415–466 Hz]) sans écraser la tonique `referencePitch` (ex. C4).',
        pt: 'O Cantador lê `referencePitchHz` (padrão 440 Hz, faixa [415–466 Hz]) sem sobrescrever a tônica `referencePitch` (ex.: C4).',
      },
      steps: {
        fr: [
          'Ouvrez la cabine vocale depuis votre association : le diapason officiel publié par Afinador s’affiche dans l’en-tête.',
          'Si besoin, ajustez manuellement la molette `referencePitchHz` entre 415 et 466 Hz pour une séance particulière.',
          'Écoutez le bourdon de référence ou la note tonique `referencePitch` avant de lancer la prise micro.',
        ],
        pt: [
          'Abra a cabine vocal pela sua associação: o diapasão oficial publicado pelo Afinador aparece no topo.',
          'Se necessário, ajuste manualmente o seletor `referencePitchHz` entre 415 e 466 Hz para uma sessão específica.',
          'Ouça a nota guia ou a tônica `referencePitch` antes de iniciar a captação no microfone.',
        ],
      },
      tip: {
        fr: 'Un léger écart de 20 cents avec la cloche suffit à fatiguer le chœur : vérifiez le diapason dès l’échauffement.',
        pt: 'Um desvio de apenas 20 cents frente à campana já cansa o coro: confira o diapasão logo no aquecimento.',
      },
    }),
    buildGuideCard({
      id: 'ca-02-baque-audio-seul',
      code: 'CA-02',
      level: 'practice',
      title: {
        fr: 'Écoute de l’accompagnement percussions seules (`baqueAudioUrl`)',
        pt: 'Escuta do acompanhamento só percussão (`baqueAudioUrl`)',
      },
      goal: {
        fr: 'Chanter librement sur le batuque nu sans être influencé par une ancienne voix témoin.',
        pt: 'Cantar livremente sobre o batuque puro sem ser influenciado por uma voz guia antiga.',
      },
      context: {
        fr: 'Lorsque Sequenciador exporte une piste percussions seules (`baqueAudioUrl`), Cantador la propose en bascule directe dans le casque.',
        pt: 'Quando o Sequenciador exporta a faixa só percussão (`baqueAudioUrl`), o Cantador oferece a troca direta no fone.',
      },
      steps: {
        fr: [
          'Dans la barre de transport de la cabine, sélectionnez le mode « Batuque seul » pour charger `baqueAudioUrl`.',
          'Basculez en « Mix complet » à tout moment pour comparer votre phrasé avec la voix guide de référence.',
          'Ajustez le niveau du retour casque et du clic guide avant d’enregistrer votre prise (`tomada`).',
        ],
        pt: [
          'Na barra de transporte da cabine, selecione « Batuque só » para carregar `baqueAudioUrl`.',
          'Alterne para « Mix completo » quando quiser comparar seu fraseado com a voz guia de referência.',
          'Ajuste o volume do retorno de fone e do clique guia antes de gravar sua tomada.',
        ],
      },
      tip: {
        fr: 'Enregistrez au casque fermé pour éviter que les Alfaias ne repassent dans la capsule du micro.',
        pt: 'Grave com fone fechado para evitar vazamento das Alfaias na cápsula do microfone.',
      },
    }),
    buildGuideCard({
      id: 'ca-03-boucles-sections',
      code: 'CA-03',
      level: 'practice',
      title: {
        fr: 'Boucles `/sections` sans coupure de résonance',
        pt: 'Loops `/sections` sem corte de ressonância',
      },
      goal: {
        fr: 'Répéter en continu un appel, un refrain ou une subida sans cassure brutale à la fin de la mesure.',
        pt: 'Repetir continuamente uma chamada, refrão ou subida sem corte brusco no fim do compasso.',
      },
      context: {
        fr: 'Les repères de sections publiés depuis Sequenciador découpent la Toada en blocs musicaux bouclables proprement.',
        pt: 'As marcações de seções publicadas pelo Sequenciador dividem a Toada em blocos musicais contínuos.',
      },
      steps: {
        fr: [
          'Choisissez une section dans la frise (Introduction, Appel, Refrain Coro ou Virada).',
          'Activez la boucle : le moteur préserve la queue de résonance à chaque retour sur le Temps 1.',
          'Réduisez la vitesse de travail si besoin puis enchaînez trois passages stables avant de passer au morceau entier.',
        ],
        pt: [
          'Escolha uma seção na linha do tempo (Introdução, Chamada, Refrão Coro ou Virada).',
          'Ative o loop: o motor preserva a cauda de ressonância a cada retorno ao Tempo 1.',
          'Reduza a velocidade se precisar e faça três repetições estáveis antes de cantar a peça completa.',
        ],
      },
      tip: {
        fr: 'Utilisez le pré-compte de 4 temps du Gonguê pour poser votre respiration avant l’attaque de la boucle.',
        pt: 'Use a pré-contagem de 4 tempos do Gonguê para preparar o ar antes do ataque do loop.',
      },
    }),
  ]),
});
