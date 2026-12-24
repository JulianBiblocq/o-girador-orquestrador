/**
 * Pôle 1 de Mostrador : Identité, Apparence Cordel & Référencement SEO (3 fiches, Option A).
 * Aligné sur `vitrine`, `vitrine-general` et `vitrine-apparence`.
 */

import { buildGuideCard } from '../guideSchemaHelpers.js';

export const MOSTRADOR_POLE_1 = Object.freeze({
  id: 'pole-1',
  num: '01',
  title: Object.freeze({
    fr: 'Identité, Apparence Cordel & Référencement SEO',
    pt: 'Identidade, Aparência Cordel & Otimização SEO',
  }),
  subtitle: Object.freeze({
    fr: 'Pilotage centralisé du portail public Mostrador, métadonnées SEO locales et thème couleur officiel.',
    pt: 'Gestão centralizada do portal público Mostrador, metadados SEO locais e paleta de cores oficial.',
  }),
  cards: Object.freeze([
    buildGuideCard({
      id: 'mos-01-pole-mostrador-hub',
      code: 'MOS-01',
      level: 'practice',
      title: {
        fr: 'Administration centralisée du portail public Mostrador',
        pt: 'Administração centralizada do portal público Mostrador',
      },
      goal: {
        fr: 'Maintenir votre site public à jour depuis Organizador sans CMS externe ni maintenance technique.',
        pt: 'Manter seu site público atualizado direto do Organizador sem CMS externo nem manutenção técnica.',
      },
      context: {
        fr: 'Mostrador est un module natif synchronisé en temps réel avec les données publiques validées de votre association.',
        pt: 'O Mostrador é um módulo nativo sincronizado em tempo real com os dados públicos validados da associação.',
      },
      steps: {
        fr: [
          'Renseignez l’identité publique, la biographie et le référencement moteur de Mostrador.',
          'Mettez à jour l’espace organisateur (dossier artistique, fiche technique) et la galerie.',
          'Personnalisez les formules de recrutement, les réseaux sociaux et la palette graphique.',
        ],
        pt: [
          'Preencha a identidade pública, a biografia e a otimização de busca do Mostrador.',
          'Atualize o espaço do contratante (portfólio, mapa técnico) e a galeria de fotos.',
          'Personalize informações de novas turmas, redes sociais e paleta visual.',
        ],
      },
      tip: {
        fr: 'Déléguez l’accès au pôle Mostrador à votre responsable communication via la matrice de droits d’Organizador.',
        pt: 'Delegue o acesso ao polo Mostrador para a equipe de comunicação pela matriz de permissões do Organizador.',
      },
    }),
    buildGuideCard({
      id: 'mos-02-general-seo',
      code: 'MOS-02',
      level: 'studio',
      title: {
        fr: 'Général, référencement SEO & image d’aperçu OpenGraph',
        pt: 'Geral, otimização SEO & imagem de pré-visualização OpenGraph',
      },
      goal: {
        fr: 'Optimiser la visibilité locale de la troupe dans les moteurs de recherche et les messageries.',
        pt: 'Otimizar a visibilidade local do grupo em buscadores e aplicativos de mensagens.',
      },
      context: {
        fr: 'Le rendu serveur (`serveDynamicApp`) injecte dynamiquement titre, description et visuel OpenGraph propres à chaque troupe.',
        pt: 'A renderização em servidor (`serveDynamicApp`) injeta título, descrição e capa OpenGraph próprios de cada grupo.',
      },
      steps: {
        fr: [
          'Renseignez le nom public officiel de la troupe et sa phrase d’accroche.',
          'Soignez la description SEO et la ville d’ancrage pour le référencement local.',
          'Vérifiez l’image d’aperçu affichée lors du partage du lien sur les messageries.',
        ],
        pt: [
          'Informe o nome público oficial do grupo e sua frase de destaque.',
          'Ajuste a descrição de busca e a cidade-sede para o alcance local.',
          'Confira a imagem de capa exibida ao compartilhar o link nas redes e aplicativos.',
        ],
      },
      tip: {
        fr: 'Un nom clair suivi de la ville et du style musical aide les festivals et mairies à vous trouver rapidement.',
        pt: 'Nome claro seguido de cidade e estilo musical ajuda festivais e prefeituras a encontrarem seu grupo.',
      },
    }),
    buildGuideCard({
      id: 'mos-03-apparence-theme',
      code: 'MOS-03',
      level: 'practice',
      title: {
        fr: 'Apparence, contrastes & thème visuel identitaire',
        pt: 'Aparência, contrastes & tema visual oficial',
      },
      goal: {
        fr: 'Accorder instantanément les couleurs du portail public à l’identité graphique de votre collectif.',
        pt: 'Alinhar imediatamente as cores do portal público à identidade visual do seu coletivo.',
      },
      context: {
        fr: 'La palette personnalisée préserve la lisibilité des textes, boutons et cartes sur ordinateur comme sur mobile.',
        pt: 'A paleta personalizada preserva a leitura de textos, botões e cartões tanto no celular quanto no computador.',
      },
      steps: {
        fr: [
          'Sélectionnez la palette chromatique reflétant les couleurs officielles de votre troupe.',
          'Contrôlez la lisibilité des titres, boutons et cartes sur ordinateur comme sur mobile.',
          'Enregistrez le thème pour l’appliquer instantanément sur Mostrador.',
        ],
        pt: [
          'Escolha a paleta de cores que representa a identidade visual do seu grupo.',
          'Verifique o contraste e a leitura de títulos, botões e cartões no celular e no computador.',
          'Salve o tema para atualizar imediatamente o visual do Mostrador.',
        ],
      },
      tip: {
        fr: 'Les changements de thème sont visibles immédiatement sans aucune reconstruction technique.',
        pt: 'As mudanças de tema entram no ar na hora sem precisar republicar nenhum arquivo.',
      },
    }),
  ]),
});
