import { ref, watch, computed } from 'vue'

const STORAGE_KEY = 'tasks'

function loadTasks() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    const list = raw ? JSON.parse(raw) : []
    return list.map(t => ({
      ...t,
      completedCount: t.completedCount || 0
    }))
  } catch {
    return []
  }
}

function saveTasks(tasks) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks))
}

const tasks = ref(loadTasks())
const activeTaskId = ref(null)

export function useTasks() {
  watch(tasks, (val) => saveTasks(val), { deep: true })

  const activeTask = computed(() => tasks.value.find(t => t.id === activeTaskId.value) || null)

  function selectTask(id) {
    activeTaskId.value = activeTaskId.value === id ? null : id
  }

  function addTask(text, pomodoroCount = 1) {
    if (!text.trim()) return
    tasks.value.push({
      id: Date.now(),
      text: text.trim(),
      completed: false,
      completedCount: 0,
      pomodoroCount: Math.max(1, parseInt(pomodoroCount) || 1),
      createdAt: new Date().toISOString()
    })
  }

  function removeTask(id) {
    tasks.value = tasks.value.filter(t => t.id !== id)
    if (activeTaskId.value === id) {
      activeTaskId.value = null
    }
  }

  function toggleTask(id) {
    tasks.value = tasks.value.map(t => {
      if (t.id === id) {
        const completed = !t.completed
        if (completed && activeTaskId.value === id) {
          activeTaskId.value = null
        }
        return { ...t, completed }
      }
      return t
    })
  }

  function editTask(id, newText) {
    tasks.value = tasks.value.map(t =>
      t.id === id ? { ...t, text: newText.trim() } : t
    )
  }

  function clearCompleted() {
    const completedIds = tasks.value.filter(t => t.completed).map(t => t.id)
    if (completedIds.includes(activeTaskId.value)) {
      activeTaskId.value = null
    }
    tasks.value = tasks.value.filter(t => !t.completed)
  }

  function reorderTasks(fromIndex, toIndex) {
    const item = tasks.value.splice(fromIndex, 1)[0]
    tasks.value.splice(toIndex, 0, item)
  }

  function incrementTaskPomodoro(id) {
    tasks.value = tasks.value.map(t =>
      t.id === id ? { ...t, completedCount: (t.completedCount || 0) + 1 } : t
    )
  }

  return {
    tasks,
    activeTaskId,
    activeTask,
    selectTask,
    addTask,
    removeTask,
    toggleTask,
    editTask,
    clearCompleted,
    reorderTasks,
    incrementTaskPomodoro
  }
}

