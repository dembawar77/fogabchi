// FoGabchi — Programme 5 jours haut du corps
// Genou droit protégé (anse de seau ménisque médial)

export const WEEKS = [
  {
    num: 1,
    tag: 'ADAPTATION',
    sets: 3,
    reps: '12-15',
    repsMin: 12,
    repsMax: 15,
    color: '#00A8E8',
    tip: 'Technique en priorité. Poids léger et maîtrisé. Apprendre les mouvements.',
    emoji: '🌱'
  },
  {
    num: 2,
    tag: 'VOLUME',
    sets: 4,
    reps: '10-12',
    repsMin: 10,
    repsMax: 12,
    color: '#00D48A',
    tip: 'Ajoute +2-3 kg par rapport à S1. Le volume augmente.',
    emoji: '📈'
  },
  {
    num: 3,
    tag: 'FORCE',
    sets: 4,
    reps: '8-10',
    repsMin: 8,
    repsMax: 10,
    color: '#FFB800',
    tip: 'Poids lourd, forme irréprochable. Pas de triche, jamais.',
    emoji: '🔥'
  },
  {
    num: 4,
    tag: 'INTENSITÉ',
    sets: 5,
    reps: '6-8',
    repsMin: 6,
    repsMax: 8,
    color: '#E8001C',
    tip: 'Limite absolue. Donne absolument tout. Récupère bien cette semaine.',
    emoji: '⚡'
  }
]

export const DAYS = [
  {
    id: 0,
    dayOfWeek: 1, // Monday
    name: 'LUNDI',
    short: 'LUN',
    theme: 'PUSH',
    subtitle: 'Poitrine + Triceps',
    color: '#E8001C',
    gradient: 'linear-gradient(135deg, #E8001C 0%, #FF5500 100%)',
    icon: '🔥',
    exercises: [
      'bench_press',
      'incline_press',
      'cable_fly',
      'tricep_pushdown',
      'dips_triceps'
    ],
    warmup: '5 min boxe assise + 2×15 pompes légères (échauffement pectoraux)',
    cooldown: 'Étirements pectoraux : 2×30s chaque côté'
  },
  {
    id: 1,
    dayOfWeek: 2,
    name: 'MARDI',
    short: 'MAR',
    theme: 'PULL',
    subtitle: 'Dos + Biceps',
    color: '#00A8E8',
    gradient: 'linear-gradient(135deg, #00A8E8 0%, #0070A8 100%)',
    icon: '💧',
    exercises: [
      'lat_pulldown',
      'db_row',
      'seated_row',
      'barbell_curl',
      'hammer_curl'
    ],
    warmup: '5 min boxe assise + rotations d\'épaules 2×20',
    cooldown: 'Étirements dorsaux : suspension barre 2×20s'
  },
  {
    id: 2,
    dayOfWeek: 3,
    name: 'MERCREDI',
    short: 'MER',
    theme: 'ÉPAULES',
    subtitle: 'Deltoïdes + Abs',
    color: '#9B59B6',
    gradient: 'linear-gradient(135deg, #9B59B6 0%, #6C3483 100%)',
    icon: '🎯',
    exercises: [
      'db_ohp',
      'lateral_raise',
      'face_pull',
      'plank',
      'dead_bug',
      'russian_twist'
    ],
    warmup: 'Rotations épaules 2×20 + cercles de bras + étirements cervicaux',
    cooldown: 'Étirements épaules : bras croisé devant 2×30s'
  },
  {
    id: 3,
    dayOfWeek: 4,
    name: 'JEUDI',
    short: 'JEU',
    theme: 'FORCE',
    subtitle: 'Composés Lourds',
    color: '#FFB800',
    gradient: 'linear-gradient(135deg, #FFB800 0%, #FF8C00 100%)',
    icon: '⚡',
    exercises: [
      'incline_barbell',
      'pullup',
      'bentover_row',
      'db_ohp',
      'commando_plank'
    ],
    warmup: '5 min cardio léger + 2 séries légères d\'échauffement par exercice composé',
    cooldown: 'Étirements complets + rouleau si disponible'
  },
  {
    id: 4,
    dayOfWeek: 5,
    name: 'VENDREDI',
    short: 'VEN',
    theme: 'BRAS + ABS',
    subtitle: 'Isolation + Cardio Abs',
    color: '#00D48A',
    gradient: 'linear-gradient(135deg, #00D48A 0%, #007A50 100%)',
    icon: '💎',
    exercises: [
      'strict_curl',
      'skullcrusher',
      'tricep_kickback',
      'concentration_curl',
      'scissors',
      'hollow_body'
    ],
    warmup: '3 min boxe assise + flex biceps à vide 2×20',
    cooldown: 'Étirements bras complets + respiration abdominale 1 min'
  }
]

// Day of week → program day index (0=Mon, 6=Sun)
export function getTodayProgramIndex() {
  const d = new Date().getDay()
  // 0=Sun, 1=Mon, 2=Tue, 3=Wed, 4=Thu, 5=Fri, 6=Sat
  if (d === 0 || d === 6) return -1 // Weekend = rest
  return d - 1 // Mon=0, Tue=1, ...Fri=4
}

export function getDayColor(dayId) {
  return DAYS[dayId]?.color || '#E8001C'
}
