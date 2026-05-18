import { motion, AnimatePresence } from 'framer-motion'

const R = 42
const CIRC = 2 * Math.PI * R

export default function RestTimer({ seconds, total, onSkip, active }) {
  const progress = total > 0 ? seconds / total : 0
  const dashOffset = CIRC * (1 - progress)
  const isLow = seconds <= 10
  const color = isLow ? 'var(--red)' : seconds <= 30 ? 'var(--orange)' : 'var(--yellow)'

  return (
    <AnimatePresence>
      {active && (
        <motion.div
          initial={{ opacity: 0, y: 20, scale: 0.9 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 10, scale: 0.95 }}
          transition={{ type: 'spring', stiffness: 400, damping: 30 }}
          style={{
            position: 'fixed',
            bottom: 100,
            left: '50%',
            transform: 'translateX(-50%)',
            zIndex: 200,
            width: 'calc(100% - 32px)',
            maxWidth: 448
          }}
        >
          <div style={{
            background: 'rgba(13,13,13,0.97)',
            backdropFilter: 'blur(20px)',
            border: `1px solid ${color}30`,
            borderRadius: 20,
            padding: '20px 24px',
            display: 'flex',
            alignItems: 'center',
            gap: 20,
            boxShadow: `0 8px 40px rgba(0,0,0,0.6), 0 0 20px ${color}20`
          }}>
            {/* SVG Ring */}
            <div style={{ flexShrink: 0 }}>
              <svg width="96" height="96" viewBox="0 0 96 96" className="timer-ring">
                <circle cx="48" cy="48" r={R} fill="none" stroke="var(--s3)" strokeWidth="6"/>
                <motion.circle
                  cx="48" cy="48" r={R}
                  fill="none"
                  stroke={color}
                  strokeWidth="6"
                  strokeLinecap="round"
                  strokeDasharray={CIRC}
                  strokeDashoffset={dashOffset}
                  transform="rotate(-90 48 48)"
                  animate={{ strokeDashoffset: dashOffset, stroke: color }}
                  transition={{ duration: 0.5, ease: 'linear' }}
                />
                {/* Glow dot */}
                <circle
                  cx={48 + R * Math.cos((-90 + (1 - progress) * 360) * Math.PI / 180)}
                  cy={48 + R * Math.sin((-90 + (1 - progress) * 360) * Math.PI / 180)}
                  r="5"
                  fill={color}
                  style={{ filter: `drop-shadow(0 0 6px ${color})` }}
                />
                <text
                  x="48" y="54"
                  textAnchor="middle"
                  fill="var(--white)"
                  fontSize="22"
                  fontWeight="900"
                  fontFamily="var(--bebas)"
                  letterSpacing="0.05em"
                >
                  {seconds}
                </text>
              </svg>
            </div>

            {/* Info */}
            <div style={{ flex: 1 }}>
              <div style={{
                fontFamily: 'var(--barlow)',
                fontWeight: 900,
                fontSize: '1.1rem',
                letterSpacing: '0.1em',
                color,
                textTransform: 'uppercase',
                marginBottom: 4
              }}>
                {isLow ? '⚡ PRESQUE FINI' : 'REPOS EN COURS'}
              </div>
              <div style={{ color: 'var(--muted)', fontSize: '0.8rem', marginBottom: 14 }}>
                Récupère avant la prochaine série
              </div>
              {/* Energy bar */}
              <div className="progress-track">
                <div
                  className="energy-bar progress-fill"
                  style={{ width: `${progress * 100}%` }}
                />
              </div>
            </div>

            {/* Skip button */}
            <button
              onClick={onSkip}
              style={{
                background: 'var(--s3)',
                border: '1px solid var(--border)',
                borderRadius: 12,
                color: 'var(--muted)',
                fontFamily: 'var(--barlow)',
                fontWeight: 700,
                fontSize: '0.75rem',
                letterSpacing: '0.1em',
                padding: '10px 14px',
                flexShrink: 0,
                textTransform: 'uppercase',
                transition: 'all 0.15s'
              }}
            >
              SKIP
            </button>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
