import { useStore } from '../store/useStore'
import { EXERCISES } from '../data/exercises'
import { AreaChart, Area, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid } from 'recharts'
import { format, subDays } from 'date-fns'
import { fr } from 'date-fns/locale'

const CustomTooltip = ({ active, payload, label }) => {
  if (active && payload && payload.length) {
    return (
      <div style={{
        background: 'var(--s2)', border: '1px solid var(--border)',
        borderRadius: 10, padding: '10px 14px', fontSize: '0.8rem'
      }}>
        <div style={{ color: 'var(--muted)', marginBottom: 4 }}>{label}</div>
        {payload.map((p, i) => (
          <div key={i} style={{ color: p.color, fontFamily: 'var(--barlow)', fontWeight: 700 }}>
            {p.name}: {p.value}
          </div>
        ))}
      </div>
    )
  }
  return null
}

export default function Progress() {
  const { streak, longestStreak, prs, weightLog, sets, week } = useStore()

  // Build last 14 days of set data
  const chartData = Array.from({ length: 14 }, (_, i) => {
    const d = subDays(new Date(), 13 - i)
    const dStr = d.toISOString().split('T')[0]
    const daySets = Object.entries(sets)
      .filter(([k]) => k.startsWith(dStr))
      .reduce((acc, [, v]) => acc + v, 0)
    return {
      date: format(d, 'd MMM', { locale: fr }),
      sets: daySets
    }
  })

  // Weight chart
  const weightData = weightLog.slice(-14).map((e) => ({
    date: format(new Date(e.date), 'd MMM', { locale: fr }),
    kg: e.weight
  }))

  // Top PRs
  const topPRs = Object.entries(prs)
    .map(([id, pr]) => ({ ...pr, name: EXERCISES[id]?.name || id }))
    .sort((a, b) => b.weight - a.weight)
    .slice(0, 8)

  return (
    <div className="page safe-top" style={{ padding: '20px 20px 110px' }}>

      <h2 style={{
        fontFamily: 'var(--bebas)',
        fontSize: '2rem',
        letterSpacing: '0.05em',
        marginBottom: 4
      }}>
        <span style={{ color: 'var(--white)' }}>MES </span>
        <span style={{ color: 'var(--orange)' }}>STATS</span>
      </h2>
      <p style={{ color: 'var(--muted)', fontSize: '0.8rem', marginBottom: 24 }}>
        Semaine {week} · Cycle en cours
      </p>

      {/* ── Quick stats ── */}
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10, marginBottom: 28 }}>
        {[
          { label: 'STREAK', value: streak, unit: 'jours', color: 'var(--orange)', emoji: '🔥' },
          { label: 'RECORD STREAK', value: longestStreak, unit: 'jours', color: 'var(--yellow)', emoji: '⚡' },
          { label: 'TOTAL SÉRIES', value: Object.values(sets).reduce((a, b) => a + b, 0), unit: 'toutes séances', color: 'var(--red)', emoji: '💪' },
          { label: 'EXERCICES TRACKÉS', value: Object.keys(prs).length, unit: 'PRs enregistrés', color: 'var(--muted)', emoji: '🎯' }
        ].map(({ label, value, unit, color, emoji }) => (
          <div key={label} style={{
            background: 'var(--s2)',
            border: '1px solid var(--border)',
            borderRadius: 14,
            padding: '16px'
          }}>
            <div style={{ color: 'var(--muted)', fontSize: '0.6rem', fontFamily: 'var(--barlow)', fontWeight: 700, letterSpacing: '0.12em', marginBottom: 8 }}>
              {emoji} {label}
            </div>
            <div style={{ fontFamily: 'var(--bebas)', fontSize: '2rem', color, lineHeight: 1 }}>
              {value}
            </div>
            <div style={{ color: 'var(--muted)', fontSize: '0.68rem', marginTop: 3 }}>{unit}</div>
          </div>
        ))}
      </div>

      {/* ── Volume chart ── */}
      <div style={{ marginBottom: 28 }}>
        <div className="section-label">VOLUME (14 DERNIERS JOURS)</div>
        <div style={{
          background: 'var(--s2)',
          border: '1px solid var(--border)',
          borderRadius: 14,
          padding: '16px'
        }}>
          {chartData.some(d => d.sets > 0) ? (
            <ResponsiveContainer width="100%" height={160}>
              <AreaChart data={chartData} margin={{ top: 5, right: 5, left: -20, bottom: 0 }}>
                <defs>
                  <linearGradient id="setsGrad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#FF5500" stopOpacity={0.4}/>
                    <stop offset="95%" stopColor="#FF5500" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="var(--s3)"/>
                <XAxis dataKey="date" tick={{ fontSize: 10 }} stroke="var(--s3)"/>
                <YAxis tick={{ fontSize: 10 }} stroke="var(--s3)"/>
                <Tooltip content={<CustomTooltip/>}/>
                <Area
                  type="monotone"
                  dataKey="sets"
                  name="Séries"
                  stroke="var(--orange)"
                  strokeWidth={2.5}
                  fill="url(#setsGrad)"
                  dot={{ fill: 'var(--orange)', strokeWidth: 0, r: 3 }}
                  activeDot={{ r: 5, fill: 'var(--orange)' }}
                />
              </AreaChart>
            </ResponsiveContainer>
          ) : (
            <div style={{ textAlign: 'center', padding: '30px 0', color: 'var(--muted)', fontSize: '0.85rem' }}>
              Commence à t'entraîner pour voir tes stats ! 🔥
            </div>
          )}
        </div>
      </div>

      {/* ── Weight chart ── */}
      <div style={{ marginBottom: 28 }}>
        <div className="section-label">POIDS CORPOREL</div>
        <div style={{
          background: 'var(--s2)',
          border: '1px solid var(--border)',
          borderRadius: 14,
          padding: '16px'
        }}>
          {weightData.length >= 2 ? (
            <ResponsiveContainer width="100%" height={140}>
              <AreaChart data={weightData} margin={{ top: 5, right: 5, left: -20, bottom: 0 }}>
                <defs>
                  <linearGradient id="weightGrad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#E8001C" stopOpacity={0.35}/>
                    <stop offset="95%" stopColor="#E8001C" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="var(--s3)"/>
                <XAxis dataKey="date" tick={{ fontSize: 10 }} stroke="var(--s3)"/>
                <YAxis tick={{ fontSize: 10 }} stroke="var(--s3)" domain={['dataMin - 2', 'dataMax + 2']}/>
                <Tooltip content={<CustomTooltip/>}/>
                <Area
                  type="monotone"
                  dataKey="kg"
                  name="Poids (kg)"
                  stroke="var(--red)"
                  strokeWidth={2.5}
                  fill="url(#weightGrad)"
                  dot={{ fill: 'var(--red)', strokeWidth: 0, r: 3 }}
                />
              </AreaChart>
            </ResponsiveContainer>
          ) : (
            <div style={{ textAlign: 'center', padding: '30px 0', color: 'var(--muted)', fontSize: '0.85rem' }}>
              Ajoute ton poids dans Réglages pour tracker l'évolution.
            </div>
          )}
        </div>
      </div>

      {/* ── Personal Records ── */}
      {topPRs.length > 0 && (
        <div>
          <div className="section-label">RECORDS PERSONNELS (PRs)</div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
            {topPRs.map((pr, i) => (
              <div key={pr.name} style={{
                background: 'var(--s2)',
                border: '1px solid var(--border)',
                borderRadius: 12,
                padding: '14px 16px',
                display: 'flex',
                alignItems: 'center',
                gap: 14
              }}>
                <span style={{
                  fontFamily: 'var(--bebas)',
                  fontSize: '1.4rem',
                  color: i === 0 ? 'var(--yellow)' : i === 1 ? 'var(--muted)' : 'var(--muted)',
                  width: 28, flexShrink: 0
                }}>#{i + 1}</span>
                <div style={{ flex: 1, minWidth: 0 }}>
                  <div style={{ fontFamily: 'var(--barlow)', fontWeight: 700, fontSize: '0.875rem', lineHeight: 1.3 }}>
                    {pr.name}
                  </div>
                  <div style={{ color: 'var(--muted)', fontSize: '0.7rem' }}>{pr.date}</div>
                </div>
                <div style={{ textAlign: 'right', flexShrink: 0 }}>
                  <span style={{
                    fontFamily: 'var(--bebas)',
                    fontSize: '1.6rem',
                    color: 'var(--orange)',
                    letterSpacing: '0.05em'
                  }}>{pr.weight}kg</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  )
}
