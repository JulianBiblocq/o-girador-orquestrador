/**
 * Pôle 0 (Panorama) de la fiche applicative O Girador Afinador.
 * Présente les 4 piliers acoustiques et les 2 parcours (Répétition vs Mestre / Lutherie).
 */

export const AFINADOR_POLE_0_PANORAMA = Object.freeze({
  id: 'panorama',
  num: '00',
  title: Object.freeze({
    fr: 'Panorama de l’Accordeur Acoustique Multi-Univers',
    pt: 'Panorama do Afinador Acústico Multi-Universos',
  }),
  subtitle: Object.freeze({
    fr: 'Un accordeur conçu pour les transitoires rapides des percussions brésiliennes : lecture anti-bruit StrikeGate, couronne de tirants en étoile, diapason sur cloche et partage Cloud vers toute la troupe.',
    pt: 'Um afinador criado para transientes rápidos das percussões brasileiras: leitura anti-ruído StrikeGate, coroa de tirantes em estrela, diapasão pela campana e compartilhamento em Nuvem.',
  }),
  pillars: Object.freeze([
    {
      id: 'fleet-series',
      icon: 'layers',
      title: Object.freeze({
        fr: 'Parc de Troupe & Séries',
        pt: 'Acervo do Grupo & Séries',
      }),
      description: Object.freeze({
        fr: 'Synchronise automatiquement vos fûts nommés, diamètres en pouces et séries parallèles depuis Organizador.',
        pt: 'Sincroniza automaticamente seus tambores nomeados, diâmetros em polegadas e séries paralelas do Organizador.',
      }),
    },
    {
      id: 'strikegate-crown',
      icon: 'disc',
      title: Object.freeze({
        fr: 'StrikeGate & Étoile tirants',
        pt: 'StrikeGate & Estrela tirantes',
      }),
      description: Object.freeze({
        fr: 'Capte la fondamentale utile de la frappe en salle bruyante et guide l’équilibrage tirant par tirant.',
        pt: 'Capta a fundamental útil do golpe em sala movimentada e orienta a igualação tirante por tirante.',
      }),
    },
    {
      id: 'bell-diapason',
      icon: 'gauge',
      title: Object.freeze({
        fr: 'Diapason de Cloche & Cloud',
        pt: 'Diapasão de Campana & Nuvem',
      }),
      description: Object.freeze({
        fr: 'Calcule le La de référence depuis le Gonguê/Agogô (427–453 Hz auto, 415–466 Hz manuel) pour Sequenciador et Cantador.',
        pt: 'Calcula o Lá de referência a partir do Gonguê/Agogô (427–453 Hz auto, 415–466 Hz manual) para Sequenciador e Cantador.',
      }),
    },
    {
      id: 'atelier-lutherie',
      icon: 'waves',
      title: Object.freeze({
        fr: 'Banc d’Atelier & Lutherie',
        pt: 'Bancada de Oficina & Luthieria',
      }),
      description: Object.freeze({
        fr: '16 guides complets d’accordage et de lutherie : chaulage de peau, croisement de cordes, limage de cloche et abafadores.',
        pt: '16 guias completos de afinação e luthieria: cal em pele natural, cruzamento de cordas, lima na campânula e abafadores.',
      }),
    },
  ]),
  tracks: Object.freeze([
    {
      id: 'practice',
      badge: Object.freeze({
        fr: 'Parcours Répétition · Musicien & Solo',
        pt: 'Percurso Ensaio · Músico & Solo',
      }),
      title: Object.freeze({
        fr: 'Accorder son fût en 2 minutes avant la répétition ou la rue',
        pt: 'Afinar seu tambor em 2 minutos antes do ensaio ou da rua',
      }),
      points: Object.freeze({
        fr: Object.freeze([
          'Sélectionnez votre instrument dans le parc de la troupe ou en Mode Catalogue solo sans toucher au diapason officiel.',
          'Frappez calmement devant le micro : StrikeGate filtre les bruits de fond et affiche la note stable ainsi que l’écart en cents.',
          'Suivez la couronne en étoile pour égaliser les bords de la peau puis contrôler l’écart Frappe / Résonance.',
        ]),
        pt: Object.freeze([
          'Selecione seu instrumento no acervo do grupo ou no Modo Catálogo solo sem alterar o diapasão oficial.',
          'Toque com calma diante do microfone: o StrikeGate filtra o ruído ambiente e mostra a nota estável e o desvio em cents.',
          'Siga a coroa em estrela para igualar as bordas da pele e validar a distância entre Batedeira e Resposta.',
        ]),
      }),
    },
    {
      id: 'studio',
      badge: Object.freeze({
        fr: 'Parcours Mestre & Atelier · Lutherie & Diapason',
        pt: 'Percurso Mestre & Oficina · Luthieria & Diapasão',
      }),
      title: Object.freeze({
        fr: 'Sceller l’empreinte sonore du batuque et diffuser le diapason officiel',
        pt: 'Selar a identidade sonora do batuque e publicar o diapasão oficial',
      }),
      points: Object.freeze({
        fr: Object.freeze([
          'Mesurez la campane de référence (Gonguê ou Agogô) pour calculer le La de la troupe et publier `referencePitchHz` dans le Cloud.',
          'Enregistrez les cibles `roleTargetsHz` par famille et série physique : Sequenciador (48 kHz) et Cantador s’alignent automatiquement.',
          'Consultez les 16 fiches de lutherie et d’accordage pas-à-pas pour préparer peaux naturelles, baguettes et abafadores.',
        ]),
        pt: Object.freeze([
          'Meça a campana de referência (Gonguê ou Agogô) para calcular o Lá do grupo e publicar `referencePitchHz` na Nuvem.',
          'Salve os alvos `roleTargetsHz` por família e série física: Sequenciador (48 kHz) e Cantador alinham-se automaticamente.',
          'Consulte as 16 fichas de luthieria e afinação passo a passo para preparar peles naturais, baquetas e abafadores.',
        ]),
      }),
    },
  ]),
});
