// FoGabchi Exercise Database
// gifSearch: keywords for ExerciseDB API
// fallbackImg: GitHub free-exercise-db static path

export const EXERCISES = {
  bench_press: {
    id: 'bench_press',
    name: 'Développé Couché Barre',
    nameEn: 'Barbell Bench Press',
    gifSearch: 'barbell bench press',
    muscles: ['Pectoraux', 'Triceps', 'Deltoïde ant.'],
    equipment: 'Barre + Banc plat',
    category: 'Composé',
    rest: 90,
    steps: [
      'Allonge-toi, pieds plats au sol, barre à largeur épaules + 2 doigts.',
      'Omoplates serrées et bien calées dans le banc, dos légèrement cambré.',
      'Descendre la barre vers le sternum de façon contrôlée (2-3 sec).',
      'Pousser explosif en expirant jusqu\'à l\'extension complète.'
    ],
    tip: 'Pas de pareur ? Prends les haltères. Le léger cambré du dos est normal et protège les épaules.',
    youtubeId: 'rT7DgCr-3pg'
  },
  incline_press: {
    id: 'incline_press',
    name: 'Développé Incliné Haltères',
    nameEn: 'Dumbbell Incline Bench Press',
    gifSearch: 'dumbbell incline bench press',
    muscles: ['Pectoraux haut', 'Épaules ant.', 'Triceps'],
    equipment: 'Haltères + Banc 30-45°',
    category: 'Composé',
    rest: 90,
    steps: [
      'Banc à 30°. Haltères à hauteur des oreilles, paumes vers l\'avant.',
      'Pousser vers le haut et légèrement vers l\'intérieur en arc.',
      'Descente contrôlée : 3 secondes. Ne jamais verrouiller les coudes.',
      'Serrer les pectoraux en haut sans laisser les haltères se toucher.'
    ],
    tip: '30° cible les pectoraux. 45° cible davantage les épaules. Commence à 30°.',
    youtubeId: '8iPEnn-ltC8'
  },
  cable_fly: {
    id: 'cable_fly',
    name: 'Écarté Poulie Croisée',
    nameEn: 'Cable Crossover',
    gifSearch: 'cable crossover',
    muscles: ['Pectoraux internes', 'Pectoraux bas'],
    equipment: 'Câbles croisés',
    category: 'Isolation',
    rest: 75,
    steps: [
      'Câbles en bas, debout au centre, un pas en avant pour la stabilité.',
      'Bras écartés avec légère flexion du coude — angle fixe tout le mouvement.',
      'Ramener les mains devant le sternum en arc (comme enlacer quelqu\'un).',
      'Serrer fort les pectoraux 1 sec, redescendre lentement.'
    ],
    tip: 'La flexion du coude est fixe et ne change JAMAIS. Si les coudes plient davantage, c\'est les bras qui travaillent.',
    youtubeId: 'taI4XduLpTk'
  },
  tricep_pushdown: {
    id: 'tricep_pushdown',
    name: 'Triceps Poulie Corde',
    nameEn: 'Triceps Rope Pushdown',
    gifSearch: 'rope pushdown',
    muscles: ['Triceps (3 chefs)'],
    equipment: 'Câble + Corde',
    category: 'Isolation',
    rest: 75,
    steps: [
      'Coudes collés aux flancs, buste légèrement incliné vers l\'avant.',
      'Pousser la corde vers le bas jusqu\'à extension complète des bras.',
      'Écarter les mains en fin de mouvement pour maximiser la contraction.',
      'Remonter lentement sans déplacer les coudes — ils sont fixes.'
    ],
    tip: 'LES COUDES NE BOUGENT PAS. Si tes coudes remontent, c\'est trop lourd. Baisse le poids.',
    youtubeId: 'vB5OHsJ3EME'
  },
  dips_triceps: {
    id: 'dips_triceps',
    name: 'Dips Triceps',
    nameEn: 'Triceps Dips',
    gifSearch: 'triceps dips',
    muscles: ['Triceps', 'Pectoraux bas', 'Épaules ant.'],
    equipment: 'Barres parallèles / Machine assistée',
    category: 'Composé',
    rest: 90,
    steps: [
      'Corps VERTICAL (pas penché en avant = cible triceps, pas pectoraux).',
      'Descendre jusqu\'à 90° aux coudes, pas plus bas au début.',
      'Remonter en forçant sur les triceps jusqu\'à quasi-extension.',
      'Machine assistée avec contrepoids si besoin — aucune honte, c\'est progressif.'
    ],
    tip: 'Corps droit = triceps. Corps penché = pectoraux. Pour FoGabchi, reste vertical.',
    youtubeId: '0326dy_-CzM'
  },
  lat_pulldown: {
    id: 'lat_pulldown',
    name: 'Tirage Vertical Poulie',
    nameEn: 'Lat Pulldown',
    gifSearch: 'lat pulldown',
    muscles: ['Grand dorsal', 'Biceps', 'Rhomboïdes'],
    equipment: 'Machine tirage vertical',
    category: 'Composé',
    rest: 90,
    steps: [
      'Prise pronation, légèrement plus large que les épaules.',
      'Sortir la poitrine, regard dirigé vers la barre, dos légèrement incliné.',
      'Tirer vers le haut du sternum en ramenant les coudes vers le bas.',
      'Contrôler la remontée jusqu\'à extension complète pour étirer le dorsal.'
    ],
    tip: 'Erreur classique : se pencher trop en arrière (70°+). Reste à environ 80° vertical.',
    youtubeId: 'CAwf7n6Luuc'
  },
  db_row: {
    id: 'db_row',
    name: 'Rowing Haltère Unilatéral',
    nameEn: 'Dumbbell Row',
    gifSearch: 'dumbbell row',
    muscles: ['Grand dorsal', 'Trapèze', 'Biceps'],
    equipment: 'Haltère + Banc',
    category: 'Composé',
    rest: 75,
    steps: [
      'Main et genou du même côté appuyés sur le banc. Dos plat, haltère bras tendu.',
      'Tirer le coude vers le PLAFOND (pas vers l\'arrière) en serrant l\'omoplate.',
      'L\'épaule monte légèrement à la contraction — c\'est normal et voulu.',
      'Descente complète jusqu\'à l\'étirement total du grand dorsal.'
    ],
    tip: 'Le mouvement PART du dos, pas du bras. Pense à écraser une noix avec ton omoplate.',
    youtubeId: 'roCP6wCXPqo'
  },
  seated_row: {
    id: 'seated_row',
    name: 'Tirage Horizontal Câble',
    nameEn: 'Seated Cable Row',
    gifSearch: 'seated cable row',
    muscles: ['Grand dorsal', 'Rhomboïdes', 'Trapèze moyen'],
    equipment: 'Machine rowing assis',
    category: 'Composé',
    rest: 90,
    steps: [
      'Pieds sur les appuis, jambes légèrement fléchies, dos droit.',
      'Partir avec la poitrine ouverte, bras tendus vers la machine.',
      'Tirer vers le nombril en serrant les deux omoplates ensemble.',
      'Revenir lentement pour étirer le dos — 70% dos, 30% bras.'
    ],
    tip: 'Ne pas se balancer en avant et en arrière. Le torse reste presque fixe.',
    youtubeId: 'GZbfZ033f74'
  },
  barbell_curl: {
    id: 'barbell_curl',
    name: 'Curl Barre EZ',
    nameEn: 'EZ Bar Curl',
    gifSearch: 'ez bar curl',
    muscles: ['Biceps (longue portion)', 'Brachial'],
    equipment: 'Barre EZ',
    category: 'Isolation',
    rest: 75,
    steps: [
      'Debout, prise semi-supinée sur les angles de la barre EZ.',
      'Coudes FIXES le long du corps — ils ne bougent pas.',
      'Monter la barre jusqu\'au menton en expirant.',
      'Descendre lentement et contrôlé. Pas de balancement de buste.'
    ],
    tip: 'Si tu balances le buste, c\'est trop lourd. La barre EZ réduit le stress sur les poignets.',
    youtubeId: 'jwuqpaMsDgY'
  },
  hammer_curl: {
    id: 'hammer_curl',
    name: 'Curl Marteau Haltères',
    nameEn: 'Hammer Curl',
    gifSearch: 'hammer curl',
    muscles: ['Biceps (courte portion)', 'Brachial', 'Avant-bras'],
    equipment: 'Haltères',
    category: 'Isolation',
    rest: 75,
    steps: [
      'Haltères en prise neutre (pouces vers le haut), bras le long du corps.',
      'Alterner les bras OU faire les deux ensemble — les deux sont valides.',
      'Monter jusqu\'à l\'épaule, coude fixe.',
      'Descendre complètement. Ne jamais raccourcir la course du mouvement.'
    ],
    tip: 'Cible principalement le BRACHIAL — le muscle sous le biceps qui donne la hauteur.',
    youtubeId: 'zC3nLlEvin4'
  },
  db_ohp: {
    id: 'db_ohp',
    name: 'Développé Militaire Haltères',
    nameEn: 'Dumbbell Shoulder Press',
    gifSearch: 'dumbbell shoulder press seated',
    muscles: ['Deltoïde ant.', 'Deltoïde lat.', 'Triceps'],
    equipment: 'Haltères + Banc 80°',
    category: 'Composé',
    rest: 90,
    steps: [
      'Assis sur le banc à 80°, dos calé, haltères à hauteur des oreilles.',
      'Pousser verticalement jusqu\'à quasi-extension (ne jamais verrouiller).',
      'Légère pause en haut, descente contrôlée sur 2-3 secondes.',
      'Les haltères forment une légère arche — ni trop en avant, ni derrière la tête.'
    ],
    tip: 'Banc à 80° (quasi vertical) pour protéger le bas du dos. Pas 90°.',
    youtubeId: 'qEwKCR5JCog'
  },
  lateral_raise: {
    id: 'lateral_raise',
    name: 'Élévations Latérales',
    nameEn: 'Lateral Raise',
    gifSearch: 'lateral raise',
    muscles: ['Deltoïde latéral'],
    equipment: 'Haltères légers',
    category: 'Isolation',
    rest: 60,
    steps: [
      'Debout, haltères le long du corps, légère flexion du coude (fixe).',
      'Lever les bras latéralement jusqu\'à hauteur des épaules strictement.',
      'Petit doigt légèrement plus haut que le pouce (comme verser un verre).',
      'Descendre LENTEMENT sur 3 secondes. C\'est là que ça travaille vraiment.'
    ],
    tip: 'LÉGER. 6-10 kg max au début. La qualité prime. Les épaules ne remontent pas vers les oreilles.',
    youtubeId: 'XPPfnSEATJA'
  },
  face_pull: {
    id: 'face_pull',
    name: 'Face Pull Câble',
    nameEn: 'Face Pull',
    gifSearch: 'face pull',
    muscles: ['Deltoïde post.', 'Trapèze', 'Rotateurs externes'],
    equipment: 'Câble + Corde (hauteur visage)',
    category: 'Santé épaule',
    rest: 60,
    steps: [
      'Câble réglé à hauteur du visage, prise neutre sur la corde.',
      'Tirer vers le visage en écartant les deux mains.',
      'Coudes HAUTS — finir mains de chaque côté de la tête.',
      'Sentir la contraction des épaules arrière. Tenir 1 sec.'
    ],
    tip: 'LE meilleur exercice pour la santé des épaules. À faire CHAQUE semaine sans exception.',
    youtubeId: 'V8dZ3pyiCBo'
  },
  plank: {
    id: 'plank',
    name: 'Planche (Gainage)',
    nameEn: 'Plank',
    gifSearch: 'plank',
    muscles: ['Transverse', 'Obliques', 'Lombaires'],
    equipment: 'Sol',
    category: 'Abs',
    rest: 45,
    steps: [
      'Avant-bras et pointes de pieds au sol. Coudes sous les épaules.',
      'Corps aligné de la tête aux talons — ni les fesses en l\'air, ni le bas du dos qui s\'affaisse.',
      'Serrer abdos + fesses + cuisses simultanément.',
      'Respiration normale et régulière. Trembler = signe que ça travaille.'
    ],
    tip: 'Créer une tension maximale dans TOUT le corps. Imagine qu\'on appuie sur ton dos.',
    youtubeId: 'pSHjTRCQxIw'
  },
  dead_bug: {
    id: 'dead_bug',
    name: 'Dead Bug',
    nameEn: 'Dead Bug',
    gifSearch: 'dead bug exercise',
    muscles: ['Transverse profond', 'Stabilisateurs centraux'],
    equipment: 'Sol',
    category: 'Abs',
    rest: 45,
    steps: [
      'Sur le dos, bras tendus au plafond, jambes en chaise renversée (90°).',
      'Bas du dos COLLÉ au sol — c\'est impératif, c\'est la clé de l\'exercice.',
      'Descendre lentement un bras + la jambe OPPOSÉE sans toucher le sol.',
      'Revenir, changer de côté. Très lentement — ce n\'est pas une course.'
    ],
    tip: 'Bas du dos décolle ? Réduis l\'amplitude. C\'est un exercice de contrôle, pas de vitesse.',
    youtubeId: 'g_BYB0R-4Ws'
  },
  russian_twist: {
    id: 'russian_twist',
    name: 'Russian Twists',
    nameEn: 'Russian Twist',
    gifSearch: 'russian twist',
    muscles: ['Obliques', 'Transverse'],
    equipment: 'Sol + poids optionnel',
    category: 'Abs',
    rest: 45,
    steps: [
      'V-sit : jambes relevées (ou pieds au sol), buste à 45°.',
      'Toucher le sol à droite puis à gauche = 1 répétition.',
      'Les hanches ne bougent pas — seul le torse tourne.',
      'Ajouter un disque ou haltère quand c\'est trop facile.'
    ],
    tip: 'Sans poids pour maîtriser l\'équilibre d\'abord. Expirer à chaque rotation.',
    youtubeId: '3gg-V9I5RO4'
  },
  incline_barbell: {
    id: 'incline_barbell',
    name: 'Développé Incliné Barre (Force)',
    nameEn: 'Barbell Incline Press',
    gifSearch: 'barbell incline bench press',
    muscles: ['Pectoraux haut', 'Triceps', 'Épaules'],
    equipment: 'Barre + Banc incliné 30°',
    category: 'Force',
    rest: 120,
    steps: [
      'Banc à 30°. Prise légèrement plus large qu\'en développé couché.',
      'Descendre la barre vers le haut de la poitrine (pas le cou).',
      'Pousser fort et explosif vers le haut.',
      'Séance force = charges lourdes, 6-8 reps. Qualité maximale.'
    ],
    tip: 'Pareur fortement recommandé avec la barre lourde. Ne jamais sacrifier la forme.',
    youtubeId: 'IP4oeKh1Sd4'
  },
  pullup: {
    id: 'pullup',
    name: 'Tractions / Machine Assistée',
    nameEn: 'Pull Up',
    gifSearch: 'pull up',
    muscles: ['Grand dorsal', 'Biceps', 'Rhomboïdes'],
    equipment: 'Barre de traction ou machine assistée',
    category: 'Force',
    rest: 120,
    steps: [
      'Prise pronation légèrement plus large que les épaules.',
      'Partir en suspension complète — bras totalement tendus.',
      'Tirer jusqu\'à ce que le menton dépasse la barre.',
      'Machine assistée si besoin — réduire le contrepoids de 5kg/semaine.'
    ],
    tip: 'Machine assistée, -5kg de contrepoids chaque semaine = vraie progression mesurable.',
    youtubeId: 'eGo4IYlbE5g'
  },
  bentover_row: {
    id: 'bentover_row',
    name: 'Rowing Barre Penché',
    nameEn: 'Barbell Row',
    gifSearch: 'barbell bent over row',
    muscles: ['Grand dorsal', 'Trapèze', 'Biceps'],
    equipment: 'Barre',
    category: 'Force',
    rest: 120,
    steps: [
      'Buste penché à ~45°, barre saisie en pronation à largeur épaules.',
      'Tirer la barre vers le NOMBRIL (pas vers la poitrine).',
      'Serrer fort les omoplates ensemble à la contraction.',
      'Descendre complètement jusqu\'à l\'extension bras tendus.'
    ],
    tip: 'DOS DROIT. Ne jamais arrondir la colonne sous charge lourde — risque de blessure.',
    youtubeId: 'FWJR5Ve8bnQ'
  },
  commando_plank: {
    id: 'commando_plank',
    name: 'Gainage Commando',
    nameEn: 'Commando Plank',
    gifSearch: 'commando plank',
    muscles: ['Core complet', 'Épaules', 'Triceps'],
    equipment: 'Sol',
    category: 'Abs dynamique',
    rest: 60,
    steps: [
      'Partir en planche haute (mains au sol, bras tendus).',
      'Poser le coude gauche, puis le droit → planche basse sur avant-bras.',
      'Remettre la main gauche, puis la droite → retour planche haute.',
      'Alterner le bras qui descend en premier. Les hanches ne roulent pas.'
    ],
    tip: 'LES HANCHES NE BOUGENT PAS. Si elles roulent, ralentis ou arrête la série.',
    youtubeId: 'x1zWbLSoMj4'
  },
  strict_curl: {
    id: 'strict_curl',
    name: 'Curl Barre Strict (Dos au Mur)',
    nameEn: 'Strict Curl',
    gifSearch: 'barbell curl strict',
    muscles: ['Biceps', 'Brachial'],
    equipment: 'Barre EZ + Mur',
    category: 'Isolation',
    rest: 75,
    steps: [
      'Dos ET coudes collés contre un mur. Zéro triche possible.',
      'Monter la barre lentement : 2 secondes.',
      'Tenir 1 seconde en haut — contraction maximale volontaire.',
      'Descendre très lentement : 3-4 secondes. C\'est la clé.'
    ],
    tip: 'Moins lourd qu\'un curl normal → beaucoup plus efficace. Version honnête à 100%.',
    youtubeId: 'kwG2ipFRgfo'
  },
  skullcrusher: {
    id: 'skullcrusher',
    name: 'Skullcrushers Haltères',
    nameEn: 'Skull Crusher',
    gifSearch: 'skull crusher',
    muscles: ['Triceps (longue portion)'],
    equipment: 'Haltères + Banc plat',
    category: 'Isolation',
    rest: 75,
    steps: [
      'Allongé sur le banc, haltères bras tendus verticalement au-dessus du torse.',
      'Plier les coudes vers l\'ARRIÈRE (pas vers la tête — d\'où le nom).',
      'Descendre jusqu\'à hauteur des oreilles, coudes écartés de 30° max.',
      'Remonter en extension complète. Les coudes ne s\'écartent pas.'
    ],
    tip: 'Si les coudes s\'écartent beaucoup, c\'est trop lourd. Le mouvement est strict.',
    youtubeId: 'IR3wUADVGRg'
  },
  tricep_kickback: {
    id: 'tricep_kickback',
    name: 'Kickback Triceps Câble',
    nameEn: 'Triceps Kickback',
    gifSearch: 'triceps kickback',
    muscles: ['Triceps (contraction maximale)'],
    equipment: 'Câble bas + poignée',
    category: 'Isolation',
    rest: 60,
    steps: [
      'Penché en avant (torse quasi parallèle au sol), coude fixe à hauteur du buste.',
      'Étendre complètement le bras vers l\'arrière.',
      'Tenir 1 seconde en extension — contraction maximale.',
      'Remonter lentement. Seul l\'avant-bras bouge.'
    ],
    tip: 'Finisher parfait pour les triceps. Léger + contraction max = brûlure garantie.',
    youtubeId: 'RVjCPIaBQ1M'
  },
  concentration_curl: {
    id: 'concentration_curl',
    name: 'Curl Concentré',
    nameEn: 'Concentration Curl',
    gifSearch: 'concentration curl',
    muscles: ['Biceps (pic)'],
    equipment: 'Haltère',
    category: 'Isolation',
    rest: 60,
    steps: [
      'Assis, coude posé sur la face interne de la cuisse.',
      'Partir bras tendu, prise supinée (paume vers le haut).',
      'Curler lentement jusqu\'au maximum, coude fixe sur la cuisse.',
      'Tenir 2 secondes en haut, descendre sur 3 secondes.'
    ],
    tip: 'Cible le PIC du biceps. Pas lourd, lent, contraction maximale = efficacité maximale.',
    youtubeId: '0AUGkch3tzc'
  },
  scissors: {
    id: 'scissors',
    name: 'Ciseaux Abdominaux',
    nameEn: 'Flutter Kicks',
    gifSearch: 'flutter kicks',
    muscles: ['Droit abdominal', 'Fléchisseurs de hanches'],
    equipment: 'Sol',
    category: 'Abs',
    rest: 45,
    steps: [
      'Allongé sur le dos, mains sous les fesses, bas du dos PLAT au sol.',
      'Jambes à 10-15 cm du sol — battements alternés rapides.',
      '45 secondes sans poser les pieds.',
      '⚠️ Genou droit : mouvement contrôlé, éviter les à-coups brusques.'
    ],
    tip: 'Bas du dos plat = abdos actifs. Dos décollé = exercice inutile voire dangereux.',
    youtubeId: 'ANVdMDaYRts'
  },
  hollow_body: {
    id: 'hollow_body',
    name: 'Hollow Body Hold',
    nameEn: 'Hollow Body Hold',
    gifSearch: 'hollow body hold',
    muscles: ['Core complet', 'Transverse'],
    equipment: 'Sol',
    category: 'Abs',
    rest: 45,
    steps: [
      'Sur le dos, creuser profondément les abdos (nombril vers la colonne).',
      'Décoller les épaules ET les jambes simultanément.',
      'Forme de banane inversée. Tenir la position.',
      'Progression : bras sur la poitrine → bras tendus derrière la tête.'
    ],
    tip: 'Bas du dos décolle du sol → plier les genoux pour commencer. Construire progressivement.',
    youtubeId: 'LlDNef_Ztsc'
  }
}

export const EXERCISE_LIST = Object.values(EXERCISES)
