/**
 * Définitions des 12 pôles fonctionnels d'O Girador Organizador lus en lecture seule
 * depuis `../o-girador-organizador/src/config/pole-guides/*.js`.
 */

export const ORGANIZADOR_POLE_DEFINITIONS = Object.freeze([
  {
    id: 'pole-agenda',
    title: { fr: 'Agenda, Messagerie & Espace Membre', pt: 'Programação, Fórum & Espaço do Integrante' },
    sources: [
      { file: 'agendaGuide.js', exportName: 'agendaGuide', kind: 'double' },
      { file: 'forumGuide.js', exportName: 'forumGuide', kind: 'double' },
      { file: 'memberSpaceGuides.js', exportName: 'memberSpaceGuides', kind: 'map' },
    ],
  },
  {
    id: 'pole-pedagogie',
    title: { fr: 'Pédagogie, Répertoire & Varal', pt: 'Pedagogia, Repertório & Varal' },
    sources: [
      { file: 'pedagogyDoubleGuide.js', exportName: 'pedagogyGuide', kind: 'double' },
      { file: 'pedagogyTabsGuides.js', exportName: 'pedagogyTabsGuides', kind: 'map' },
    ],
  },
  {
    id: 'pole-mestre',
    title: { fr: 'Mestria & Direction Artistique', pt: 'Mestria & Direção Artística' },
    sources: [{ file: 'mestreGuides.js', exportName: 'mestreGuides', kind: 'map' }],
  },
  {
    id: 'pole-gouvernance',
    title: { fr: 'Gouvernance & Conseil d’Administration', pt: 'Governança & Conselho Diretor' },
    sources: [{ file: 'gouvernanceGuides.js', exportName: 'gouvernanceGuides', kind: 'map' }],
  },
  {
    id: 'pole-secretariat',
    title: { fr: 'Secrétariat & Annuaire', pt: 'Secretaria & Cadastro' },
    sources: [
      { file: 'secretariatDoubleGuide.js', exportName: 'secretariatGuide', kind: 'double' },
      { file: 'secretariatAndDiffusionGuides.js', exportName: 'secretariatAndDiffusionGuides', kind: 'map' },
    ],
  },
  {
    id: 'pole-diffusion',
    title: { fr: 'Diffusion & Prospection Concerts', pt: 'Difusão & Contratação de Shows' },
    sources: [{ file: 'diffusionGuides.js', exportName: 'diffusionGuides', kind: 'map' }],
  },
  {
    id: 'pole-tresorerie',
    title: { fr: 'Trésorerie & Cotisations', pt: 'Tesouraria & Mensalidades' },
    sources: [
      { file: 'treasuryDoubleGuide.js', exportName: 'treasuryGuide', kind: 'double' },
      { file: 'treasuryTabsGuides.js', exportName: 'treasuryTabsGuides', kind: 'map' },
    ],
  },
  {
    id: 'pole-logistique',
    title: { fr: 'Logistique, Inventaire & Convois', pt: 'Logística, Inventário & Comboios' },
    sources: [
      { file: 'logisticsDoubleGuide.js', exportName: 'logisticsGuide', kind: 'double' },
      { file: 'logisticsTabsGuides.js', exportName: 'logisticsTabsGuides', kind: 'map' },
    ],
  },
  {
    id: 'pole-lutherie',
    title: { fr: 'Lutherie & Fabrication Instrumentale', pt: 'Luthieria & Fabricação Instrumental' },
    sources: [
      { file: 'lutherieGuidesPart1.js', exportName: 'lutherieGuidesPart1', kind: 'map' },
      { file: 'lutherieGuidesPart2.js', exportName: 'lutherieGuidesPart2', kind: 'map' },
    ],
  },
  {
    id: 'pole-costumerie',
    title: { fr: 'Costumerie & Tenues de Scène', pt: 'Figurino & Trajes de Palco' },
    sources: [
      { file: 'costumerieGuidesPart1.js', exportName: 'costumerieGuidesPart1', kind: 'map' },
      { file: 'costumerieGuidesPart2.js', exportName: 'costumerieGuidesPart2', kind: 'map' },
    ],
  },
  {
    id: 'pole-studio',
    title: { fr: 'Studio Communication & Infolettre', pt: 'Estúdio Comunicação & Informativo' },
    sources: [
      { file: 'studioDoubleGuide.js', exportName: 'studioGuide', kind: 'double' },
      { file: 'studioTabsGuides.js', exportName: 'studioTabsGuides', kind: 'map' },
    ],
  },
  {
    id: 'pole-configuration',
    title: { fr: 'Configuration, Badges & Droits', pt: 'Configuração, Insígnias & Permissões' },
    sources: [
      { file: 'configGuidesPart1.js', exportName: 'configGuidesPart1', kind: 'map' },
      { file: 'configGuidesPart2.js', exportName: 'configGuidesPart2', kind: 'map' },
    ],
  },
]);
