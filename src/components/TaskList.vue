<script setup>
import { ref, computed } from 'vue'
import { useI18n } from 'vue-i18n'
import { useTasks } from '../composables/useTasks'
import TaskItem from './TaskItem.vue'

const props = defineProps({
  isRunning: {
    type: Boolean,
    default: false
  }
})

const emit = defineEmits(['restartTimer'])

const { t } = useI18n()
const { tasks, activeTaskId, activeTask, selectTask, addTask, removeTask, toggleTask, editTask, clearCompleted } = useTasks()

const newTaskText = ref('')
const newTaskPomodoros = ref(1)
const pendingTaskId = ref(null)

const completedCount = computed(() => {
  const list = tasks.value || tasks
  return list && Array.isArray(list) ? list.filter(t => t.completed).length : 0
})
const hasCompleted = computed(() => completedCount.value > 0)
const totalPomodoroCount = computed(() => {
  const list = tasks.value || tasks
  return list && Array.isArray(list) ? list.reduce((sum, t) => sum + (t.pomodoroCount || 0), 0) : 0
})

const pendingTask = computed(() => tasks.value.find(t => t.id === pendingTaskId.value) || null)

function handleAdd() {
  addTask(newTaskText.value, newTaskPomodoros.value)
  newTaskText.value = ''
  newTaskPomodoros.value = 1
}

function handleSelect(id) {
  if (props.isRunning && id !== activeTaskId.value && activeTaskId.value !== null) {
    pendingTaskId.value = id
  } else {
    selectTask(id)
  }
}

function confirmSwitch() {
  selectTask(pendingTaskId.value)
  pendingTaskId.value = null
  emit('restartTimer')
}

function cancelSwitch() {
  pendingTaskId.value = null
}
</script>

<template>
  <div class="task-list">
    <div class="task-list__header">
      <h3 class="task-list__title">
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
          <path d="M9 11l3 3L22 4"/>
          <path d="M21 12v7a2 2 0 01-2 2H5a2 2 0 01-2-2V5a2 2 0 012-2h11"/>
        </svg>
        {{ t('tasks.title') }}
      </h3>
      <button
        v-if="hasCompleted"
        class="task-list__clear"
        @click="clearCompleted"
      >
        {{ t('tasks.clear') }}
      </button>
    </div>

    <form class="task-list__form" @submit.prevent="handleAdd">
      <input
        v-model="newTaskText"
        class="task-list__input"
        :placeholder="t('tasks.placeholder')"
        maxlength="120"
      />
      <div class="task-list__pomodoro-count">
        <span class="pomodoro-icon">🍅</span>
        <input
          v-model.number="newTaskPomodoros"
          type="number"
          min="1"
          max="20"
          class="task-list__pomodoro-input"
        />
      </div>
      <button type="submit" class="task-list__add" :disabled="!newTaskText.trim()">
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5">
          <line x1="12" y1="5" x2="12" y2="19"/>
          <line x1="5" y1="12" x2="19" y2="12"/>
        </svg>
      </button>
    </form>

    <TransitionGroup name="task" tag="ul" class="task-list__items">
      <TaskItem
        v-for="task in tasks"
        :key="task.id"
        :task="task"
        :isActive="task.id === activeTaskId"
        @toggle="toggleTask"
        @remove="removeTask"
        @edit="editTask"
        @select="handleSelect"
      />
    </TransitionGroup>

    <p v-if="tasks.length === 0" class="task-list__empty">
      {{ t('tasks.empty') }}
    </p>

    <div v-if="tasks.length > 0" class="task-list__footer">
      {{ completedCount }}/{{ totalPomodoroCount }} {{ t('tasks.completed') }}
    </div>
  </div>

  <Teleport to="body">
    <Transition name="modal">
      <div v-if="pendingTaskId !== null" class="confirm-overlay" @click.self="cancelSwitch">
        <div class="confirm-dialog">
          <h3 class="confirm-dialog__title">{{ t('tasks.switchTitle') }}</h3>
          <p class="confirm-dialog__message">
            {{ t('tasks.switchMessage', { current: activeTask?.text ?? '', next: pendingTask?.text ?? '' }) }}
          </p>
          <div class="confirm-dialog__actions">
            <button class="confirm-dialog__btn confirm-dialog__btn--cancel" @click="cancelSwitch">
              {{ t('tasks.switchNo') }}
            </button>
            <button class="confirm-dialog__btn confirm-dialog__btn--confirm" @click="confirmSwitch">
              {{ t('tasks.switchYes') }}
            </button>
          </div>
        </div>
      </div>
    </Transition>
  </Teleport>
</template>

<style scoped>
.task-list {
  background: var(--surface-card);
  border-radius: 16px;
  padding: 20px;
  border: 1px solid var(--border-soft);
  backdrop-filter: blur(20px);
}

.task-list__header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 16px;
}

.task-list__title {
  display: flex;
  align-items: center;
  gap: 8px;
  font-size: 1rem;
  font-weight: 600;
  color: var(--text-primary);
  margin: 0;
}

