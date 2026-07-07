import { ref } from 'vue'
import { useI18n } from 'vue-i18n'

export function useNotifications() {
  const permission = ref(Notification.permission || 'default')

  async function requestPermission() {
    if (!('Notification' in window)) return
    const result = await Notification.requestPermission()
    permission.value = result
  }

  function sendNotification(messageKey) {
    if (permission.value !== 'granted') {
      requestPermission()
      return
    }

    try {
      const { t } = useI18n()
      new Notification('🍅 Pomodoro Timer', {
        body: t(messageKey),
        icon: '/favicon.ico',
        tag: 'pomodoro-notification'
      })
    } catch (e) {
      console.warn('Notification failed:', e)
    }
  }

  return {
    permission,
    requestPermission,
    sendNotification
  }
}
