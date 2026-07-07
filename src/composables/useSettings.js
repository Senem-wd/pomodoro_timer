import { ref, watch } from 'vue'

const STORAGE_KEY = 'settings'

const DEFAULTS = {
  pomodoro: 25,
  shortBreak: 5,
  longBreak: 15,
  longBreakInterval: 4,
  autoStartBreaks: false,
  autoStartPomodoros: false,
  sound: true,
  volume: 80,
  notifications: true
}

function loadSettings() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    return raw ? { ...DEFAULTS, ...JSON.parse(raw) } : { ...DEFAULTS }
  } catch {
    return { ...DEFAULTS }
  }
}

const settings = ref(loadSettings())

export function useSettings() {
  watch(settings, (val) => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(val))
  }, { deep: true })

  function updateSettings(newSettings) {
    settings.value = { ...settings.value, ...newSettings }
  }

  function resetSettings() {
    settings.value = { ...DEFAULTS }
  }

  return {
    settings,
    updateSettings,
    resetSettings,
    DEFAULTS
  }
}
