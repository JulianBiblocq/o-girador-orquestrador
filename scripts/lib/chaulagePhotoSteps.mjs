/**
 * Séquence illustrée complète (11 étapes, 24 photographies WebP) du protocole
 * artisanal de chaulage, neutralisation acide (desencalagem) et montage humide
 * d'une peau naturelle d'Alfaia sur anneau en bois (anel de madeira) et
 * cerclage en bois (aro de madeira).
 */

const PHOTO_BASE = '/guides/chaulage-peau-alfaia/photos';

function photo(filename, altFr, altPt) {
  return {
    url: `${PHOTO_BASE}/${filename}`,
    alt: { fr: altFr, pt: altPt },
  };
}

export const CHAULAGE_SAFETY_WARNING = {
  fr: 'Sécurité chaux : portez impérativement des gants chimiques épais et des lunettes de protection. Utilisez uniquement de la chaux aérienne éteinte (hydratée) et jamais de chaux vive. Versez toujours l’eau avant la poudre et conservez le bac hors de portée des enfants et animaux.',
  pt: 'Segurança com a cal: use obrigatoriamente luvas químicas grossas e óculos de proteção. Utilize somente cal hidratada (nunca cal virgem). Coloque sempre a água antes do pó e mantenha a bacia fora do alcance de crianças e animais.',
};

