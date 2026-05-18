# FoGabchi 🔥

> Programme haut du corps · Genou protégé · PWA installable

## Stack

- **React 18** + Vite
- **React Router 6** — navigation SPA
- **Zustand** — state management + localStorage persistence
- **Framer Motion** — animations
- **Recharts** — graphes de progression
- **ExerciseDB API** (free, no key) — GIFs exercices
- **vite-plugin-pwa** — installable sur mobile

## Features

- ✅ 5 jours de split haut du corps (Push/Pull/Épaules/Force/Bras+Abs)
- ✅ 25 exercices avec GIFs animés (ExerciseDB)
- ✅ Vidéos YouTube intégrées par exercice
- ✅ Timer de repos animé (vibration + bip à la fin)
- ✅ Wake Lock — écran allumé pendant la séance
- ✅ Cycle 4 semaines progressif (Adaptation → Volume → Force → Intensité)
- ✅ Suivi des séries par tap (persistance localStorage)
- ✅ Records personnels (PRs) par exercice
- ✅ Graphes de progression (volume + poids corporel)
- ✅ Notifications push (rappels de séance)
- ✅ Streak counter
- ✅ PWA installable sur iPhone/Android

## Installation locale

```bash
# Clone ou unzip le projet
cd fogabchi

# Install dependencies
npm install

# Dev server
npm run dev

# Build for production
npm run build
```

## Deploy Vercel (1 commande)

```bash
# Install Vercel CLI
npm i -g vercel

# Login
vercel login

# Deploy (depuis le dossier fogabchi)
vercel --prod
```

Ou via GitHub : push le repo sur GitHub, connecte-le sur vercel.com, deploy automatique.

## Structure

```
src/
├── data/
│   ├── exercises.js     # 25 exercices avec toutes les données
│   └── program.js       # Split 5 jours + cycle 4 semaines
├── store/
│   └── useStore.js      # Zustand store (sets, PRs, streak, poids)
├── hooks/
│   ├── useRestTimer.js  # Timer de repos
│   ├── useNotifications.js # Push notifications
│   ├── useWakeLock.js   # Keep screen awake
│   └── useExerciseGif.js # Fetch GIFs depuis ExerciseDB
├── pages/
│   ├── Home.jsx         # Dashboard
│   ├── WorkoutSelector.jsx  # Choix de séance
│   ├── WorkoutDay.jsx   # Session active
│   ├── ExerciseDetail.jsx   # Détail exercice
│   ├── Progress.jsx     # Stats + graphes
│   └── Settings.jsx     # Réglages + notifications
└── components/
    ├── BottomNav.jsx
    ├── RestTimer.jsx    # Timer circulaire animé
    └── ExerciseCard.jsx # Carte exercice avec sets
```

## Design System

**Brutal Kinetic** — mix Off-White × Red Bull

| Variable | Valeur | Usage |
|---|---|---|
| `--bg` | `#040404` | Fond absolu |
| `--red` | `#E8001C` | Accent primaire |
| `--orange` | `#FF5500` | Accent secondaire |
| `--yellow` | `#FFD600` | Énergie / highlight |
| `--bebas` | Bebas Neue | Chiffres / grandes typos |
| `--barlow` | Barlow Condensed 900 | Headers |
| `--dm` | DM Sans | Body text |

## ⚠️ Contrainte médicale

Anse de seau ménisque médial genou droit.
- Zéro squat / fente / leg press / vélo
- Ciseaux et Dead Bug : mouvement contrôlé uniquement
- Programme 100% haut du corps

---

**FoGabchi** — *Train Hard, Train Smart*