.task-list__clear {
  background: none;
  border: none;
  color: var(--text-muted);
  cursor: pointer;
  font-size: 0.8rem;
  font-family: inherit;
  padding: 4px 10px;
  border-radius: 6px;
  transition: all 0.2s ease;
}

.task-list__clear:hover {
  color: var(--color-primary);
  background: var(--tint-md);
}

.task-list__form {
  display: flex;
  gap: 8px;
  margin-bottom: 12px;
}

.task-list__input {
  flex: 1;
  background: var(--tint-sm);
  border: 1px solid var(--border-base);
  border-radius: 10px;
  padding: 10px 14px;
  color: var(--text-primary);
  font-family: inherit;
  font-size: 0.88rem;
  outline: none;
  transition: border-color 0.2s ease;
}

.task-list__input::placeholder {
  color: var(--text-muted);
}

.task-list__input:focus {
  border-color: var(--color-primary);
}

.task-list__pomodoro-count {
  display: flex;
  align-items: center;
  gap: 4px;
  background: var(--tint-sm);
  border: 1px solid var(--border-base);
  border-radius: 10px;
  padding: 0 10px;
  height: 40px;
}

.pomodoro-icon {
  font-size: 0.9rem;
  line-height: 1;
}

.task-list__pomodoro-input {
  width: 36px;
  background: transparent;
  border: none;
  color: var(--text-primary);
  font-family: inherit;
  font-size: 0.88rem;
  font-weight: 600;
  outline: none;
  text-align: center;
  -moz-appearance: textfield;
}

.task-list__pomodoro-input::-webkit-outer-spin-button,
.task-list__pomodoro-input::-webkit-inner-spin-button {
  -webkit-appearance: none;
}

.task-list__add {
  width: 40px;
  height: 40px;
  min-width: 40px;
  border-radius: 10px;
  border: none;
  background: var(--color-primary);
  color: #fff;
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  transition: all 0.2s ease;
}

.task-list__add:hover:not(:disabled) {
  background: var(--color-primary-light);
  transform: scale(1.05);
}

.task-list__add:disabled {
  opacity: 0.3;
  cursor: not-allowed;
}

.task-list__items {
  display: flex;
  flex-direction: column;
  gap: 6px;
  padding: 0;
  margin: 0;
  max-height: 300px;
  overflow-y: auto;
}

.task-list__items::-webkit-scrollbar {
  width: 4px;
}

.task-list__items::-webkit-scrollbar-track {
  background: transparent;
}

.task-list__items::-webkit-scrollbar-thumb {
  background: var(--border-base);
  border-radius: 2px;
}

.task-list__empty {
  text-align: center;
  color: var(--text-muted);
  font-size: 0.85rem;
  padding: 24px 0;
  margin: 0;
}

.task-list__footer {
  text-align: center;
  color: var(--text-muted);
  font-size: 0.78rem;
  margin-top: 12px;
  padding-top: 12px;
  border-top: 1px solid var(--border-soft);
}

/* Transition animations */
.task-enter-active {
  transition: all 0.3s ease;
}

.task-leave-active {
  transition: all 0.2s ease;
}

.task-enter-from {
  opacity: 0;
  transform: translateY(-10px);
}

.task-leave-to {
  opacity: 0;
  transform: translateX(20px);
}
</style>

<style>
.confirm-overlay {
  position: fixed;
  inset: 0;
  background: rgba(0, 0, 0, 0.5);
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 500;
  padding: 16px;
  backdrop-filter: blur(4px);
}

.confirm-dialog {
  background: var(--surface-card);
  border: 1px solid var(--border-soft);
  border-radius: 16px;
  padding: 28px 28px 24px;
  max-width: 400px;
  width: 100%;
  box-shadow: 0 16px 48px rgba(0, 0, 0, 0.2);
}

.confirm-dialog__title {
  font-size: 1.05rem;
  font-weight: 700;
  color: var(--text-primary);
  margin: 0 0 12px;
}

.confirm-dialog__message {
  font-size: 0.9rem;
  color: var(--text-secondary);
  line-height: 1.55;
  margin: 0 0 24px;
}

.confirm-dialog__actions {
  display: flex;
  gap: 10px;
  justify-content: flex-end;
}

.confirm-dialog__btn {
  padding: 9px 20px;
  border-radius: 10px;
  font-family: inherit;
  font-size: 0.88rem;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.2s ease;
  border: 1px solid transparent;
}

.confirm-dialog__btn--cancel {
  background: var(--tint-sm);
  border-color: var(--border-base);
  color: var(--text-secondary);
}

.confirm-dialog__btn--cancel:hover {
  background: var(--tint-md);
  color: var(--text-primary);
}

.confirm-dialog__btn--confirm {
  background: var(--color-primary);
  color: #fff;
}

.confirm-dialog__btn--confirm:hover {
  background: var(--color-primary-light);
}

.modal-enter-active,
.modal-leave-active {
  transition: opacity 0.2s ease;
}

.modal-enter-active .confirm-dialog,
.modal-leave-active .confirm-dialog {
  transition: transform 0.2s ease;
}

.modal-enter-from,
.modal-leave-to {
  opacity: 0;
}

.modal-enter-from .confirm-dialog {
  transform: scale(0.95) translateY(8px);
}
</style>
