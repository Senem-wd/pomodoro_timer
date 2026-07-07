<script setup>
import { ref } from 'vue'

const props = defineProps({
  task: Object,
  isActive: Boolean
})

const emit = defineEmits(['toggle', 'remove', 'edit', 'select'])
const isEditing = ref(false)
const editText = ref('')

function startEdit() {
  editText.value = props.task.text
  isEditing.value = true
}

function saveEdit() {
  if (editText.value.trim()) {
    emit('edit', props.task.id, editText.value)
  }
  isEditing.value = false
}

function cancelEdit() {
  isEditing.value = false
}
</script>

<template>
  <li
    class="task-item"
    :class="{
      'task-item--completed': task.completed,
      'task-item--active': isActive
    }"
    @click="emit('select', task.id)"
  >
    <button
      class="task-item__check"
      @click.stop="emit('toggle', task.id)"
      :class="{ checked: task.completed }"
    >
      <svg v-if="task.completed" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3">
        <polyline points="20 6 9 17 4 12"/>
      </svg>
    </button>

    <template v-if="isEditing">
      <input
        class="task-item__edit-input"
        v-model="editText"
        @keyup.enter="saveEdit"
        @keyup.escape="cancelEdit"
        @blur="saveEdit"
        @click.stop
        ref="editInput"
        autofocus
      />
    </template>

    <template v-else>
      <span class="task-item__text" @dblclick="startEdit">
        {{ task.text }}
      </span>
    </template>

    <span v-if="task.pomodoroCount" class="task-item__pomodoros">
       {{ task.completedCount }} / {{ task.pomodoroCount }}
    </span>

    <button class="task-item__remove" @click.stop="emit('remove', task.id)">
      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
        <line x1="18" y1="6" x2="6" y2="18"/>
        <line x1="6" y1="6" x2="18" y2="18"/>
      </svg>
    </button>
  </li>
</template>

<style scoped>
.task-item {
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 12px 14px;
  border-radius: 10px;
  background: var(--tint-xs);
  transition: all 0.2s ease;
  border: 1px solid transparent;
  list-style: none;
  cursor: pointer;
}

.task-item:hover {
  background: var(--tint-md);
  border-color: var(--border-soft);
}

.task-item--active,
.task-item--active:hover {
  background: var(--tint-lg);
  border-color: var(--color-primary);
  box-shadow: 0 0 8px rgba(var(--color-primary-rgb, 192, 57, 43), 0.15);
}

.task-item--completed .task-item__text {
  text-decoration: line-through;
  opacity: 0.4;
}

.task-item__check {
  width: 22px;
  height: 22px;
  min-width: 22px;
  border-radius: 6px;
  border: 2px solid var(--border-bold);
  background: transparent;
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  color: #fff;
  transition: all 0.2s ease;
  padding: 0;
}

.task-item__check:hover {
  border-color: var(--color-primary);
}

.task-item__check.checked {
  background: var(--color-primary);
  border-color: var(--color-primary);
}

.task-item__text {
  flex: 1;
  font-size: 0.9rem;
  color: var(--text-primary);
  user-select: none;
  cursor: default;
  line-height: 1.4;
}

.task-item__edit-input {
  flex: 1;
  background: var(--tint-lg);
  border: 1px solid var(--color-primary);
  border-radius: 6px;
  padding: 6px 10px;
  color: var(--text-primary);
  font-family: inherit;
  font-size: 0.9rem;
  outline: none;
}

.task-item__pomodoros {
  font-size: 0.78rem;
  color: var(--text-muted);
  white-space: nowrap;
  font-weight: 500;
}

.task-item__remove {
  opacity: 0;
  background: none;
  border: none;
  color: var(--text-muted);
  cursor: pointer;
  padding: 4px;
  border-radius: 6px;
  transition: all 0.2s ease;
  display: flex;
}

.task-item:hover .task-item__remove {
  opacity: 1;
}

.task-item__remove:hover {
  color: #e74c3c;
  background: rgba(231, 76, 60, 0.15);
}
</style>

