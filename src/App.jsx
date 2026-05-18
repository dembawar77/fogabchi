import { Routes, Route, useLocation } from 'react-router-dom'
import { AnimatePresence, motion } from 'framer-motion'
import BottomNav from './components/BottomNav'
import Home from './pages/Home'
import WorkoutSelector from './pages/WorkoutSelector'
import WorkoutDay from './pages/WorkoutDay'
import ExerciseDetail from './pages/ExerciseDetail'
import Progress from './pages/Progress'
import Settings from './pages/Settings'

const pageVariants = {
  initial: { opacity: 0, y: 14 },
  animate: { opacity: 1, y: 0 },
  exit: { opacity: 0, y: -8 }
}

const pageTransition = {
  type: 'tween',
  ease: [0.4, 0, 0.2, 1],
  duration: 0.22
}

export default function App() {
  const location = useLocation()

  // Hide bottom nav on full-screen pages
  const hideNav = location.pathname.startsWith('/exercise/')

  return (
    <>
      <AnimatePresence mode="wait">
        <motion.div
          key={location.pathname}
          initial="initial"
          animate="animate"
          exit="exit"
          variants={pageVariants}
          transition={pageTransition}
        >
          <Routes location={location}>
            <Route path="/" element={<Home/>}/>
            <Route path="/workout" element={<WorkoutSelector/>}/>
            <Route path="/workout/:dayId" element={<WorkoutDay/>}/>
            <Route path="/exercise/:exerciseId" element={<ExerciseDetail/>}/>
            <Route path="/progress" element={<Progress/>}/>
            <Route path="/settings" element={<Settings/>}/>
          </Routes>
        </motion.div>
      </AnimatePresence>

      {!hideNav && <BottomNav/>}
    </>
  )
}
