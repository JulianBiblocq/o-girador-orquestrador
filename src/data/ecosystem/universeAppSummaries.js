/**
 * Résumés d'atelier bilingues (FR | PT-BR) des 6 outils O Girador adaptés aux 5 univers.
 * Le lexique spécifique à chaque univers est isolé dans `universeVocabulary.js`.
 */

import {
  SUPPORTED_UNIVERSE_KEYS,
  UNIVERSE_VOCABULARY,
  normalizeSummaryLang,
  normalizeUniverseKey,
} from './universeVocabulary.js';

export { SUPPORTED_UNIVERSE_KEYS, UNIVERSE_VOCABULARY, normalizeUniverseKey };

/** Retourne le résumé épuré d'un des 6 outils adapté à l'univers actif et à la langue. */
export function getUniverseAppSummary(slug, universe = 'maracatu', language = 'fr') {
  const uniKey = normalizeUniverseKey(universe);
  const lang = normalizeSummaryLang(language);
  const v = UNIVERSE_VOCABULARY[uniKey][lang];
  const isPt = lang === 'pt';

  const catalog = {
    organizador: {
      slug: 'organizador',
      name: 'Organizador',
      logoPath: '/logos/organizador.png',
      subtitle: isPt ? 'Vida do grupo, ensaios e acervo' : 'Vie du groupe, répétitions et parc',
      sentences: isPt
        ? [
            `Centralize os membros por naipe, a agenda de ensaios e a organização dos ${v.rhythms} no dia a dia.`,
            'Acompanhe o acervo de instrumentos, as presenças, as mensalidades e os materiais do repertório em um só lugar.',
          ]
        : [
            `Rassemblez vos membres par pupitre, l'agenda des répétitions et vos ${v.rhythms} au même endroit.`,
            'Suivez les instruments prêtés, les présences, les cotisations et le répertoire partagé sans feuilles volantes.',
          ],
      highlights: isPt
        ? ['Agenda, presenças e avisos do grupo', 'Repertório compartilhado e fichas de oficina', 'Acervo de instrumentos e tesouraria simples']
        : ['Agenda, présences et annonces du groupe', 'Répertoire partagé et fiches de répétition', 'Suivi des instruments et trésorerie simple'],
      launchLabel: isPt ? 'Testar a demo' : 'Essayer la démo',
      launchConnectedLabel: isPt ? 'Abrir Organizador' : 'Ouvrir Organizador',
    },
    mostrador: {
      slug: 'mostrador',
      name: 'Mostrador',
      logoPath: '/logos/mostrador.png',
      subtitle: isPt ? 'Site público do grupo' : 'Site public du groupe',
      sentences: isPt
        ? [
            `Apresente seu grupo, seus próximos encontros e seus ${v.rhythms} em uma página clara, atualizada direto pela agenda.`,
            'Receba convites de apresentações, contatos de novos integrantes e compartilhe seu material de palco sem redigitar nada.',
          ]
        : [
            `Présentez votre groupe, vos prochaines dates et vos ${v.rhythms} sur une page claire, mise à jour depuis votre agenda.`,
            'Recevez les demandes de concerts, les nouveaux membres et partagez vos fiches techniques sans double saisie.',
          ],
      highlights: isPt
        ? ['Datas públicas atualizadas pela agenda', 'Contato direto para convites e novos membros', 'Apresentação clara para o público e festivais']
        : ['Dates publiques alignées sur l’agenda', 'Contact direct pour concerts et inscriptions', 'Page claire pour le public et les programmateurs'],
      launchLabel: isPt ? 'Ver um exemplo de site' : 'Voir un exemple de site',
    },
    afinador: {
      slug: 'afinador',
      name: 'Afinador',
      logoPath: '/logos/afinador.png',
      subtitle: isPt ? 'Afinação e diapasão do grupo' : 'Accordage et diapason du groupe',
      sentences: isPt
        ? [
            `Meça e equilibre ${v.tuningFocus} direto no ensaio, mesmo em sala movimentada ou sem internet.`,
            'Guarde o diapasão de referência do grupo para que vozes e percussões toquem sempre na mesma altura.',
          ]
        : [
            `Mesurez et équilibrez ${v.tuningFocus} directement en répétition, même dans une salle bruyante ou hors ligne.`,
            'Conservez le diapason de référence du groupe pour que les voix et les tambours restent toujours justes ensemble.',
          ],
      highlights: isPt
        ? [v.tuningShort, 'Equilíbrio guiado tirante por tirante', 'Diapasão compartilhado com todo o grupo']
        : [v.tuningShort, 'Tour guidé tirant par tirant ou corde par corde', 'Diapason partagé avec tout le groupe'],
      launchLabel: isPt ? 'Abrir Afinador' : 'Ouvrir Afinador',
    },
    sequenciador: {
      slug: 'sequenciador',
      name: 'Sequenciador',
      logoPath: '/logos/sequenciador.png',
      subtitle: isPt ? 'Ritmos, escuta e estudo' : 'Rythmes, écoute et travail',
      sentences: isPt
        ? [
            `Monte e escute seus ${v.rhythms} parte por parte, com andamento ajustável e visualização em roda.`,
            'Prepare trechos de estudo para os ensaios em casa e compartilhe cada nova versão com o grupo.',
          ]
        : [
            `Écrivez et écoutez vos ${v.rhythms} pupitre par pupitre, avec tempo réglable et lecture en cercle.`,
            'Préparez des boucles de travail pour répéter chez soi et partagez chaque morceau avec tout le groupe.',
          ],
      highlights: isPt
        ? [`Construção clara dos ${v.rhythms}`, 'Andamento ajustável e leitura em roda', 'Partilha simples para estudar em casa']
        : [`Écriture claire des ${v.rhythms}`, 'Tempo réglable et lecture en cercle', 'Partage simple pour travailler chez soi'],
      launchLabel: isPt ? 'Abrir Sequenciador' : 'Ouvrir Sequenciador',
    },
    cantador: {
      slug: 'cantador',
      name: 'Cantador',
      logoPath: '/logos/cantador.png',
      subtitle: isPt ? 'Cantos, letras e pronúncia' : 'Chants, paroles et diction',
      sentences: isPt
        ? [
            `Estude os ${v.chants} separando com clareza ${v.singerPair}, no diapasão real da percussão.`,
            'Acompanhe as letras marcadas no tempo, grave guias de voz e trabalhe a pronúncia do português cantado.',
          ]
        : [
            `Travaillez les ${v.chants} en séparant clairement ${v.singerPair}, calés sur le diapason réel du groupe.`,
            'Suivez les paroles au tempo, enregistrez des guides vocaux et soignez la prononciation du portugais chanté.',
          ],
      highlights: isPt
        ? [`Guias claros para ${v.singerPair}`, 'Letras sincronizadas com a pulsação', 'Apoio de pronúncia e alcance vocal']
        : [`Guides séparés pour ${v.singerPair}`, 'Paroles calées sur la pulsation', 'Repères de diction et de tessiture'],
      launchLabel: isPt ? 'Abrir Cantador' : 'Ouvrir Cantador',
    },
    dancador: {
      slug: 'dancador',
      name: 'Dançador',
      logoPath: '/logos/dancador.png',
      subtitle: isPt ? 'Passos e coreografias' : 'Pas et chorégraphies',
      sentences: isPt
        ? [
            `Organize ${v.danceFocus} diretamente sobre o áudio e o andamento do grupo.`,
            'Reveja cada passagem em câmera lenta ou modo espelho para transmitir os movimentos com calma nos ensaios.',
          ]
        : [
            `Placez ${v.danceFocus} directement sur la musique et le tempo de vos morceaux.`,
            'Revoyez chaque passage au ralenti ou en mode miroir pour transmettre les gestes tranquillement en répétition.',
          ],
      highlights: isPt
        ? [`Marcação de ${v.danceFocus}`, 'Câmera lenta e modo espelho para aprender', 'Posicionamento simples de cada integrante']
        : [`Repères pour ${v.danceFocus}`, 'Ralenti et mode miroir pour apprendre', 'Placement simple de chaque personne'],
      launchLabel: isPt ? 'Abrir Dançador' : 'Ouvrir Dançador',
    },
  };

  const entry = catalog[slug];
  if (!entry) return null;
  return { ...entry, manualPath: `/applications/${entry.slug}` };
}

