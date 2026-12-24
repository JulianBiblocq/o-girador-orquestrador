/**
 * Références techniques Niveau 2 pour `/applications/orquestrador` :
 * SSO inter-sous-domaines, cycle des Points d'Axé & protection des créations,
 * gouvernance multi-univers et SSOT Firebase.
 */

const ORQUESTRADOR_DEEP_ARTICLES = Object.freeze([
  {
    id: 'orquestrador-sso-inter-sous-domaines',
    title: {
      fr: 'Fonctionnement du SSO inter-sous-domaines (`getCrossAppAuthToken`)',
      pt: 'Funcionamento do SSO entre subdomínios (`getCrossAppAuthToken`)',
    },
    summary: {
      fr: 'Échange sécurisé de session entre `o-girador.com` et les 6 sous-domaines satellites sans cookie tiers fragile.',
      pt: 'Troca segura de sessão entre `o-girador.com` e os 6 subdomínios satélites sem cookies frágeis.',
    },
    steps: [
      { id: 'sso-1', title: { fr: 'La Cloud Function isolée (`codebase: "orquestrador"`) vérifie le compte connecté et signe un jeton personnalisé de courte durée.', pt: 'A Cloud Function isolada (`codebase: "orquestrador"`) valida a conta e assina um token temporário.' } },
      { id: 'sso-2', title: { fr: 'L’application satellite consomme le jeton au chargement et ouvre aussitôt la session sur le même `uid` et `groupId`.', pt: 'O aplicativo satélite consome o token ao abrir e ativa a sessão com o mesmo `uid` e `groupId`.' } },
      { id: 'sso-3', title: { fr: 'Les sous-domaines officiels sont réservés dans la liste globale (`orquestrador`, `organizador`, `sequenciador`, `cantador`, `dancador`, `mostrador`, `afinador`).', pt: 'Os subdomínios oficiais são protegidos na lista reservada (`orquestrador`, `organizador`, `sequenciador`, `cantador`, `dancador`, `mostrador`, `afinador`).' } },
    ],
  },
  {
    id: 'orquestrador-points-axe-protection',
    title: {
      fr: 'Cycle des Points d’Axé, modération et protection des créations',
      pt: 'Ciclo dos Pontos de Axé, moderação e proteção das criações',
    },
    summary: {
      fr: 'Comment le partage reste équitable tout en garantissant l’attribution d’auteur et la confidentialité des groupes.',
      pt: 'Como a troca permanece justa garantindo autoria e privacidade para cada coletivo.',
    },
    steps: [
      { id: 'axe-1', title: { fr: 'Les documents privés et brouillons restent invisibles à la modération et au Catalogue public tant que `isPublic !== true`.', pt: 'Documentos privados e rascunhos ficam fora da moderação e do Catálogo enquanto `isPublic !== true`.' } },
      { id: 'axe-2', title: { fr: 'Première publication validée : Varal `+10`, Lutherie `+25`, Séquence `+25`, Combo `+40`, Bundle `+60`.', pt: 'Primeira publicação aprovada: Varal `+10`, Luthieria `+25`, Sequência `+25`, Combo `+40`, Bundle `+60`.' } },
      { id: 'axe-3', title: { fr: 'Chaque import ultérieur par un autre collectif reverse automatiquement un dividende à l’auteur (`+2` à `+15`).', pt: 'Cada importação por outro coletivo paga automaticamente dividendo ao autor (`+2` a `+15`).' } },
    ],
  },
  {
    id: 'orquestrador-gouvernance-multi-univers',
    title: {
      fr: 'Gouvernance multi-univers & Autorité unique Firebase (SSOT)',
      pt: 'Governança multi-universos & Autoridade única Firebase (SSOT)',
    },
    summary: {
      fr: 'Maracatu, Batucada, Samba-Reggae, Samba et Capoeira isolés proprement sous un seul contrat de règles sécurité.',
      pt: 'Maracatu, Batucada, Samba-Reggae, Samba e Capoeira isolados sob um único contrato de segurança.',
    },
    steps: [
      { id: 'gov-1', title: { fr: 'Aucun identifiant de troupe pilote ni logo codé en dur : chaque association porte son propre univers et sa charte.', pt: 'Sem nomes fixos de grupos piloto: cada associação carrega seu próprio universo e identidade.' } },
      { id: 'gov-2', title: { fr: 'En contexte Maracatu, le vocabulaire respecte exclusivement *Batuque* / *Baque* (terminologie dynamique par univers).', pt: 'No universo Maracatu, usa-se exclusivamente *Batuque* / *Baque* (terminologia dinâmica por universo).' } },
      { id: 'gov-3', title: { fr: '`firestore.rules` et `storage.rules` sont modifiés, testés et déployés uniquement depuis `o-girador-orquestrador`.', pt: '`firestore.rules` e `storage.rules` são mantidos e publicados apenas a partir do `o-girador-orquestrador`.' } },
    ],
  },
]);

export const ORQUESTRADOR_DEEP_REFERENCE_GROUPS = Object.freeze([
  Object.freeze({
    id: 'orquestrador-architecture-gouvernance',
    title: Object.freeze({
      fr: 'SSO inter-sous-domaines, Points d’Axé & gouvernance multi-univers',
      pt: 'SSO entre subdomínios, Pontos de Axé & governança multi-universos',
    }),
    articles: ORQUESTRADOR_DEEP_ARTICLES,
  }),
]);
