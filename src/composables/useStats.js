import { ref, computed } from 'vue'

const STORAGE_KEY = 'statsLog'

function loadStats() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    return raw ? JSON.parse(raw) : {}
  } catch {
    return {}
  }
}

function saveStats(stats) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(stats))
}

function getTodayKey() {
  return new Date().toISOString().split('T')[0]
}

function getWeekKeys() {
  const keys = []
  const today = new Date()
  for (let i = 6; i >= 0; i--) {
    const d = new Date(today)
    d.setDate(d.getDate() - i)
    keys.push(d.toISOString().split('T')[0])
  }
  return keys
}

const statsLog = ref(loadStats())

export function useStats() {
  function logSession() {
    const key = getTodayKey()
    statsLog.value[key] = (statsLog.value[key] || 0) + 1
    saveStats(statsLog.value)
  }

  const todaySessions = computed(() => {
    return statsLog.value[getTodayKey()] || 0
  })

  const weekSessions = computed(() => {
    const keys = getWeekKeys()
    return keys.reduce((sum, key) => sum + (statsLog.value[key] || 0), 0)
  })

  const totalSessions = computed(() => {
    return Object.values(statsLog.value).reduce((sum, val) => sum + val, 0)
  })

  const weekData = computed(() => {
    const keys = getWeekKeys()
    return keys.map(key => ({
      date: key,
      day: new Date(key + 'T00:00:00').toLocaleDateString('en', { weekday: 'short' }),
      sessions: statsLog.value[key] || 0
    }))
  })

  const streak = computed(() => {
    let count = 0
    const today = new Date()
    for (let i = 0; i < 365; i++) {
      const d = new Date(today)
      d.setDate(d.getDate() - i)
      const key = d.toISOString().split('T')[0]
      if (statsLog.value[key] && statsLog.value[key] > 0) {
        count++
      } else if (i > 0) {
        break
      }
    }
    return count
  })

  return {
    statsLog,
    logSession,
    todaySessions,
    weekSessions,
    totalSessions,
    weekData,
    streak
  }
}
