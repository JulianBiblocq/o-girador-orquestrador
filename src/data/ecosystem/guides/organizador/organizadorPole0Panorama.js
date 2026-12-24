/**
 * Pôle 0 (Panorama) de la fiche applicative O Girador Organizador.
 * Inspiré des 4 piliers associatifs (`welcomeTourSteps.js` / `fullToursConfig.js`)
 * et structuré en 2 parcours : Membre & Musicien vs Mestre & Bureau.
 */

export const ORGANIZADOR_POLE_0_PANORAMA = Object.freeze({
  id: 'panorama',
  num: '00',
  title: Object.freeze({
    fr: 'Panorama de la Gestion Associative & Musicale',
    pt: 'Panorama da Gestão Associativa & Musical',
  }),
  subtitle: Object.freeze({
    fr: 'Un espace unifié pensé pour les collectifs de percussions et cultures brésiliennes : vie de troupe, répertoire Bula, lutherie chiffrée en pouces, trésorerie et vitrine publique sans double saisie.',
    pt: 'Um espaço único criado para coletivos de percussão e culturas brasileiras: vida do grupo, repertório Bula, luthieria em polegadas, tesouraria e vitrine pública sem redigitação.',
  }),
  pillars: Object.freeze([
    {
      id: 'troupe-agenda',
      icon: 'layers',
      title: Object.freeze({
        fr: 'Vie de troupe & Agenda',
        pt: 'Vida do grupo & Agenda',
      }),
      description: Object.freeze({
        fr: 'Convocations, sondages d’ateliers par pupitre, covoiturage solidaire, Le Zap et mégaphone délégué.',
        pt: 'Chamadas, enquetes de oficinas por naipe, carona solidária, O Zap e avisos delegados.',
      }),
    },
    {
      id: 'mestre-bula',
      icon: 'disc',
      title: Object.freeze({
        fr: 'Répertoire & Bula',
        pt: 'Repertório & Bula',
      }),
      description: Object.freeze({
        fr: 'Classeur du Varal, partitions percussions Bula, Défi Réflexe et ponts directs vers Sequenciador, Cantador et Dançador.',
        pt: 'Fichário do Varal, partituras Bula, Desafio Reflexo e pontes diretas para Sequenciador, Cantador e Dançador.',
      }),
    },
    {
      id: 'lutherie-costumes',
      icon: 'gauge',
      title: Object.freeze({
        fr: 'Lutherie & Parc',
        pt: 'Luthieria & Acervo',
      }),
      description: Object.freeze({
        fr: 'Fûts nommés en pouces synchronisés avec Afinador, carnets de chaulage, malles logistiques et costumerie.',
        pt: 'Tambores em polegadas sincronizados com Afinador, receitas de cal, malas logísticas e figurinos.',
      }),
    },
    {
      id: 'bureau-mostrador',
      icon: 'cloud',
      title: Object.freeze({
        fr: 'Bureau & Mostrador',
        pt: 'Diretoria & Mostrador',
      }),
      description: Object.freeze({
        fr: 'Diffusion concerts, devis et contrats, cotisations, gouvernance CA/AG et publication en 1 clic sur Mostrador.',
        pt: 'Difusão de shows, orçamentos e contratos, mensalidades, Conselho/AG e publicação no Mostrador.',
      }),
    },
  ]),
  tracks: Object.freeze([
    {
      id: 'practice',
      badge: Object.freeze({
        fr: 'Parcours Membre & Musicien · Quotidien de Troupe',
        pt: 'Percurso Integrante & Músico · Rotina do Grupo',
      }),
      title: Object.freeze({
        fr: 'Suivre les répétitions, réviser le répertoire et participer à la vie du collectif',
        pt: 'Acompanhar ensaios, revisar o repertório e participar da vida do coletivo',
      }),
      points: Object.freeze({
        fr: Object.freeze([
          'Confirmez vos présences, votez aux sondages d’ateliers et organisez le covoiturage passagers et instruments depuis l’Agenda.',
          'Ouvrez le Répertoire et le Varal pour lire la Bula, lancer vos paliers Sequenciador, répéter dans Cantador ou Dançador.',
          'Échangez sur Le Zap et les salons du Porte-Voix tout en suivant vos prêts d’instruments et de costumes.',
        ]),
        pt: Object.freeze([
          'Confirme presenças, vote nas enquetes de oficinas e combine caronas de pessoas e instrumentos pela Programação.',
          'Abra o Repertório e o Varal para ler a Bula, iniciar níveis no Sequenciador e praticar no Cantador ou Dançador.',
          'Converse no O Zap e nas salas do Porta-Voz acompanhando seus empréstimos de instrumentos e figurinos.',
        ]),
      }),
    },
    {
      id: 'studio',
      badge: Object.freeze({
        fr: 'Parcours Mestre & Bureau · Pilotage Intégral',
        pt: 'Percurso Mestre & Diretoria · Gestão Integrada',
      }),
      title: Object.freeze({
        fr: 'Ordonner la direction musicale, l’atelier et la diffusion pro sur 12 pôles',
        pt: 'Coordenar direção musical, oficina e difusão profissional em 12 polos',
      }),
      points: Object.freeze({
        fr: Object.freeze([
          'Pilotez l’aisance collective par pupitre, arbitrez les signaux du Mestre et publiez les partitions Bula gravées.',
          'Centralisez la fabrication en lutherie, l’état du parc en pouces et la synchronisation du diapason avec Afinador.',
          'Déléguez finement chaque sous-onglet aux badges du Bureau : trésorerie, contrats concerts, AG et vitrine Mostrador.',
        ]),
        pt: Object.freeze([
          'Acompanhe o conforto coletivo por naipe, ajuste os sinais do Mestre e publique partituras Bula.',
          'Centralize a fabricação em luthieria, o acervo em polegadas e a sincronização do diapasão com o Afinador.',
          'Delegue cada sub-aba às insígnias da Diretoria: tesouraria, contratos de shows, AG e vitrine Mostrador.',
        ]),
      }),
    },
  ]),
});
