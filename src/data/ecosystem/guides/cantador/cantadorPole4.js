/**
 * Pôle 4 de Cantador : Partitions 2 portées, Packs Toadas & Ponts — 3 fiches phares (Option A).
 */

import { buildGuideCard } from '../guideSchemaHelpers.js';

export const CANTADOR_POLE_4 = Object.freeze({
  id: 'pole-4',
  num: '04',
  title: Object.freeze({
    fr: 'Partitions 2 portées, Packs Toadas & Ponts Écosystème',
    pt: 'Partituras 2 pautas, Pacotes Toadas & Pontes do Ecossistema',
  }),
  subtitle: Object.freeze({
    fr: 'Exporter des partitions propres, conditionner des packs Cloud et relier Organizador, Cantador et Sequenciador.',
    pt: 'Exportar partituras limpas, empacotar Toadas na Nuvem e conectar Organizador, Cantador e Sequenciador.',
  }),
  cards: Object.freeze([
    buildGuideCard({
      id: 'ca-10-partitions-deux-portees',
      code: 'CA-10',
      level: 'studio',
      title: {
        fr: 'Partitions vocales 2 portées (Mestre/Puxador + Coro) & impression',
        pt: 'Partituras vocais em 2 pautas (Mestre/Puxador + Coro) & impressão',
      },
      goal: {
        fr: 'Produire un support imprimable clair associant la mélodie soliste, la réponse chorale et les paroles alignées.',
        pt: 'Gerar material imprimível claro reunindo melodia solista, resposta do coro e letra alinhada.',
      },
      context: {
        fr: 'Les fiches 2 portées réunissent hauteurs, rythmes, coupes syllabiques et notes culturelles extraites du lexique.',
        pt: 'As fichas em 2 pautas reúnem alturas, ritmos, divisões silábicas e notas culturais do léxico.',
      },
      steps: {
        fr: [
          'Vérifiez la tonalité, la clé et le diapason `referencePitchHz` affichés en tête de partition.',
          'Contrôlez la lisibilité des liaisons `_` et des silences `𝄽` sur les deux portées superposées.',
          'Exportez le document PDF prêt pour les répétitions ou le cahier de chants de votre association.',
        ],
        pt: [
          'Confira tonalidade, clave e diapasão `referencePitchHz` exibidos no cabeçalho da partitura.',
          'Revise a clareza das ligaduras `_` e pausas `𝄽` nas duas pautas sobrepostas.',
          'Exporte o documento PDF pronto para os ensaios ou caderno de cantos da associação.',
        ],
      },
      tip: {
        fr: 'Les balises `<u>` de début de syllabe restent invisibles à l’écran tout en guidant l’alignement syllabique.',
        pt: 'As tags `<u>` de início de sílaba permanecem discretas enquanto garantem o alinhamento silábico.',
      },
    }),
    buildGuideCard({
      id: 'ca-11-packs-toadas-cloud',
      code: 'CA-11',
      level: 'studio',
      title: {
        fr: 'Packs Toadas Cloud (`toada_packs`) & partage de variantes',
        pt: 'Pacotes Toadas em Nuvem (`toada_packs`) & compartilhamento',
      },
      goal: {
        fr: 'Regrouper audio guide, paroles annotées, mélodie et notes culturelles dans un paquet unique réutilisable.',
        pt: 'Reunir áudio guia, letra anotada, melodia e notas culturais em um único pacote reutilizável.',
      },
      context: {
        fr: 'Chaque pack Toada porte son `grammarVersion: 2`, son `referencePitchHz` et ses variantes régionales ou d’arrangement.',
        pt: 'Cada pacote Toada traz `grammarVersion: 2`, `referencePitchHz` e suas variantes regionais ou de arranjo.',
      },
      steps: {
        fr: [
          'Associez la prise vocale validée, les paroles originales, la phonétique naturelle et les entrées du lexique.',
          'Enregistrez le pack dans `/toada_packs` : il est immédiatement cloisonné au `groupId` de votre association.',
          'Partagez la variante voulue aux élèves avant la répétition sans envoyer de fichiers dispersés.',
        ],
        pt: [
          'Associe a gravação vocal validada, a letra original, a fonética natural e as entradas do léxico.',
          'Salve o pacote em `/toada_packs`, isolado automaticamente no `groupId` da sua associação.',
          'Disponibilize a variante certa aos alunos antes do ensaio sem arquivos soltos.',
        ],
      },
      tip: {
        fr: 'Nommez clairement chaque variante (ex. « Appel Lent », « Cortège ») pour éviter toute confusion le jour du concert.',
        pt: 'Nomeie bem cada variante (ex.: « Chamada Lenta », « Cortejo ») para evitar confusão no dia do show.',
      },
    }),
    buildGuideCard({
      id: 'ca-12-ponts-organizador-sequenciador',
      code: 'CA-12',
      level: 'studio',
      title: {
        fr: 'Ponts temps réel `Organizador` ↔ `Cantador` ↔ `Sequenciador`',
        pt: 'Pontes em tempo real `Organizador` ↔ `Cantador` ↔ `Sequenciador`',
      },
      goal: {
        fr: 'Relier le répertoire associatif, le travail vocal et le studio rythmique sans ressaisie ni dérive de tonalité.',
        pt: 'Conectar repertório associativo, estudo vocal e estúdio rítmico sem redigitação ou desvio de tom.',
      },
      context: {
        fr: 'Une modification de tempo, de structure ou de diapason circule proprement entre les trois applications par identifiant canonique.',
        pt: 'Mudanças de andamento, estrutura ou diapasão circulam corretamente entre os três aplicativos.',
      },
      steps: {
        fr: [
          'Depuis une fiche morceau d’Organizador, ouvrez la Toada directement dans Cantador via le saut SSO.',
          'Chargez la ligne vocale enregistrée dans Sequenciador pour l’équilibrer dans le mixeur 48 kHz.',
          'Synchronisez en retour les fiches de paroles et le lexique actif vers le Varal des élèves.',
        ],
        pt: [
          'A partir de uma música no Organizador, abra a Toada diretamente no Cantador via salto SSO.',
          'Carregue a linha vocal gravada no Sequenciador para equilibrar no mixador 48 kHz.',
          'Sincronize de volta as letras e o léxico ativo no Varal dos alunos.',
        ],
      },
      tip: {
        fr: 'Retrouvez la cartographie complète de ces passerelles sur la page `/ecosysteme`.',
        pt: 'Veja o mapa completo dessas pontes na página `/ecosysteme`.',
      },
    }),
  ]),
});