export const CHAULAGE_ILLUSTRATED_STEPS = [
  {
    id: 'chaulage-01-prehydratation',
    title: {
      fr: 'Pré-hydrater la peau sèche à plat (2 à 3 arrosages espacés de 10 min)',
      pt: 'Pré-hidratar a pele seca aberta (2 a 3 molhadas com intervalo de 10 min)',
    },
    body: {
      fr: 'Avant toute immersion dans la chaux, assouplissez la peau sèche à plat par 2 à 3 arrosages doux à l’eau claire espacés de 10 minutes. Cette réhydratation progressive évite de craquer les fibres sèches en dépliant la peau.',
      pt: 'Antes de mergulhar na cal, amacie a pele seca aberta no chão com 2 a 3 molhadas leves de água limpa espaçadas de 10 minutos. Essa reidratação gradual evita trincar as fibras secas ao desdobrar o couro.',
    },
    tip: {
      fr: 'Ne forcez jamais un pli sec : laissez l’eau détendre naturellement la peau entre chaque arrosage.',
      pt: 'Nunca force uma dobra seca: deixe a água relaxar naturalmente a pele entre cada molhada.',
    },
    photos: [
      photo(
        'etape-01-photo-1.webp',
        'Pré-hydratation d’une peau naturelle sèche arrosée à l’eau claire avant le bain de chaux',
        'Pré-hidratação de uma pele natural seca regada com água limpa antes do banho de cal'
      ),
    ],
  },
  {
    id: 'chaulage-02-bain-chaux',
    title: {
      fr: 'Préparer le bain de chaux aérienne éteinte (50 g/L d’eau)',
      pt: 'Preparar o banho de cal hidratada (50 g/L de água)',
    },
    body: {
      fr: 'Pesez de la chaux aérienne éteinte (hydratée — jamais de chaux vive) à raison de 50 g par litre d’eau, soit 300 à 400 g pour 6 à 8 L d’eau dans un bac plastique. Versez toujours l’eau en premier puis incorporez la poudre en remuant.',
      pt: 'Pese cal hidratada (nunca cal virgem) na proporção de 50 g por litro de água — ou seja, 300 a 400 g para 6 a 8 L de água em bacia plástica. Coloque sempre a água primeiro e depois incorpore o pó mexendo bem.',
    },
    photos: [
      photo(
        'etape-02-photo-1.webp',
        'Pesée précise de 400 g de chaux aérienne éteinte sur balance à côté du bac d’eau et du fût d’Alfaia',
        'Pesagem exata de 400 g de cal hidratada na balança ao lado da bacia de água e do casco de Alfaia'
      ),
      photo(
        'etape-02-photo-2.webp',
        'Dissolution de la chaux éteinte dosée à 50 g/L dans l’eau claire du bac plastique',
        'Dissolução da cal hidratada na dose de 50 g/L dentro da água limpa na bacia plástica'
      ),
    ],
  },
  {
    id: 'chaulage-03-immersion-4-jours',
    title: {
      fr: 'Immerger la peau 4 jours dans le lait de chaux en brassant régulièrement',
      pt: 'Deixar a pele imersa por 4 dias no leite de cal mexendo regularmente',
    },
    body: {
      fr: 'Plongez complètement la peau pré-hydratée dans le bain de chaux pendant 4 jours. Utilisez des gants épais et un bâton lisse pour brasser et retourner la peau chaque jour afin que la chaux agisse uniformément sur toute la surface.',
      pt: 'Mergulhe por completo a pele pré-hidratada no banho de cal por 4 dias. Use luvas grossas e um bastão liso para mexer e virar a pele diariamente, garantindo ação uniforme da cal em toda a superfície.',
    },
    photos: [
      photo(
        'etape-03-photo-1.webp',
        'Immersion complète de la peau dans le bain de chaux avec gants chimiques et tige de brassage',
        'Imersão completa da pele no banho de cal com luvas químicas e haste para mexer'
      ),
    ],
  },
  {
    id: 'chaulage-04-controle-maturite',
    title: {
      fr: 'Contrôler le blanchiment et le décollement des poils avant tout ramollissement excessif',
      pt: 'Conferir o branqueamento e a soltura dos pelos antes de amolecer demais',
    },
    body: {
      fr: 'Inspectez la peau avec des gants : elle doit devenir blanche, souple et les poils doivent glisser sans effort sous les doigts. Sortez impérativement la peau avant tout aspect gélatineux qui fragiliserait irréversiblement le collagène.',
      pt: 'Inspecione a pele usando luvas: ela deve ficar clara, maleável e os pelos precisam soltar sem esforço. Retire sempre a pele antes de qualquer aspecto gelatinoso, que enfraqueceria o colágeno sem volta.',
    },
    photos: [
      photo(
        'etape-04-photo-1.webp',
        'Contrôle manuel avec gants de la peau blanchie et assouplie à la sortie du bain de chaux',
        'Verificação manual com luvas da pele clareada e macia ao sair do banho de cal'
      ),
    ],
  },
  {
    id: 'chaulage-05-epilage-echarnage-pvc',
    title: {
      fr: 'Épiler et écharner sur tube PVC lisse à la règle inox émoussée',
      pt: 'Depilar e raspar sobre tubo PVC liso com régua de inox sem fio',
    },
    body: {
      fr: 'Étendez la peau sur un tube PVC lisse de gros diamètre posé sur tréteaux (jamais d’arête de bois tranchante). Retirez les poils puis écharnez le côté chair à la règle inox émoussée par passes régulières pour retirer graisses, nerfs et bulbes sans jamais entamer la fleur du cuir.',
      pt: 'Estenda a pele sobre um tubo de PVC liso de bom diâmetro apoiado em cavaletes (evite quinas de madeira afiadas). Remova os pelos e raspe o lado da carne com régua de inox sem fio em passadas uniformes, retirando gordura, nervos e bulbos sem ferir a flor do couro.',
    },
    photos: [
      photo(
        'etape-05-photo-1.webp',
        'Installation de la peau sortie du bain sur un tube PVC lisse maintenu entre deux tréteaux',
        'Posicionamento da pele saída do banho sobre tubo de PVC liso apoiado em cavaletes'
      ),
      photo(
        'etape-05-photo-2.webp',
        'Épilage et écharnage côté chair à la règle inox pour débarrasser le derme des graisses et résidus',
        'Depilação e raspagem do lado da carne com régua de inox removendo gorduras e resíduos da derme'
      ),
      photo(
        'etape-05-photo-3.webp',
        'Peau naturelle propre, régulière et entièrement dégraissée sur le tube PVC après écharnage',
        'Pele natural limpa, uniforme e totalmente desengordurada sobre o tubo de PVC após a raspagem'
      ),
    ],
  },
  {
    id: 'chaulage-06-foulage-rincage',
    title: {
      fr: 'Fouler et rincer à l’eau claire (3 bains successifs + passage au jet)',
      pt: 'Lavar e enxaguar em água limpa (3 banhos sucessivos + jato)',
    },
    body: {
      fr: 'Chassez la chaux libre en effectuant 3 bains successifs de foulage et de brassage dans l’eau claire renouvelée, complétés par un rinçage soigné au jet d’eau sur les deux faces.',
      pt: 'Elimine o excesso de cal fazendo 3 banhos sucessivos de lavagem e esfrega em água limpa renovada, finalizados com enxágue cuidadoso no jato dos dois lados.',
    },
    photos: [
      photo(
        'etape-06-photo-1.webp',
        'Peau blanche et souple dans la bassine après les 3 bains de foulage et le rinçage au jet',
        'Pele branca e macia na bacia após os 3 banhos de lavagem e o enxágue no jato'
      ),
    ],
  },
  {
    id: 'chaulage-07-neutralisation-vinaigre',
    title: {
      fr: 'Neutraliser la chaux résiduelle (6 h dans 10 L d’eau + 20 cl de vinaigre blanc)',
      pt: 'Neutralizar a cal residual — desencalagem (6 h em 10 L de água + 20 cl de vinagre branco)',
    },
    body: {
      fr: 'Plongez la peau pendant environ 6 heures dans un bain de neutralisation acide (desencalagem) préparé avec 10 L d’eau claire et 20 cl (200 ml) de vinaigre blanc, puis effectuez un rinçage final abondant à l’eau claire.',
      pt: 'Mergulhe a pele por cerca de 6 horas em um banho de neutralização ácida (desencalagem) com 10 L de água limpa e 20 cl (200 ml) de vinagre branco, concluindo com enxágue final abundante em água limpa.',
    },
    photos: [
      photo(
        'etape-07-photo-1.webp',
        'Bain de neutralisation acide (desencalagem) de 6 h dans 10 L d’eau additionnés de 20 cl de vinaigre blanc',
        'Banho de desencalagem ácida por 6 h em 10 L de água com 20 cl de vinagre branco'
      ),
    ],
  },
  {
    id: 'chaulage-08-ourlet-anneau-bois',
    title: {
      fr: 'Former l’ourlet en croix au manche de cuillère sur l’anneau en bois (anel de madeira)',
      pt: 'Dobrar a bainha em cruz com cabo de colher no anel de madeira',
    },
    body: {
      fr: 'Découpez la peau humide en cercle régulier autour de l’anneau en bois (anel de madeira) de l’Alfaia. Rabattez d’abord 2 bords opposés puis les 2 autres en croix, repliez tout le pourtour régulièrement et rentrez proprement la bordure sous l’anneau en bois à l’aide d’un manche de cuillère.',
      pt: 'Recorte a pele úmida em círculo uniforme ao redor do anel de madeira da Alfaia. Dobre primeiro 2 lados opostos e depois os outros 2 em cruz, contorne toda a circunferência e encaixe a borda sob o anel de madeira com ajuda de um cabo de colher.',
    },
    tip: {
      fr: 'Repère organologique Alfaia : l’anneau interne (anel de madeira) comme le cerclage externe (aro de madeira) sont en bois.',
      pt: 'Referência organológica da Alfaia: tanto o anel interno (anel de madeira) quanto o aro externo (aro de madeira) são de madeira.',
    },
    photos: [
      photo(
        'etape-08-photo-1.webp',
        'Découpe circulaire de la peau humide et premiers replis opposés autour de l’anneau en bois',
        'Corte circular da pele úmida e primeiras dobras opostas ao redor do anel de madeira'
      ),
      photo(
        'etape-08-photo-2.webp',
        'Mise en place des quatre replis en croix pour centrer régulièrement la peau sur l’anneau en bois',
        'Posicionamento das quatro dobras em cruz para centralizar a pele no anel de madeira'
      ),
      photo(
        'etape-08-photo-3.webp',
        'Pourtour de la peau entièrement replié en ourlet régulier autour de l’anneau en bois',
        'Contorno da pele totalmente dobrado em bainha regular ao redor do anel de madeira'
      ),
      photo(
        'etape-08-photo-4.webp',
        'Finition et rentrage propre de l’ourlet de peau humide au manche de cuillère sur l’anneau en bois',
        'Acabamento e encaixe firme da bainha de pele úmida com cabo de colher no anel de madeira'
      ),
    ],
  },
  {
    id: 'chaulage-09-montage-cerclage-bois',
    title: {
      fr: 'Poser la peau humide sur le fût sous le cerclage en bois (aro de madeira)',
      pt: 'Encaixar a pele úmida no casco sob o aro de madeira',
    },
    body: {
      fr: 'Centrez l’anneau en bois habillé de sa peau humide bien à plat sur le chanfrein du fût d’Alfaia, puis coiffez l’ensemble avec le cerclage en bois (aro de madeira) muni de ses cordes en « V ».',
      pt: 'Centralize o anel de madeira revestido com a pele úmida bem nivelado sobre a borda do casco da Alfaia e encaixe por cima o aro de madeira com as cordas em "V".',
    },
    photos: [
      photo(
        'etape-09-photo-1.webp',
        'Peau humide montée sur son anneau en bois posée bien centrée sur le fût d’Alfaia',
        'Pele úmida montada no anel de madeira apoiada e centralizada sobre o casco da Alfaia'
      ),
      photo(
        'etape-09-photo-2.webp',
        'Mise en place du cerclage en bois (aro de madeira) et des cordes en V au-dessus de la peau humide',
        'Encaixe do aro de madeira e das cordas em V por cima da pele úmida'
      ),
    ],
  },
  {
    id: 'chaulage-10-lacage-sechage-ombre',
    title: {
      fr: 'Lacer à blanc en « V » sans sur-tendre et laisser sécher complètement à l’ombre',
      pt: 'Encordoar leve em "V" sem esticar demais e secar por completo à sombra',
    },
    body: {
      fr: 'Réalisez le laçage progressif tour par tour en gardant le cerclage en bois parfaitement parallèle au fût. Appliquez seulement une tension modérée de maintien : la peau se rétractera naturellement en séchant à l’ombre dans un endroit ventilé hors soleil direct.',
      pt: 'Faça o encordoamento progressivo volta por volta mantendo o aro de madeira perfeitamente paralelo ao casco. Aplique apenas tensão moderada de apoio: a pele vai encolher naturalmente durante a secagem completa à sombra em local ventilado, longe do sol direto.',
    },
    photos: [
      photo(
        'etape-10-photo-1.webp',
        'Point de départ du laçage des cordes en V et préparation du brin de serrage sur l’Alfaia',
        'Ponto inicial do encordoamento em V e preparo do cabo de tensão na Alfaia'
      ),
      photo(
        'etape-10-photo-2.webp',
        'Verrouillage du premier nœud de maintien sur le cerclage en bois supérieur',
        'Travamento do primeiro nó de apoio no aro de madeira superior'
      ),
      photo(
        'etape-10-photo-3.webp',
        'Passage du brin de serrage sur les premiers V en gardant le cerclage en bois horizontal',
        'Passagem da corda de ajuste nos primeiros V mantendo o aro de madeira nivelado'
      ),
      photo(
        'etape-10-photo-4.webp',
        'Poursuite du croisement régulier autour du fût sans vriller les cordes',
        'Continuação do cruzamento regular em volta do casco sem torcer as cordas'
      ),
      photo(
        'etape-10-photo-5.webp',
        'Progression uniforme du laçage sur les tirages en V du tour d’Alfaia',
        'Progressão uniforme do encordoamento nas passagens em V da Alfaia'
      ),
      photo(
        'etape-10-photo-6.webp',
        'Bouclage du tour complet de cordes avant l’égalisation manuelle légère',
        'Fechamento da volta completa das cordas antes da igualação manual leve'
      ),
      photo(
        'etape-10-photo-7.webp',
        'Mise en tension manuelle modérée de la corde avant séchage complet à l’ombre',
        'Tensão manual moderada da corda antes da secagem completa à sombra'
      ),
    ],
  },
  {
    id: 'chaulage-11-finition-accordage',
    title: {
      fr: 'Vérifier le séchage complet à l’ombre puis accorder progressivement dans Afinador',
      pt: 'Conferir a secagem completa à sombra e afinar gradualmente no Afinador',
    },
    body: {
      fr: 'Une fois la peau totalement sèche (teinte translucide et homogène, toucher ferme), vous pouvez entamer la montée en tension définitive par petites passes équilibrées et valider la note cible au diapason de la troupe dans O Girador Afinador.',
      pt: 'Assim que a pele secar por completo (tom translúcido uniforme e toque firme), inicie a subida definitiva da tensão em passes leves equilibrados e valide a nota alvo no diapasão do grupo com o O Girador Afinador.',
    },
    photos: [
      photo(
        'etape-11-photo-1.webp',
        'Peau chaulée d’Alfaia complètement sèche sur son fût, prête pour la montée en tension finale',
        'Pele caleada de Alfaia completamente seca no casco, pronta para a tensão final de afinação'
      ),
    ],
  },
];
