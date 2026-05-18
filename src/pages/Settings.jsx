import { useState } from 'react'
import { motion } from 'framer-motion'
import { useStore } from '../store/useStore'
import { WEEKS } from '../data/program'
import { useNotifications } from '../hooks/useNotifications'

const Toggle = ({ value, onChange, color = 'var(--orange)' }) => (
  <button
    onClick={() => onChange(!value)}
    style={{
      width: 48, height: 28, borderRadius: 14,
      background: value ? color : 'var(--s3)',
      border: 'none', position: 'relative',
      transition: 'background 0.2s', cursor: 'pointer', flexShrink: 0
    }}
  >
    <div style={{
      position: 'absolute',
      top: 4, left: value ? 24 : 4,
      width: 20, height: 20,
      borderRadius: '50%', background: '#fff',
      transition: 'left 0.2s',
      boxShadow: '0 1px 4px rgba(0,0,0,0.3)'
    }}/>
  </button>
)

const SettingRow = ({ label, sub, right, noBorder }) => (
  <div style={{
    display: 'flex', justifyContent: 'space-between', alignItems: 'center',
    padding: '14px 16px',
    borderBottom: noBorder ? 'none' : '1px solid var(--border)'
  }}>
    <div>
      <div style={{ fontSize: '0.9rem', fontWeight: 500 }}>{label}</div>
      {sub && <div style={{ color: 'var(--muted)', fontSize: '0.75rem', marginTop: 2 }}>{sub}</div>}
    </div>
    <div style={{ flexShrink: 0, marginLeft: 16 }}>{right}</div>
  </div>
)

const SectionTitle = ({ children }) => (
  <div className="section-label" style={{ padding: '20px 20px 8px' }}>{children}</div>
)

