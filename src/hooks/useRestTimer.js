import { useState, useEffect, useRef, useCallback } from 'react'
import { useStore } from '../store/useStore'

export function useRestTimer() {
  const [active, setActive] = useState(false)
  const [seconds, setSeconds] = useState(90)
  const [total, setTotal] = useState(90)
  const timerRef = useRef(null)
  const { restTimerSound, vibration } = useStore()

  const start = useCallback((duration = 90) => {
    clearInterval(timerRef.current)
    setTotal(duration)
    setSeconds(duration)
    setActive(true)
  }, [])

  const stop = useCallback(() => {
    clearInterval(timerRef.current)
    setActive(false)
    setSeconds(0)
  }, [])

  const skip = useCallback(() => {
    clearInterval(timerRef.current)
    setActive(false)
  }, [])

  useEffect(() => {
    if (!active) return
    if (seconds <= 0) {
      setActive(false)
      // Vibrate when done
      if (vibration && navigator.vibrate) {
        navigator.vibrate([200, 100, 200, 100, 200])
      }
      // Play beep sound
      if (restTimerSound) {
        try {
          const ctx = new (window.AudioContext || window.webkitAudioContext)()
          const osc = ctx.createOscillator()
          const gain = ctx.createGain()
          osc.connect(gain)
          gain.connect(ctx.destination)
          osc.frequency.value = 880
          osc.type = 'sine'
          gain.gain.setValueAtTime(0.3, ctx.currentTime)
          gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.5)
          osc.start(ctx.currentTime)
          osc.stop(ctx.currentTime + 0.5)
        } catch (e) {}
      }
      return
    }
    timerRef.current = setInterval(() => {
      setSeconds((s) => s - 1)
    }, 1000)
    return () => clearInterval(timerRef.current)
  }, [active, seconds, restTimerSound, vibration])

  const progress = total > 0 ? seconds / total : 0

  return { active, seconds, total, progress, start, stop, skip }
}
