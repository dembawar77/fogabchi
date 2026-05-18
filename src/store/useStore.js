import { create } from 'zustand'
import { persist } from 'zustand/middleware'

const today = () => new Date().toISOString().split('T')[0]

export const useStore = create(
  persist(
    (set, get) => ({
      // ─── Profile ────────────────────────────────
      profile: { name: 'Aloyse', bodyWeight: 0 },
      setProfile: (p) => set((s) => ({ profile: { ...s.profile, ...p } })),

      // ─── Week cycle (1-4) ────────────────────────
      week: 1,
      setWeek: (w) => set({ week: w }),

      // ─── Set tracking ────────────────────────────
      // key: "YYYY-MM-DD::exerciseId" → number of completed sets
      sets: {},
      getSets: (exerciseId) => {
        const key = `${today()}::${exerciseId}`
        return get().sets[key] || 0
      },
      tickSet: (exerciseId, setNum) => {
        const key = `${today()}::${exerciseId}`
        const current = get().sets[key] || 0
        // Toggle: clicking a done set undoes it
        const next = setNum <= current ? setNum - 1 : setNum
        set((s) => ({ sets: { ...s.sets, [key]: Math.max(0, next) } }))
        // Update last workout date + streak
        if (setNum > current) {
          get().recordActivity()
        }
      },
      getDayProgress: (dayId, exercises, totalSets) => {
        const total = exercises.length * totalSets
        const done = exercises.reduce(
          (acc, exId) => acc + Math.min(get().getSets(exId), totalSets),
          0
        )
        return total > 0 ? done / total : 0
      },

      // ─── Personal Records ────────────────────────
      // exerciseId → { weight, reps, date }
      prs: {},
      updatePR: (exerciseId, weight, reps) => {
        const current = get().prs[exerciseId]
        if (!current || weight > current.weight) {
          set((s) => ({
            prs: {
              ...s.prs,
              [exerciseId]: { weight, reps, date: today() }
            }
          }))
        }
      },

      // ─── Body weight log ─────────────────────────
      weightLog: [], // [{ date, weight }]
      addWeight: (weight) => {
        const d = today()
        set((s) => {
          const filtered = s.weightLog.filter((e) => e.date !== d)
          return { weightLog: [...filtered, { date: d, weight }] }
        })
      },

      // ─── Volume log (for charts) ─────────────────
      // Stores daily total sets per week
      volumeLog: {}, // { 'YYYY-Www': { date, sets, exercises } }
      logVolume: (date, setsCount) => {
        set((s) => ({
          volumeLog: { ...s.volumeLog, [date]: setsCount }
        }))
      },

      // ─── Streak ──────────────────────────────────
      streak: 0,
      lastActivityDate: null,
      longestStreak: 0,
      recordActivity: () => {
        const d = today()
        const { lastActivityDate, streak, longestStreak } = get()
        if (lastActivityDate === d) return // Already counted today

        const yesterday = new Date()
        yesterday.setDate(yesterday.getDate() - 1)
        const yStr = yesterday.toISOString().split('T')[0]

        const newStreak = lastActivityDate === yStr ? streak + 1 : 1
        set({
          streak: newStreak,
          lastActivityDate: d,
          longestStreak: Math.max(longestStreak, newStreak)
        })
      },

      // ─── Notifications ───────────────────────────
      notifEnabled: false,
      notifTime: '08:00', // HH:MM
      notifDays: [1, 2, 3, 4, 5], // Mon-Fri by default
      setNotifEnabled: (v) => set({ notifEnabled: v }),
      setNotifTime: (t) => set({ notifTime: t }),
      setNotifDays: (d) => set({ notifDays: d }),

      // ─── UI Preferences ──────────────────────────
      restTimerSound: true,
      vibration: true,
      setRestTimerSound: (v) => set({ restTimerSound: v }),
      setVibration: (v) => set({ vibration: v }),

      // ─── Reset (for testing) ─────────────────────
      resetToday: () => {
        const d = today()
        set((s) => {
          const filtered = Object.fromEntries(
            Object.entries(s.sets).filter(([k]) => !k.startsWith(d))
          )
          return { sets: filtered }
        })
      }
    }),
    {
      name: 'fogabchi-store',
      version: 1
    }
  )
)
