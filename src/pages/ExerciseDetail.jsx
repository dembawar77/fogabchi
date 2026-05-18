import { useParams, useNavigate, useSearchParams } from 'react-router-dom'
import { motion } from 'framer-motion'
import { useState } from 'react'
import { EXERCISES } from '../data/exercises'
import { DAYS, WEEKS } from '../data/program'
import { useStore } from '../store/useStore'
import { useExerciseGif } from '../hooks/useExerciseGif'
import { useRestTimer } from '../hooks/useRestTimer'
import RestTimer from '../components/RestTimer'

const BackIcon = () => (
  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
    <polyline points="15 18 9 12 15 6"/>
  </svg>
)
const VideoIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <polygon points="5 3 19 12 5 21 5 3"/>
  </svg>
)

export default function ExerciseDetail() {
  const { exerciseId } = useParams()
  const [searchParams] = useSearchParams()
  const navigate = useNavigate()
  const dayIdParam = searchParams.get('day')
  const day = dayIdParam !== null ? DAYS[parseInt(dayIdParam)] : null

  const exercise = EXERCISES[exerciseId]
  const { gifUrl, loading } = useExerciseGif(exercise)
  const { week, getSets, tickSet } = useStore()
  const W = WEEKS[week - 1]
  const timer = useRestTimer()
  const [showVideo, setShowVideo] = useState(false)
  const [prInput, setPrInput] = useState('')
  const { updatePR, prs } = useStore()

  if (!exercise) return <div style={{ padding: 20 }}>Exercice introuvable.</div>

  const doneSets = getSets(exercise.id)
  const color = day?.color || 'var(--orange)'
  const pr = prs[exercise.id]

  const handleTick = (n) => {
    const prev = useStore.getState().getSets(exercise.id)
    tickSet(exercise.id, n)
    if (n > prev) timer.start(exercise.rest || 90)
  }

  // Prev / next in day
  const dayExercises = day?.exercises || []
  const ci = dayExercises.indexOf(exerciseId)
  const prevId = ci > 0 ? dayExercises[ci - 1] : null
  const nextId = ci < dayExercises.length - 1 ? dayExercises[ci + 1] : null

  return (
    <div className="page safe-top" style={{ padding: 0, paddingBottom: 120 }}>

      {/* ── GIF Hero ── */}
      <div style={{ position: 'relative', background: 'var(--s1)', width: '100%' }}>
        <button
          onClick={() => navigate(-1)}
          style={{
            position: 'absolute', top: 16, left: 16, zIndex: 10,
            background: 'rgba(0,0,0,0.6)', border: 'none', borderRadius: 10,
            color: 'var(--white)', padding: '8px 12px', display: 'flex', alignItems: 'center', gap: 6,
            backdropFilter: 'blur(10px)', fontSize: '0.85rem', fontFamily: 'var(--dm)'
          }}
        >
          <BackIcon/> Retour
        </button>

        {loading ? (
          <div className="skeleton" style={{ width: '100%', aspectRatio: '4/3' }}/>
        ) : gifUrl ? (
          <img
            src={gifUrl}
            alt={exercise.name}
            style={{ width: '100%', aspectRatio: '4/3', objectFit: 'cover', display: 'block' }}
          />
        ) : (
          <div style={{
            width: '100%', aspectRatio: '4/3',
            background: 'var(--s2)',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            fontSize: '4rem'
          }}>🏋️</div>
        )}

        {/* Overlay gradient */}
        <div style={{
          position: 'absolute', bottom: 0, left: 0, right: 0,
          height: 80,
          background: 'linear-gradient(transparent, var(--bg))'
        }}/>
      </div>

      {/* ── Name + meta ── */}
      <div style={{ padding: '16px 20px 0' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
          <div style={{ flex: 1 }}>
            <h2 style={{
              fontFamily: 'var(--barlow)',
              fontWeight: 900,
              fontSize: '1.4rem',
              letterSpacing: 0.3,
              lineHeight: 1.2,
              margin: '0 0 6px'
            }}>{exercise.name}</h2>
            <div style={{ color: 'var(--muted)', fontSize: '0.78rem' }}>{exercise.equipment}</div>
          </div>
          <div style={{ textAlign: 'right', flexShrink: 0 }}>
            <div style={{
              fontFamily: 'var(--bebas)',
              fontSize: '1.8rem',
              color,
              letterSpacing: '0.05em',
              lineHeight: 1
            }}>{W.sets}×{W.reps}</div>
            <div style={{ color: 'var(--muted)', fontSize: '0.65rem', fontFamily: 'var(--barlow)', fontWeight: 700 }}>SÉRIES×REPS</div>
          </div>
        </div>

        {/* Muscle tags */}
        <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap', marginTop: 12 }}>
          {exercise.muscles.map((m) => (
            <span key={m} style={{
              background: 'var(--s2)', border: '1px solid var(--border)',
              borderRadius: 8, padding: '4px 10px',
              fontSize: '0.7rem', color: 'var(--muted)',
              fontFamily: 'var(--barlow)', fontWeight: 700, letterSpacing: '0.05em'
            }}>{m}</span>
          ))}
          <span style={{
            background: `${color}15`, border: `1px solid ${color}30`,
            borderRadius: 8, padding: '4px 10px',
            fontSize: '0.7rem', color,
            fontFamily: 'var(--barlow)', fontWeight: 700, letterSpacing: '0.05em'
          }}>{exercise.category}</span>
        </div>
      </div>

      {/* ── Technique steps ── */}
      <div style={{ padding: '20px 20px 0' }}>
        <div className="section-label">TECHNIQUE</div>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
          {exercise.steps.map((step, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: i * 0.08 }}
              style={{ display: 'flex', gap: 12, alignItems: 'flex-start' }}
            >
              <div style={{
                width: 28, height: 28, borderRadius: 8,
                background: `${color}18`, color,
                fontFamily: 'var(--bebas)', fontSize: '1rem',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                flexShrink: 0, marginTop: 1
              }}>{i + 1}</div>
              <p style={{ margin: 0, fontSize: '0.875rem', lineHeight: 1.6, color: '#CCC', flex: 1 }}>{step}</p>
            </motion.div>
          ))}
        </div>
      </div>

      {/* ── Coach tip ── */}
      <div style={{ padding: '16px 20px 0' }}>
        <div style={{
          background: 'rgba(255,184,0,0.07)',
          border: '1px solid rgba(255,184,0,0.18)',
          borderRadius: 12,
          padding: '14px 16px',
          display: 'flex',
          gap: 10,
          alignItems: 'flex-start'
        }}>
          <span style={{ fontSize: '1rem', flexShrink: 0 }}>💡</span>
          <div>
            <span style={{ color: '#FFB800', fontFamily: 'var(--barlow)', fontWeight: 700, fontSize: '0.65rem', letterSpacing: '0.15em', display: 'block', marginBottom: 4 }}>CONSEIL COACH</span>
            <p style={{ margin: 0, color: '#CCC', fontSize: '0.875rem', lineHeight: 1.55 }}>{exercise.tip}</p>
          </div>
        </div>
      </div>

      {/* ── YouTube video button ── */}
      {exercise.youtubeId && (
        <div style={{ padding: '16px 20px 0' }}>
          {!showVideo ? (
            <button
              onClick={() => setShowVideo(true)}
              style={{
                width: '100%',
                background: 'var(--s2)',
                border: '1px solid var(--border)',
                borderRadius: 12,
                padding: '14px 18px',
                display: 'flex',
                alignItems: 'center',
                gap: 12,
                color: 'var(--white)',
                fontFamily: 'var(--dm)',
                fontSize: '0.875rem',
                transition: 'border-color 0.15s',
                cursor: 'pointer'
              }}
            >
              <div style={{
                width: 36, height: 36, borderRadius: 10,
                background: '#FF0000', display: 'flex',
                alignItems: 'center', justifyContent: 'center', flexShrink: 0
              }}>
                <VideoIcon/>
              </div>
              <span>Voir la démonstration vidéo</span>
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="var(--muted)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ marginLeft: 'auto' }}>
                <polyline points="9 18 15 12 9 6"/>
              </svg>
            </button>
          ) : (
            <div style={{ borderRadius: 12, overflow: 'hidden', aspectRatio: '16/9' }}>
              <iframe
                width="100%"
                height="100%"
                src={`https://www.youtube.com/embed/${exercise.youtubeId}?autoplay=1&rel=0`}
                frameBorder="0"
                allow="autoplay; encrypted-media"
                allowFullScreen
                style={{ display: 'block' }}
              />
            </div>
          )}
        </div>
      )}

      {/* ── Set tracker ── */}
      <div style={{ padding: '20px 20px 0' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 12 }}>
          <div className="section-label" style={{ margin: 0 }}>SUIVI DES SÉRIES</div>
          <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
            <div style={{
              width: 8, height: 8, borderRadius: '50%',
              background: doneSets >= W.sets ? color : 'var(--muted)'
            }}/>
            <span style={{ color: 'var(--muted)', fontSize: '0.78rem', fontFamily: 'var(--barlow)', fontWeight: 700 }}>
              {doneSets}/{W.sets}
            </span>
          </div>
        </div>
        <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap' }}>
          {Array.from({ length: W.sets }, (_, i) => {
            const done = i < doneSets
            return (
              <motion.button
                key={i}
                className={`set-btn${done ? ' done' : ''}`}
                style={done ? { background: color, borderColor: color } : {}}
                onClick={() => handleTick(i + 1)}
                whileTap={{ scale: 0.88 }}
              >
                {done ? (
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
                    <polyline points="20 6 9 17 4 12"/>
                  </svg>
                ) : (
                  <>
                    <span style={{ fontFamily: 'var(--bebas)', fontSize: '1.1rem' }}>{i + 1}</span>
                    <span style={{ fontSize: '0.55rem', letterSpacing: '0.08em' }}>SÉRIE</span>
                  </>
                )}
              </motion.button>
            )
          })}
        </div>
        {doneSets >= W.sets && (
          <motion.div
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            style={{ marginTop: 14, display: 'flex', alignItems: 'center', gap: 8, color }}
          >
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
              <polyline points="20 6 9 17 4 12"/>
            </svg>
            <span style={{ fontFamily: 'var(--barlow)', fontWeight: 700, fontSize: '0.85rem', letterSpacing: '0.05em' }}>
              Exercice terminé !
            </span>
          </motion.div>
        )}
      </div>

      {/* ── PR tracker ── */}
      <div style={{ padding: '20px 20px 0' }}>
        <div className="section-label">RECORD PERSONNEL (PR)</div>
        <div style={{ display: 'flex', gap: 10, alignItems: 'center' }}>
          <input
            type="number"
            placeholder="Poids (kg)"
            value={prInput}
            onChange={(e) => setPrInput(e.target.value)}
            style={{ flex: 1, maxWidth: 150 }}
          />
          <button
            onClick={() => {
              if (prInput) { updatePR(exercise.id, parseFloat(prInput), W.reps); setPrInput('') }
            }}
            style={{
              background: color, border: 'none', borderRadius: 10,
              color: '#fff', fontFamily: 'var(--barlow)', fontWeight: 900,
              fontSize: '0.85rem', letterSpacing: '0.08em', padding: '12px 18px',
              cursor: 'pointer', textTransform: 'uppercase', flexShrink: 0
            }}
          >
            SAVE PR
          </button>
          {pr && (
            <div style={{ textAlign: 'right', flexShrink: 0 }}>
              <div style={{ fontFamily: 'var(--bebas)', fontSize: '1.4rem', color, lineHeight: 1 }}>
                {pr.weight}kg
              </div>
              <div style={{ color: 'var(--muted)', fontSize: '0.65rem' }}>{pr.date}</div>
            </div>
          )}
        </div>
      </div>

      {/* ── Prev / Next navigation ── */}
      {(prevId || nextId) && (
        <div style={{ padding: '20px 20px 0', display: 'flex', gap: 10 }}>
          {prevId && (
            <button
              onClick={() => navigate(`/exercise/${prevId}${dayIdParam ? `?day=${dayIdParam}` : ''}`)}
              style={{
                flex: 1, background: 'var(--s2)', border: '1px solid var(--border)',
                borderRadius: 12, padding: '12px', color: 'var(--muted)',
                fontFamily: 'var(--dm)', fontSize: '0.8rem', cursor: 'pointer', textAlign: 'left'
              }}
            >
              ← {EXERCISES[prevId]?.name.split(' ').slice(0, 2).join(' ')}
            </button>
          )}
          {nextId && (
            <button
              onClick={() => navigate(`/exercise/${nextId}${dayIdParam ? `?day=${dayIdParam}` : ''}`)}
              style={{
                flex: 1, background: `${color}15`, border: `1px solid ${color}40`,
                borderRadius: 12, padding: '12px', color,
                fontFamily: 'var(--dm)', fontWeight: 600, fontSize: '0.8rem',
                cursor: 'pointer', textAlign: 'right'
              }}
            >
              {EXERCISES[nextId]?.name.split(' ').slice(0, 2).join(' ')} →
            </button>
          )}
        </div>
      )}

      <RestTimer
        seconds={timer.seconds}
        total={timer.total}
        active={timer.active}
        onSkip={timer.skip}
      />
    </div>
  )
}
