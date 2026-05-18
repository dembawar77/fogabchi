import { useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import { useStore } from '../store/useStore'
import { DAYS, WEEKS, getTodayProgramIndex } from '../data/program'
import { EXERCISES } from '../data/exercises'
import { format, startOfWeek, addDays } from 'date-fns'
import { fr } from 'date-fns/locale'

function WeekDot({ active, color }) {
  return (
    <div style={{
      width: 8, height: 8, borderRadius: '50%',
      background: active ? color : 'var(--s4)',
      transition: 'background 0.2s'
    }}/>
  )
}

function DayCard({ day, isToday, week, onPress }) {
  const totalSets = week.sets
  const doneSets = day.exercises.reduce(
    (acc, exId) => {
      const key = `${new Date().toISOString().split('T')[0]}::${exId}`
      const stored = parseInt(localStorage.getItem(`fogabchi-store`) || '{}')
      return acc
    }, 0
  )

  return (
    <motion.div
      whileTap={{ scale: 0.97 }}
      onClick={onPress}
      style={{
        background: isToday ? `${day.color}12` : 'var(--s2)',
        border: `1px solid ${isToday ? day.color + '50' : 'var(--border)'}`,
        borderRadius: 16,
        padding: '14px 16px',
        cursor: 'pointer',
        display: 'flex',
        alignItems: 'center',
        gap: 14
      }}
    >
      {/* Day icon */}
      <div style={{
        width: 48,
        height: 48,
        borderRadius: 12,
        background: `${day.color}18`,
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        flexShrink: 0
      }}>
        <span style={{ fontSize: '1.1rem' }}>{day.icon}</span>
        <span style={{
          color: day.color,
          fontSize: '0.6rem',
          fontFamily: 'var(--barlow)',
          fontWeight: 900,
          letterSpacing: '0.1em'
        }}>{day.short}</span>
      </div>

      {/* Info */}
      <div style={{ flex: 1, minWidth: 0 }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <span style={{
            fontFamily: 'var(--barlow)',
            fontWeight: 900,
            fontSize: '1rem',
            letterSpacing: 0.5
          }}>{day.theme}</span>
          {isToday && (
            <span style={{
              background: day.color,
              color: '#fff',
              fontSize: '0.6rem',
              fontFamily: 'var(--barlow)',
              fontWeight: 900,
              letterSpacing: '0.1em',
              padding: '3px 8px',
              borderRadius: 6
            }}>TODAY</span>
          )}
        </div>
        <span style={{ color: 'var(--muted)', fontSize: '0.78rem' }}>{day.subtitle}</span>
        <div style={{ height: 3, background: 'var(--s3)', borderRadius: 2, marginTop: 8 }}>
          <div style={{ height: '100%', background: day.color, borderRadius: 2, width: '0%' }}/>
        </div>
      </div>

      {/* Arrow */}
      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="var(--s4)" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" style={{ flexShrink: 0 }}>
        <polyline points="9 18 15 12 9 6"/>
      </svg>
    </motion.div>
  )
}

export default function Home() {
  const navigate = useNavigate()
  const { week, streak, longestStreak } = useStore()
  const W = WEEKS[week - 1]
  const todayIdx = getTodayProgramIndex()
  const isRestDay = todayIdx === -1

  return (
    <div className="page safe-top" style={{ padding: '0 0 110px' }}>

      {/* ── Header ── */}
      <div style={{ padding: '20px 20px 0' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
          <div>
            <h1 style={{
              fontFamily: 'var(--bebas)',
              fontSize: '2.6rem',
              letterSpacing: '0.05em',
              lineHeight: 0.9,
              margin: 0
            }}>
              <span style={{ color: 'var(--white)' }}>FO</span>
              <span style={{ color: 'var(--red)' }}>GABCHI</span>
            </h1>
            <p style={{ color: 'var(--muted)', fontSize: '0.7rem', letterSpacing: '0.2em', marginTop: 4, fontFamily: 'var(--barlow)', fontWeight: 700 }}>
              HAUT DU CORPS · GENOU PROTÉGÉ
            </p>
          </div>

          {/* Streak */}
          <div style={{ textAlign: 'right' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 6, justifyContent: 'flex-end' }}>
              <span className="fire" style={{ fontSize: '1.4rem' }}>🔥</span>
              <span style={{
                fontFamily: 'var(--bebas)',
                fontSize: '2rem',
                color: streak > 0 ? 'var(--orange)' : 'var(--muted)',
                letterSpacing: '0.05em'
              }}>{streak}</span>
            </div>
            <div style={{ color: 'var(--muted)', fontSize: '0.6rem', fontFamily: 'var(--barlow)', fontWeight: 700, letterSpacing: '0.1em' }}>
              STREAK
            </div>
          </div>
        </div>
      </div>

      {/* ── Week progression pills ── */}
      <div style={{ padding: '20px 20px 0' }}>
        <div style={{
          background: `${W.color}12`,
          border: `1px solid ${W.color}25`,
          borderRadius: 14,
          padding: '14px 16px',
          display: 'flex',
          alignItems: 'center',
          gap: 12
        }}>
          <div style={{
            width: 42,
            height: 42,
            borderRadius: 12,
            background: `${W.color}20`,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            fontSize: '1.3rem',
            flexShrink: 0
          }}>{W.emoji}</div>
          <div style={{ flex: 1 }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
              <span style={{
                color: W.color,
                fontFamily: 'var(--barlow)',
                fontWeight: 900,
                fontSize: '0.75rem',
                letterSpacing: '0.15em'
              }}>SEMAINE {week} — {W.tag}</span>
              <div style={{ display: 'flex', gap: 5 }}>
                {WEEKS.map((w, i) => <WeekDot key={i} active={i < week} color={W.color}/>)}
              </div>
            </div>
            <div style={{ color: 'var(--muted)', fontSize: '0.78rem', marginTop: 3 }}>{W.tip}</div>
          </div>
          <div style={{ textAlign: 'right', flexShrink: 0 }}>
            <span style={{
              fontFamily: 'var(--bebas)',
              fontSize: '1.6rem',
              color: W.color,
              letterSpacing: '0.05em',
              lineHeight: 1
            }}>{W.sets}×{W.reps.split('-')[0]}</span>
          </div>
        </div>
      </div>

      {/* ── Today CTA ── */}
      {!isRestDay && (
        <div style={{ padding: '20px 20px 0' }}>
          <div style={{ marginBottom: 10, display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <span className="section-label" style={{ margin: 0 }}>AUJOURD'HUI</span>
            <span style={{ color: 'var(--muted)', fontSize: '0.78rem' }}>
              {format(new Date(), 'EEEE d MMMM', { locale: fr })}
            </span>
          </div>
          <motion.button
            whileTap={{ scale: 0.98 }}
            onClick={() => navigate(`/workout/${todayIdx}`)}
            style={{
              width: '100%',
              background: DAYS[todayIdx].gradient,
              border: 'none',
              borderRadius: 16,
              padding: '22px 24px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              cursor: 'pointer',
              boxShadow: `0 8px 30px ${DAYS[todayIdx].color}30`
            }}
          >
            <div style={{ textAlign: 'left' }}>
              <div style={{
                fontFamily: 'var(--bebas)',
                fontSize: '2rem',
                color: 'white',
                letterSpacing: '0.05em',
                lineHeight: 1
              }}>
                {DAYS[todayIdx].icon} {DAYS[todayIdx].theme}
              </div>
              <div style={{ color: 'rgba(255,255,255,0.75)', fontSize: '0.85rem', marginTop: 4 }}>
                {DAYS[todayIdx].subtitle} · {DAYS[todayIdx].exercises.length} exercices
              </div>
            </div>
            <div style={{
              background: 'rgba(255,255,255,0.2)',
              borderRadius: 12,
              padding: '10px 16px',
              fontFamily: 'var(--barlow)',
              fontWeight: 900,
              fontSize: '0.85rem',
              letterSpacing: '0.1em',
              color: 'white',
              textTransform: 'uppercase'
            }}>GO →</div>
          </motion.button>
        </div>
      )}

      {isRestDay && (
        <div style={{ padding: '20px 20px 0' }}>
          <div style={{
            background: 'var(--s2)',
            border: '1px solid var(--border)',
            borderRadius: 16,
            padding: '24px',
            textAlign: 'center'
          }}>
            <div style={{ fontSize: '2.5rem', marginBottom: 8 }}>💤</div>
            <div style={{
              fontFamily: 'var(--barlow)',
              fontWeight: 900,
              fontSize: '1.1rem',
              letterSpacing: '0.1em',
              color: 'var(--muted)'
            }}>JOUR DE REPOS</div>
            <div style={{ color: 'var(--muted)', fontSize: '0.85rem', marginTop: 6 }}>
              Le muscle se construit pendant la récupération.
            </div>
          </div>
        </div>
      )}

      {/* ── Knee warning ── */}
      <div style={{ padding: '16px 20px 0' }}>
        <div style={{
          background: 'var(--s2)',
          border: '1px solid var(--border)',
          borderRadius: 12,
          padding: '12px 14px',
          display: 'flex',
          gap: 10,
          alignItems: 'flex-start'
        }}>
          <span style={{ fontSize: '1rem', flexShrink: 0 }}>⚠️</span>
          <div>
            <span style={{
              color: 'var(--red)',
              fontFamily: 'var(--barlow)',
              fontWeight: 700,
              fontSize: '0.7rem',
              letterSpacing: '0.12em',
              display: 'block',
              marginBottom: 3
            }}>GENOU DROIT PROTÉGÉ</span>
            <span style={{ color: 'var(--muted)', fontSize: '0.78rem', lineHeight: 1.4 }}>
              Anse de seau ménisque médial. Zéro squat / fente / leg press. Ciseaux : mouvement contrôlé uniquement.
            </span>
          </div>
        </div>
      </div>

      {/* ── Programme semaine ── */}
      <div style={{ padding: '24px 20px 0' }}>
        <div className="section-label">PROGRAMME SEMAINE</div>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
          {DAYS.map((day) => (
            <DayCard
              key={day.id}
              day={day}
              isToday={day.id === todayIdx}
              week={W}
              onPress={() => navigate(`/workout/${day.id}`)}
            />
          ))}
        </div>
      </div>

      {/* ── Stats quick ── */}
      <div style={{ padding: '24px 20px 0' }}>
        <div className="section-label">STATS</div>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10 }}>
          {[
            { label: 'STREAK MAX', value: longestStreak, unit: 'jours', color: 'var(--orange)' },
            { label: 'STREAK ACTUEL', value: streak, unit: 'jours', color: 'var(--yellow)' }
          ].map(({ label, value, unit, color }) => (
            <div key={label} style={{
              background: 'var(--s2)',
              border: '1px solid var(--border)',
              borderRadius: 14,
              padding: '16px'
            }}>
              <div style={{ color: 'var(--muted)', fontSize: '0.65rem', fontFamily: 'var(--barlow)', fontWeight: 700, letterSpacing: '0.1em', marginBottom: 8 }}>
                {label}
              </div>
              <div style={{ fontFamily: 'var(--bebas)', fontSize: '2.2rem', color, lineHeight: 1 }}>
                {value}
              </div>
              <div style={{ color: 'var(--muted)', fontSize: '0.7rem', marginTop: 2 }}>{unit}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
