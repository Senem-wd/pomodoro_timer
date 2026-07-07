import { ref, computed, watch, onUnmounted } from 'vue'
import { useSettings } from './useSettings'
import { useSound } from './useSound'
import { useNotifications } from './useNotifications'
import { useStats } from './useStats'
import { useTasks } from './useTasks'

const MODES = {
  pomodoro: 'pomodoro',
  shortBreak: 'shortBreak',
  longBreak: 'longBreak'
}

const MODE_COLORS = {
  pomodoro: '#c0392b',
  shortBreak: '#27ae60',
  longBreak: '#2980b9'
}

const MODE_COLORS_LIGHT = {
  pomodoro: '#e74c3c',
  shortBreak: '#2ecc71',
  longBreak: '#3498db'
}

export function useTimer() {
  const { settings } = useSettings()
  const { playAlarm } = useSound()
  const { sendNotification } = useNotifications()
  const { logSession } = useStats()
  const { activeTask, incrementTaskPomodoro } = useTasks()

  const mode = ref(MODES.pomodoro)
  const isRunning = ref(false)
  const completedSessions = ref(0)

  const durations = computed(() => ({
    pomodoro: settings.value.pomodoro * 60,
    shortBreak: settings.value.shortBreak * 60,
    longBreak: settings.value.longBreak * 60
  }))

  const timeLeft = ref(durations.value.pomodoro)
  let intervalId = null

  const minutes = computed(() => Math.floor(timeLeft.value / 60))
  const seconds = computed(() => timeLeft.value % 60)

  const formattedTime = computed(() => {
    const m = String(minutes.value).padStart(2, '0')
    const s = String(seconds.value).padStart(2, '0')
    return `${m}:${s}`
  })

  const progress = computed(() => {
    const total = durations.value[mode.value]
    return ((total - timeLeft.value) / total) * 100
  })

  function updateThemeColors() {
    document.documentElement.style.setProperty('--color-primary', MODE_COLORS[mode.value])
    document.documentElement.style.setProperty('--color-primary-light', MODE_COLORS_LIGHT[mode.value])
  }

  function updateDocumentTitle() {
    document.title = `${formattedTime.value} — ${mode.value === 'pomodoro' ? 'Pomodoro' : 'Break'}`
  }

  function tick() {
    if (timeLeft.value > 0) {
      timeLeft.value--
      updateDocumentTitle()
    } else {
      clearInterval(intervalId)
      intervalId = null
      isRunning.value = false
      onTimerComplete(false)
    }
  }

  function onTimerComplete(isSkipped = false) {
    playAlarm()

    if (mode.value === MODES.pomodoro) {
      completedSessions.value++
      logSession()
      sendNotification('timer.completed')

      if (!isSkipped && activeTask.value) {
        incrementTaskPomodoro(activeTask.value.id)
      }

      if (completedSessions.value % settings.value.longBreakInterval === 0) {
        setMode(MODES.longBreak)
      } else {
        setMode(MODES.shortBreak)
      }

      if (settings.value.autoStartBreaks) {
        start()
      }
    } else {
      sendNotification('timer.breakOver')
      setMode(MODES.pomodoro)

      if (settings.value.autoStartPomodoros) {
        start()
      }
    }
  }

  function start() {
    if (isRunning.value) return
    isRunning.value = true
    intervalId = setInterval(tick, 1000)
  }

  function pause() {
    isRunning.value = false
    if (intervalId) {
      clearInterval(intervalId)
      intervalId = null
    }
  }

  function reset() {
    pause()
    timeLeft.value = durations.value[mode.value]
    updateDocumentTitle()
  }

  function setMode(newMode) {
    pause()
    mode.value = newMode
    timeLeft.value = durations.value[newMode]
    updateThemeColors()
    updateDocumentTitle()
  }

  function skip() {
    onTimerComplete(true)
  }

  // Handle tab visibility
  let hiddenTime = null
  function handleVisibility() {
    if (document.hidden) {
      hiddenTime = Date.now()
    } else if (hiddenTime && isRunning.value) {
      const elapsed = Math.floor((Date.now() - hiddenTime) / 1000)
      timeLeft.value = Math.max(0, timeLeft.value - elapsed)
      hiddenTime = null
      if (timeLeft.value === 0) {
        tick()
      }
    }
  }

  document.addEventListener('visibilitychange', handleVisibility)

  // Watch settings changes to update duration (only when not running)
  watch(() => settings.value.pomodoro, () => {
    if (!isRunning.value && mode.value === MODES.pomodoro) {
      timeLeft.value = settings.value.pomodoro * 60
    }
  })

  watch(() => settings.value.shortBreak, () => {
    if (!isRunning.value && mode.value === MODES.shortBreak) {
      timeLeft.value = settings.value.shortBreak * 60
    }
  })

  watch(() => settings.value.longBreak, () => {
    if (!isRunning.value && mode.value === MODES.longBreak) {
      timeLeft.value = settings.value.longBreak * 60
    }
  })

  // Initialize theme
  updateThemeColors()
  updateDocumentTitle()

  onUnmounted(() => {
    if (intervalId) clearInterval(intervalId)
    document.removeEventListener('visibilitychange', handleVisibility)
  })

  return {
    mode,
    isRunning,
    timeLeft,
    minutes,
    seconds,
    formattedTime,
    progress,
    completedSessions,
    start,
    pause,
    reset,
    setMode,
    skip,
    MODES
  }
}
