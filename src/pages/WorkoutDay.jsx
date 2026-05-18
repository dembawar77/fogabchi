import { useParams, useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import { useState, useEffect } from 'react'
import { useStore } from '../store/useStore'
import { DAYS, WEEKS } from '../data/program'
import { EXERCISES } from '../data/exercises'
import ExerciseCard from '../components/ExerciseCard'
import RestTimer from '../components/RestTimer'
import { useRestTimer } from '../hooks/useRestTimer'
import { useWakeLock } from '../hooks/useWakeLock'

const BackIcon = () => (
  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
    <polyline points="15 18 9 12 15 6"/>
  </svg>
)

export default function WorkoutDay() {
  const { dayId } = useParams()
  const navigate = useNavigate()
  const day = DAYS[parseInt(dayId)]
  const { week, tickSet, getDayProgress } = useStore()
  const W = WEEKS[week - 1]
  const timer = useRestTimer()
  const { acquire, release } = useWakeLock()

  useEffect(() => {
    acquire() // Keep screen on during workout
    return () => release()
  }, [])

  if (!day) return <div style={{ padding: 20, color: 'var(--muted)' }}>Jour introuvable.</div>

  const exercises = day.exercises.map((id) => EXERCISES[id]).filter(Boolean)
  const progress = getDayProgress(day.id, day.exercises, W.sets)
  const isComplete = progress >= 1

  const handleSetTick = (exerciseId, setNum) => {
    const ex = EXERCISES[exerciseId]
    const prevDone = useStore.getState().getSets(exerciseId)
    tickSet(exerciseId, setNum)
    if (setNum > prevDone) {
      timer.start(ex?.rest || 90)
    }
  }

  return (
    <div className="page safe-top" style={{ padding: '0 0 120px' }}>

      {/* ── Header ── */}
      <div style={{
        background: `${day.color}10`,
        borderBottom: `1px solid ${day.color}18`,
        padding: '16px 20px 20px'
      }}>
        <button
          onClick={() => navigate(-1)}
          style={{ background: 'none', color: 'var(--muted)', display: 'flex', alignItems: 'center', gap: 6, marginBottom: 14, padding: 0, fontSize: '0.85rem', fontFamily: 'var(--dm)' }}
        >
          <BackIcon/> Retour
        </button>

        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
              <span style={{ fontSize: '2rem' }}>{day.icon}</span>
              <div>
                <h2 style={{
                  fontFamily: 'var(--bebas)',
                  fontSize: '2.2rem',
                  letterSpacing: '0.05em',
                  color: 'var(--white)',
                  margin: 0,
                  lineHeight: 1
                }}>{day.theme}</h2>
                <p style={{ color: 'var(--muted)', fontSize: '0.82rem', margin: '4px 0 0' }}>{day.subtitle}</p>
              </div>
            </div>

            {/* Week badge */}
            <div style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: 6,
              marginTop: 12,
              background: `${W.color}15`,
              border: `1px solid ${W.color}30`,
              borderRadius: 20,
              padding: '5px 12px'
            }}>
              <div style={{ width: 6, height: 6, borderRadius: '50%', background: W.color }}/>
              <span style={{ color: W.color, fontFamily: 'var(--barlow)', fontWeight: 700, fontSize: '0.7rem', letterSpacing: '0.12em' }}>
                S{week} {W.tag} · {W.sets}×{W.reps}
              </span>
            </div>
          </div>

          {/* Progress ring */}
          <div style={{ flexShrink: 0 }}>
            <svg width="60" height="60" viewBox="0 0 60 60">
              <circle cx="30" cy="30" r="24" fill="none" stroke="var(--s3)" strokeWidth="4"/>
              <motion.circle
                cx="30" cy="30" r="24"
                fill="none"
                stroke={day.color}
                strokeWidth="4"
                strokeLinecap="round"
                strokeDasharray={2 * Math.PI * 24}
                animate={{ strokeDashoffset: 2 * Math.PI * 24 * (1 - progress) }}
                transform="rotate(-90 30 30)"
                transition={{ duration: 0.5 }}
              />
              <text x="30" y="35" textAnchor="middle" fill="var(--white)" fontSize="14" fontFamily="var(--bebas)">
                {Math.round(progress * 100)}%
              </text>
            </svg>
          </div>
        </div>

        {/* Warmup */}
        <div style={{
          background: 'rgba(255,184,0,0.08)',
          border: '1px solid rgba(255,184,0,0.18)',
          borderRadius: 10,
          padding: '10px 14px',
          marginTop: 14
        }}>
          <span style={{ color: '#FFB800', fontFamily: 'var(--barlow)', fontWeight: 700, fontSize: '0.65rem', letterSpacing: '0.15em' }}>⚡ ÉCHAUFFEMENT </span>
          <span style={{ color: 'var(--muted)', fontSize: '0.78rem' }}>{day.warmup}</span>
        </div>
      </div>

      {/* ── Exercise list ── */}
      <div style={{ padding: '16px 16px 0', display: 'flex', flexDirection: 'column', gap: 12 }}>
        {exercises.map((ex, i) => (
          <motion.div
            key={ex.id}
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.06 }}
          >
            <ExerciseCard
              exercise={ex}
              totalSets={W.sets}
              dayColor={day.color}
              onSetTick={handleSetTick}
            />
          </motion.div>
        ))}
      </div>

      {/* ── Completion banner ── */}
      {isComplete && (
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          style={{
            margin: '20px 16px 0',
            background: `${day.color}15`,
            border: `1px solid ${day.color}40`,
            borderRadius: 18,
            padding: '28px',
            textAlign: 'center'
          }}
        >
          <div style={{ fontSize: '3rem', marginBottom: 10 }}>🎯</div>
          <div style={{
            fontFamily: 'var(--bebas)',
            fontSize: '2rem',
            color: day.color,
            letterSpacing: '0.1em'
          }}>SÉANCE TERMINÉE</div>
          <div style={{ color: 'var(--muted)', fontSize: '0.9rem', marginTop: 6, marginBottom: 18 }}>
            Excellent travail. {day.cooldown}
          </div>
          <button
            onClick={() => navigate('/')}
            className="btn-primary"
            style={{ background: day.color }}
          >
            RETOUR AU DASHBOARD
          </button>
        </motion.div>
      )}

      {/* ── Rest timer overlay ── */}
      <RestTimer
        seconds={timer.seconds}
        total={timer.total}
        active={timer.active}
        onSkip={timer.skip}
      />
    </div>
  )
}
