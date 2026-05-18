import { useCallback } from 'react'
import { useStore } from '../store/useStore'

export function useNotifications() {
  const { notifEnabled, notifTime, notifDays, setNotifEnabled } = useStore()

  const requestPermission = useCallback(async () => {
    if (!('Notification' in window)) {
      alert('Ton navigateur ne supporte pas les notifications.')
      return false
    }
    const perm = await Notification.requestPermission()
    if (perm === 'granted') {
      setNotifEnabled(true)
      scheduleReminders()
      return true
    }
    return false
  }, [notifTime, notifDays])

  const scheduleReminders = useCallback(() => {
    if (!('serviceWorker' in navigator)) return
    navigator.serviceWorker.ready.then((reg) => {
      // We use a simple approach: send a message to SW to schedule
      // For production: use Push API with backend
      // For PWA local: use setTimeout-based scheduling via SW
      reg.active?.postMessage({
        type: 'SCHEDULE_REMINDERS',
        time: notifTime,
        days: notifDays
      })
    })
  }, [notifTime, notifDays])

  const sendTestNotif = useCallback(() => {
    if (Notification.permission === 'granted') {
      new Notification('FoGabchi 🔥', {
        body: "C'est l'heure de s'entraîner. Let's go !",
        icon: '/icon-192.png',
        badge: '/icon-192.png',
        vibrate: [200, 100, 200]
      })
    }
  }, [])

  const isSupported = 'Notification' in window
  const currentPermission =
    typeof window !== 'undefined' && 'Notification' in window
      ? Notification.permission
      : 'default'

  return {
    isSupported,
    permission: currentPermission,
    notifEnabled,
    requestPermission,
    sendTestNotif,
    scheduleReminders
  }
}