/** Retourne le court résumé affiché quand le moyeu central O Girador est actif. */
export function getCentralHubSummary(language = 'fr') {
  const isPt = normalizeSummaryLang(language) === 'pt';
  return {
    slug: 'orquestrador',
    name: 'O Girador',
    logoPath: '/logos/orquestrador.png',
    subtitle: isPt ? 'Acesso do grupo & Caderno de oficina' : 'Accès du groupe & Carnet d’atelier',
    sentences: isPt
      ? [
          'Reúne as seis ferramentas do grupo com uma única conta, sem precisar criar um perfil em cada lugar.',
          'Dá acesso ao Caderno de oficina sobre afinação, luthieria e canto, além do catálogo aberto compartilhado entre grupos.',
        ]
      : [
          'Rassemble les six outils du groupe avec un seul compte, sans recréer de profil à chaque étape.',
          'Ouvre aussi le Carnet d’atelier (accordage, lutherie, chant) et le catalogue partagé entre groupes.',
        ],
    highlights: isPt
      ? ['Uma só conta para os seis espaços', 'Caderno de oficina bilíngue FR | PT-BR', 'Catálogo aberto de ritmos e fichas']
      : ['Un seul compte pour les six outils', 'Carnet d’atelier bilingue FR | PT-BR', 'Catalogue partagé de rythmes et fiches'],
    guidesPath: isPt ? '/guides/pt' : '/guides',
  };
}

/** Retourne les 6 résumés d'outils pour un univers et une langue donnés. */
export function getUniverseAppSummaries(universe = 'maracatu', language = 'fr') {
  const slugs = ['organizador', 'mostrador', 'afinador', 'sequenciador', 'cantador', 'dancador'];
  return Object.fromEntries(slugs.map((slug) => [slug, getUniverseAppSummary(slug, universe, language)]));
}
