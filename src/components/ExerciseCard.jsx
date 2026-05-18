import { useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import { useExerciseGif } from '../hooks/useExerciseGif'
import { useStore } from '../store/useStore'

function SetButton({ index, done, color, onClick }) {
  return (
    <button
      className={`set-btn${done ? ' done' : ''}`}
      style={done ? { background: color } : {}}
      onClick={(e) => { e.stopPropagation(); onClick(index + 1) }}
    >
      {done ? (
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
          <polyline points="20 6 9 17 4 12"/>
        </svg>
      ) : (
        <>
          <span style={{ fontSize: '0.9rem', fontFamily: 'var(--barlow)', fontWeight: 900 }}>{index + 1}</span>
          <span style={{ fontSize: '0.55rem', letterSpacing: '0.1em' }}>SÉRIE</span>
        </>
      )}
    </button>
  )
}

export default function ExerciseCard({ exercise, totalSets, dayColor, onSetTick }) {
  const navigate = useNavigate()
  const { gifUrl } = useExerciseGif(exercise)
  const doneSets = useStore((s) => s.getSets(exercise.id))
  const pct = Math.min(doneSets / totalSets, 1)
  const isComplete = doneSets >= totalSets

  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      className="card card-hover"
      style={{
        borderColor: isComplete ? `${dayColor}35` : 'var(--border)',
        cursor: 'pointer'
      }}
      onClick={() => navigate(`/exercise/${exercise.id}`)}
    >
      {/* Top row: GIF + info */}
      <div style={{ display: 'flex', gap: 14, padding: '14px 14px 10px' }}>
        {/* GIF thumbnail */}
        <div style={{
          width: 82,
          height: 66,
          borderRadius: 10,
          background: 'var(--s1)',
          overflow: 'hidden',
          flexShrink: 0,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          position: 'relative'
        }}>
          {gifUrl ? (
            <img
              src={gifUrl}
              alt={exercise.name}
              style={{ width: '100%', height: '100%', objectFit: 'cover' }}
              loading="lazy"
            />
          ) : (
            <div style={{
              width: '100%',
              height: '100%',
              background: 'var(--s3)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontSize: '1.6rem'
            }}>🏋️</div>
          )}
          {isComplete && (
            <div style={{
              position: 'absolute',
              inset: 0,
              background: `${dayColor}CC`,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center'
            }}>
              <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
                <polyline points="20 6 9 17 4 12"/>
              </svg>
            </div>
          )}
        </div>

        {/* Name + meta */}
        <div style={{ flex: 1, minWidth: 0 }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: 8 }}>
            <span style={{
              fontFamily: 'var(--barlow)',
              fontWeight: 900,
              fontSize: '0.95rem',
              lineHeight: 1.25,
              letterSpacing: 0.3
            }}>
              {exercise.name}
            </span>
            <span style={{
              color: isComplete ? dayColor : 'var(--muted)',
              fontSize: '0.8rem',
              fontWeight: 600,
              flexShrink: 0,
              fontFamily: 'var(--barlow)',
              fontWeight: 700
            }}>
              {doneSets}/{totalSets}
            </span>
          </div>
          <div style={{ color: 'var(--muted)', fontSize: '0.72rem', marginTop: 3 }}>
            {exercise.equipment}
          </div>
          <div style={{ display: 'flex', gap: 6, marginTop: 6, flexWrap: 'wrap' }}>
            {exercise.muscles.slice(0, 2).map((m) => (
              <span key={m} style={{
                background: 'var(--s3)',
                color: 'var(--muted)',
                fontSize: '0.65rem',
                padding: '2px 7px',
                borderRadius: 6,
                fontFamily: 'var(--barlow)',
                fontWeight: 700,
                letterSpacing: '0.05em'
              }}>{m}</span>
            ))}
          </div>
          {/* Progress bar */}
          <div className="progress-track" style={{ marginTop: 8 }}>
            <div className="progress-fill" style={{
              width: `${pct * 100}%`,
              background: isComplete ? dayColor : 'var(--orange)'
            }}/>
          </div>
        </div>
      </div>

      {/* Sets row */}
      <div style={{
        padding: '0 14px 14px',
        display: 'flex',
        alignItems: 'center',
        gap: 10
      }}
        onClick={(e) => e.stopPropagation()}
      >
        <span style={{
          color: 'var(--muted)',
          fontSize: '0.65rem',
          fontFamily: 'var(--barlow)',
          fontWeight: 700,
          letterSpacing: '0.15em',
          minWidth: 46,
          textTransform: 'uppercase'
        }}>SÉRIES</span>
        <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
          {Array.from({ length: totalSets }, (_, i) => (
            <SetButton
              key={i}
              index={i}
              done={i < doneSets}
              color={dayColor}
              onClick={(n) => onSetTick(exercise.id, n)}
            />
          ))}
        </div>
      </div>
    </motion.div>
  )
}
