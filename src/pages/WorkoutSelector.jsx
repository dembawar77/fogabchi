import { useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import { DAYS, WEEKS, getTodayProgramIndex } from '../data/program'
import { useStore } from '../store/useStore'

export default function WorkoutSelector() {
  const navigate = useNavigate()
  const { week } = useStore()
  const W = WEEKS[week - 1]
  const todayIdx = getTodayProgramIndex()

  return (
    <div className="page safe-top" style={{ padding: '20px 20px 110px' }}>
      <h2 style={{
        fontFamily: 'var(--bebas)',
        fontSize: '2rem',
        letterSpacing: '0.05em',
        marginBottom: 4
      }}>
        <span style={{ color: 'var(--white)' }}>CHOISIR </span>
        <span style={{ color: 'var(--red)' }}>UNE SÉANCE</span>
      </h2>
      <p style={{ color: 'var(--muted)', fontSize: '0.8rem', marginBottom: 24 }}>
        Semaine {week} · {W.tag} · {W.sets} séries × {W.reps} reps
      </p>

      <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
        {DAYS.map((day, i) => {
          const isToday = day.id === todayIdx
          return (
            <motion.div
              key={day.id}
              initial={{ opacity: 0, x: -12 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: i * 0.07 }}
              whileTap={{ scale: 0.97 }}
              onClick={() => navigate(`/workout/${day.id}`)}
              style={{
                background: isToday ? `${day.color}15` : 'var(--s2)',
                border: `1.5px solid ${isToday ? day.color + '55' : 'var(--border)'}`,
                borderRadius: 18,
                padding: '18px 20px',
                cursor: 'pointer',
                display: 'flex',
                alignItems: 'center',
                gap: 16,
                boxShadow: isToday ? `0 4px 24px ${day.color}20` : 'none'
              }}
            >
              <div style={{
                width: 54,
                height: 54,
                borderRadius: 14,
                background: `${day.color}20`,
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                justifyContent: 'center',
                flexShrink: 0,
                gap: 2
              }}>
                <span style={{ fontSize: '1.4rem' }}>{day.icon}</span>
                <span style={{
                  color: day.color,
                  fontSize: '0.58rem',
                  fontFamily: 'var(--barlow)',
                  fontWeight: 900,
                  letterSpacing: '0.1em'
                }}>{day.short}</span>
              </div>

              <div style={{ flex: 1, minWidth: 0 }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 4 }}>
                  <span style={{
                    fontFamily: 'var(--barlow)',
                    fontWeight: 900,
                    fontSize: '1.1rem',
                    letterSpacing: '0.05em'
                  }}>{day.theme}</span>
                  {isToday && (
                    <span style={{
                      background: day.color,
                      color: '#fff',
                      fontSize: '0.55rem',
                      fontFamily: 'var(--barlow)',
                      fontWeight: 900,
                      letterSpacing: '0.12em',
                      padding: '3px 7px',
                      borderRadius: 6,
                      textTransform: 'uppercase'
                    }}>AUJOURD'HUI</span>
                  )}
                </div>
                <div style={{ color: 'var(--muted)', fontSize: '0.8rem', marginBottom: 6 }}>
                  {day.subtitle} · {day.exercises.length} exercices
                </div>
                {/* Exercise preview */}
                <div style={{ color: 'var(--s4)', fontSize: '0.68rem', fontFamily: 'var(--barlow)', fontWeight: 700, letterSpacing: '0.04em', lineHeight: 1.4 }}>
                  {day.exercises.slice(0, 3).join(' · ').replace(/_/g, ' ').toUpperCase()}
                  {day.exercises.length > 3 && ` +${day.exercises.length - 3}`}
                </div>
              </div>

              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke={isToday ? day.color : 'var(--s4)'} strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" style={{ flexShrink: 0 }}>
                <polyline points="9 18 15 12 9 6"/>
              </svg>
            </motion.div>
          )
        })}
      </div>

      {/* Rest day note */}
      {todayIdx === -1 && (
        <div style={{
          marginTop: 20,
          background: 'var(--s2)',
          border: '1px solid var(--border)',
          borderRadius: 12,
          padding: '16px',
          textAlign: 'center'
        }}>
          <span style={{ color: 'var(--muted)', fontSize: '0.85rem' }}>
            💤 C'est le week-end — jour de repos. Tu peux quand même choisir une séance.
          </span>
        </div>
      )}
    </div>
  )
}