export default function Settings() {
  const {
    profile, setProfile,
    week, setWeek,
    notifEnabled, notifTime, setNotifEnabled, setNotifTime, notifDays, setNotifDays,
    restTimerSound, setRestTimerSound,
    vibration, setVibration,
    addWeight, weightLog, streak, sets, resetToday
  } = useStore()

  const { requestPermission, permission, sendTestNotif, isSupported } = useNotifications()
  const [weightInput, setWeightInput] = useState('')
  const [showConfirm, setShowConfirm] = useState(false)

  const lastWeight = weightLog.length > 0 ? weightLog[weightLog.length - 1].weight : null

  const DAY_LABELS = ['L', 'M', 'M', 'J', 'V', 'S', 'D']

  return (
    <div className="page safe-top" style={{ padding: '20px 0 110px' }}>

      <div style={{ padding: '0 20px 20px' }}>
        <h2 style={{
          fontFamily: 'var(--bebas)',
          fontSize: '2rem',
          letterSpacing: '0.05em'
        }}>
          <span style={{ color: 'var(--white)' }}>RÉ</span>
          <span style={{ color: 'var(--red)' }}>GLAGES</span>
        </h2>
      </div>

      {/* ── Profile ── */}
      <SectionTitle>PROFIL</SectionTitle>
      <div style={{ margin: '0 16px', background: 'var(--s2)', border: '1px solid var(--border)', borderRadius: 14, overflow: 'hidden' }}>
        <SettingRow
          label="Nom"
          right={
            <input
              type="text"
              value={profile.name}
              onChange={(e) => setProfile({ name: e.target.value })}
              style={{
                background: 'var(--s3)', border: '1px solid var(--border)',
                borderRadius: 8, color: 'var(--white)', padding: '6px 10px',
                fontSize: '0.875rem', fontFamily: 'var(--dm)', width: 130,
                textAlign: 'right', outline: 'none'
              }}
            />
          }
        />
        <SettingRow
          label="Poids actuel"
          sub={lastWeight ? `Dernière valeur : ${lastWeight} kg` : 'Pas encore renseigné'}
          noBorder
          right={
            <div style={{ display: 'flex', gap: 8, alignItems: 'center' }}>
              <input
                type="number"
                placeholder="kg"
                value={weightInput}
                onChange={(e) => setWeightInput(e.target.value)}
                style={{ width: 70, textAlign: 'right', padding: '6px 10px' }}
              />
              <button
                onClick={() => { if (weightInput) { addWeight(parseFloat(weightInput)); setWeightInput('') } }}
                style={{
                  background: 'var(--orange)', border: 'none', borderRadius: 8,
                  color: '#fff', fontFamily: 'var(--barlow)', fontWeight: 900,
                  fontSize: '0.75rem', letterSpacing: '0.05em', padding: '8px 12px',
                  cursor: 'pointer', textTransform: 'uppercase'
                }}
              >OK</button>
            </div>
          }
        />
      </div>

      {/* ── Semaine ── */}
      <SectionTitle>CYCLE DE PROGRESSION</SectionTitle>
      <div style={{ margin: '0 16px', display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10 }}>
        {WEEKS.map((w) => (
          <motion.button
            key={w.num}
            whileTap={{ scale: 0.96 }}
            onClick={() => setWeek(w.num)}
            style={{
              background: week === w.num ? `${w.color}18` : 'var(--s2)',
              border: `1.5px solid ${week === w.num ? w.color : 'var(--border)'}`,
              borderRadius: 14,
              padding: '14px',
              cursor: 'pointer',
              textAlign: 'left',
              transition: 'all 0.15s'
            }}
          >
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 6 }}>
              <span style={{ fontFamily: 'var(--bebas)', fontSize: '1.1rem', color: week === w.num ? w.color : 'var(--muted)' }}>
                S{w.num}
              </span>
              <span style={{ fontSize: '1rem' }}>{w.emoji}</span>
            </div>
            <div style={{
              fontFamily: 'var(--barlow)', fontWeight: 900,
              fontSize: '0.85rem', color: week === w.num ? w.color : 'var(--white)'
            }}>{w.tag}</div>
            <div style={{ color: 'var(--muted)', fontSize: '0.7rem', marginTop: 2 }}>
              {w.sets}×{w.reps}
            </div>
          </motion.button>
        ))}
      </div>

      {/* ── Notifications ── */}
      <SectionTitle>RAPPELS DE SÉANCE</SectionTitle>
      <div style={{ margin: '0 16px', background: 'var(--s2)', border: '1px solid var(--border)', borderRadius: 14, overflow: 'hidden' }}>
        {!isSupported ? (
          <div style={{ padding: '14px 16px', color: 'var(--muted)', fontSize: '0.85rem' }}>
            Notifications non supportées sur ce navigateur.
          </div>
        ) : (
          <>
            <SettingRow
              label="Activer les rappels"
              sub={permission === 'denied' ? '⚠️ Permission refusée — change dans les paramètres du navigateur' : `Permission: ${permission}`}
              right={
                <Toggle
                  value={notifEnabled}
                  onChange={async (v) => {
                    if (v && permission !== 'granted') {
                      await requestPermission()
                    } else {
                      setNotifEnabled(v)
                    }
                  }}
                  color="var(--orange)"
                />
              }
            />
            {notifEnabled && (
              <>
                <SettingRow
                  label="Heure du rappel"
                  right={
                    <input
                      type="time"
                      value={notifTime}
                      onChange={(e) => setNotifTime(e.target.value)}
                      style={{
                        background: 'var(--s3)', border: '1px solid var(--border)',
                        borderRadius: 8, color: 'var(--white)', padding: '6px 10px',
                        fontSize: '0.875rem', fontFamily: 'var(--dm)', outline: 'none'
                      }}
                    />
                  }
                />
                <div style={{ padding: '14px 16px', borderBottom: '1px solid var(--border)' }}>
                  <div style={{ fontSize: '0.9rem', marginBottom: 10 }}>Jours actifs</div>
                  <div style={{ display: 'flex', gap: 8 }}>
                    {DAY_LABELS.map((d, i) => {
                      const dayNum = i === 6 ? 0 : i + 1
                      const active = notifDays.includes(dayNum)
                      return (
                        <button
                          key={i}
                          onClick={() => {
                            setNotifDays(active
                              ? notifDays.filter((x) => x !== dayNum)
                              : [...notifDays, dayNum]
                            )
                          }}
                          style={{
                            width: 36, height: 36, borderRadius: '50%',
                            background: active ? 'var(--orange)' : 'var(--s3)',
                            border: 'none', color: active ? '#fff' : 'var(--muted)',
                            fontFamily: 'var(--barlow)', fontWeight: 700,
                            fontSize: '0.8rem', cursor: 'pointer',
                            transition: 'all 0.15s'
                          }}
                        >{d}</button>
                      )
                    })}
                  </div>
                </div>
                <div style={{ padding: '14px 16px' }}>
                  <button
                    onClick={sendTestNotif}
                    style={{
                      background: 'var(--s3)', border: '1px solid var(--border)',
                      borderRadius: 10, color: 'var(--muted)', padding: '10px 16px',
                      fontFamily: 'var(--dm)', fontSize: '0.85rem', cursor: 'pointer',
                      width: '100%'
                    }}
                  >
                    Tester la notification
                  </button>
                </div>
              </>
            )}
          </>
        )}
      </div>

      {/* ── App préférences ── */}
      <SectionTitle>EXPÉRIENCE</SectionTitle>
      <div style={{ margin: '0 16px', background: 'var(--s2)', border: '1px solid var(--border)', borderRadius: 14, overflow: 'hidden' }}>
        <SettingRow
          label="Son fin de repos"
          sub="Bip sonore quand le timer se termine"
          right={<Toggle value={restTimerSound} onChange={setRestTimerSound}/>}
        />
        <SettingRow
          label="Vibration"
          sub="Vibreur à la fin du repos"
          noBorder
          right={<Toggle value={vibration} onChange={setVibration}/>}
        />
      </div>

      {/* ── Danger zone ── */}
      <SectionTitle>DONNÉES</SectionTitle>
      <div style={{ margin: '0 16px', background: 'var(--s2)', border: '1px solid var(--border)', borderRadius: 14, overflow: 'hidden' }}>
        <SettingRow
          label="Reset séance du jour"
          sub="Remet à zéro tous les sets d'aujourd'hui"
          noBorder
          right={
            !showConfirm ? (
              <button
                onClick={() => setShowConfirm(true)}
                style={{
                  background: 'rgba(232,0,28,0.1)', border: '1px solid rgba(232,0,28,0.3)',
                  borderRadius: 8, color: 'var(--red)', fontFamily: 'var(--barlow)', fontWeight: 700,
                  fontSize: '0.75rem', letterSpacing: '0.08em', padding: '8px 12px',
                  cursor: 'pointer', textTransform: 'uppercase'
                }}
              >RESET</button>
            ) : (
              <div style={{ display: 'flex', gap: 8 }}>
                <button onClick={() => { resetToday(); setShowConfirm(false) }}
                  style={{ background: 'var(--red)', border: 'none', borderRadius: 8, color: '#fff', fontFamily: 'var(--barlow)', fontWeight: 700, fontSize: '0.75rem', padding: '8px 10px', cursor: 'pointer' }}>
                  CONFIRMER
                </button>
                <button onClick={() => setShowConfirm(false)}
                  style={{ background: 'var(--s3)', border: '1px solid var(--border)', borderRadius: 8, color: 'var(--muted)', fontFamily: 'var(--barlow)', fontWeight: 700, fontSize: '0.75rem', padding: '8px 10px', cursor: 'pointer' }}>
                  ANNULER
                </button>
              </div>
            )
          }
        />
      </div>

      {/* Version */}
      <div style={{ textAlign: 'center', padding: '28px 20px 0', color: 'var(--s4)', fontSize: '0.7rem', fontFamily: 'var(--barlow)', fontWeight: 700, letterSpacing: '0.15em' }}>
        FOGABCHI v1.0 · HAUT DU CORPS UNIQUEMENT · GENOU PROTÉGÉ
      </div>
    </div>
  )
}
