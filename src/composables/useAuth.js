import { ref, computed } from 'vue'

const STORAGE_KEY = 'auth'

function loadAuth() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    return raw ? JSON.parse(raw) : null
  } catch {
    return null
  }
}

const user = ref(loadAuth())

export function useAuth() {
  const isLoggedIn = computed(() => !!user.value)

  function login(name, email) {
    const userData = {
      name: name.trim(),
      email: email.trim().toLowerCase(),
      createdAt: new Date().toISOString()
    }
    user.value = userData
    localStorage.setItem(STORAGE_KEY, JSON.stringify(userData))
  }

  function logout() {
    user.value = null
    localStorage.removeItem(STORAGE_KEY)
  }

  function updateProfile(updates) {
    if (!user.value) return
    user.value = { ...user.value, ...updates }
    localStorage.setItem(STORAGE_KEY, JSON.stringify(user.value))
  }

  return {
    user,
    isLoggedIn,
    login,
    logout,
    updateProfile
  }
}
