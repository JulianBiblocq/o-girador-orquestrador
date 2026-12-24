/**
 * Pôle 1 d'Orquestrador : Tour de Contrôle, Compte Unique & Saut SSO 1-Clic — 3 fiches (Option A).
 */

import { buildGuideCard } from '../guideSchemaHelpers.js';

export const ORQUESTRADOR_POLE_1 = Object.freeze({
  id: 'pole-1',
  num: '01',
  title: Object.freeze({
    fr: 'Tour de Contrôle, Compte Unique & Saut SSO 1-Clic',
    pt: 'Torre de Controle, Conta Única & Salto SSO 1-Clique',
  }),
  subtitle: Object.freeze({
    fr: 'Une seule authentification pour circuler entre les 7 applications O Girador sans ressaisir ses identifiants.',
    pt: 'Uma única autenticação para navegar entre os 7 aplicativos O Girador sem redigitar senhas.',
  }),
  cards: Object.freeze([
    buildGuideCard({
      id: 'or-01-compte-unique',
      code: 'OR-01',
      level: 'practice',
      title: {
        fr: 'Connexion unique et reconnaissance automatique du groupe',
        pt: 'Login único e reconhecimento automático do grupo',
      },
      goal: {
        fr: 'Accéder en une seule connexion à son espace personnel, à son association et à tous ses outils autorisés.',
        pt: 'Acessar com um único login seu espaço pessoal, sua associação e todas as ferramentas liberadas.',
      },
      context: {
        fr: 'Toutes les applications partagent l’instance centrale sécurisée (`o-girador-7828c`) gouvernée par Orquestrador.',
        pt: 'Todos os aplicativos compartilham a instância central segura (`o-girador-7828c`) regida pelo Orquestrador.',
      },
      steps: {
        fr: [
          'Cliquez sur « Connexion » dans l’en-tête d’Orquestrador et authentifiez-vous via votre compte Google.',
          'Votre avatar et votre badge de Points d’Axé apparaissent aussitôt dans la barre de navigation.',
          'Ouvrez « Mon Espace » pour vérifier votre association, votre rôle et vos applications actives.',
        ],
        pt: [
          'Clique em « Entrar » no topo do Orquestrador e autentique-se com sua conta Google.',
          'Seu avatar e selo de Pontos de Axé aparecem imediatamente na barra superior.',
          'Abra « Meu Espaço » para conferir sua associação, papel e aplicativos ativos.',
        ],
      },
      tip: {
        fr: 'Les droits `visiteur`, `eleve`/`membre`, `mestre`, `admin` et `super-admin` sont vérifiés côté serveur.',
        pt: 'Os papéis `visiteur`, `eleve`/`membre`, `mestre`, `admin` e `super-admin` são validados no servidor.',
      },
    }),
    buildGuideCard({
      id: 'or-02-saut-sso-satellites',
      code: 'OR-02',
      level: 'practice',
      title: {
        fr: 'Saut SSO 1-clic vers les 6 applications satellites',
        pt: 'Salto SSO 1-clique para os 6 aplicativos satélites',
      },
      goal: {
        fr: 'Basculer instantanément vers Organizador, Mostrador, Afinador, Cantador, Sequenciador ou Dançador.',
        pt: 'Alternar instantaneamente para Organizador, Mostrador, Afinador, Cantador, Sequenciador ou Dançador.',
      },
      context: {
        fr: 'La Cloud Function dédiée `getCrossAppAuthToken` délivre un jeton temporaire signé pour transférer votre session entre sous-domaines.',
        pt: 'A Cloud Function `getCrossAppAuthToken` emite um token temporário assinado para transferir a sessão entre subdomínios.',
      },
      steps: {
        fr: [
          'Depuis l’en-tête, le Hero ou votre Espace Client, cliquez sur la tuile de l’application cible.',
          'Orquestrador génère le jeton SSO sécurisé et ouvre le sous-domaine correspondant déjà connecté.',
          'En local, les liens respectent strictement la cartographie des ports dédiés (`5170` à `5178`).',
        ],
        pt: [
          'Pelo topo, Hero ou Área do Cliente, clique no atalho da aplicação desejada.',
          'O Orquestrador gera o token SSO seguro e abre o subdomínio correspondente já autenticado.',
          'Em desenvolvimento local, os links seguem exatamente os portos dedicados (`5170` a `5178`).',
        ],
      },
      tip: {
        fr: 'Le lancement via `launchCrossApp` évite les blocages de pop-up sur les navigateurs mobiles.',
        pt: 'O lançamento via `launchCrossApp` evita bloqueios de pop-up em navegadores móveis.',
      },
    }),
    buildGuideCard({
      id: 'or-03-langue-theme-navigation',
      code: 'OR-03',
      level: 'practice',
      title: {
        fr: 'Navigation bilingue FR | PT-BR & redirections propres',
        pt: 'Navegação bilíngue FR | PT-BR & redirecionamentos limpos',
      },
      goal: {
        fr: 'Consulter toute la vitrine, les fiches applicatives et le Carnet dans sa langue avec des URLs canoniques stables.',
        pt: 'Consultar toda a vitrine, fichas de aplicativos e Caderno no seu idioma com URLs canônicas estáveis.',
      },
      context: {
        fr: 'Le sélecteur de langue synchronise immédiatement l’interface et permute les URLs jumelles `/guides` ↔ `/guides/pt`.',
        pt: 'O seletor de idioma sincroniza a interface e alterna automaticamente as URLs gêmeas `/guides` ↔ `/guides/pt`.',
      },
      steps: {
        fr: [
          'Basculez entre `FR` et `PT` en haut à droite pour traduire menus, fiches et schémas SVG.',
          'Sur un article du Carnet, la route s’adapte automatiquement vers son slug traduit vérifié.',
          'Les anciennes adresses (`/tutos`, `#tutos`, `/applications/interconnexions`) redirigent proprement sans page morte.',
        ],
        pt: [
          'Alterne entre `FR` e `PT` no canto superior direito para traduzir menus, fichas e diagramas SVG.',
          'Em um artigo do Caderno, a rota muda automaticamente para o slug traduzido verificado.',
          'Endereços antigos (`/tutos`, `#tutos`, `/applications/interconnexions`) redirecionam corretamente.',
        ],
      },
      tip: {
        fr: 'Si un futur article communautaire n’existe qu’en une langue, il affiche sa langue d’origine avec un badge dédié.',
        pt: 'Se um futuro artigo comunitário existir em só um idioma, exibe seu idioma original com selo dedicado.',
      },
    }),
  ]),
});
