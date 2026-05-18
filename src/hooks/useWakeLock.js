import { useState, useEffect, useRef } from 'react'

export function useWakeLock() {
  const [active, setActive] = useState(false)
  const lockRef = useRef(null)

  const acquire = async () => {
    if (!('wakeLock' in navigator)) return
    try {
      lockRef.current = await navigator.wakeLock.request('screen')
      setActive(true)
      lockRef.current.addEventListener('release', () => setActive(false))
    } catch (e) {}
  }

  const release = async () => {
    if (lockRef.current) {
      await lockRef.current.release()
      lockRef.current = null
      setActive(false)
    }
  }

  // Re-acquire on visibility change (PWA requirement)
  useEffect(() => {
    const handler = () => {
      if (document.visibilityState === 'visible' && active) {
        acquire()
      }
    }
    document.addEventListener('visibilitychange', handler)
    return () => document.removeEventListener('visibilitychange', handler)
  }, [active])

  useEffect(() => {
    return () => { release() }
  }, [])

  return { active, acquire, release, isSupported: 'wakeLock' in navigator }
}
