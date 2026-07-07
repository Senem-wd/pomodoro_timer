<script setup>
import { useI18n } from 'vue-i18n'

const { t } = useI18n()

const props = defineProps({
  mode: String,
  MODES: Object
})

const emit = defineEmits(['setMode'])
</script>

<template>
  <div class="mode-selector">
    <button
      v-for="m in [MODES.pomodoro, MODES.shortBreak, MODES.longBreak]"
      :key="m"
      class="mode-selector__tab"
      :class="{ active: mode === m }"
      @click="emit('setMode', m)"
    >
      {{ t(`modes.${m}`) }}
    </button>
  </div>
</template>

<style scoped>
.mode-selector {
  display: flex;
  background: var(--tint-sm);
  border-radius: 14px;
  overflow: hidden;

  border: 1px solid var(--border-soft);
}

.mode-selector__tab {
  flex: 1;
  padding: 20px 40px;
  border: none;
  background: transparent;
  color: var(--text-secondary);
  cursor: pointer;
  font-family: inherit;
  font-size: 0.85rem;
  font-weight: 500;
  white-space: nowrap;
  letter-spacing: 0.3px;
}

.mode-selector__tab:hover {
  color: var(--text-primary);
  background: var(--tint-md);
}

.mode-selector__tab.active {
  background: var(--color-primary);
  border: 1px solid var(--color-primary);
  color: #fff;
}

@media (max-width: 480px) {
  .mode-selector__tab {
    padding: 8px 12px;
    font-size: 0.78rem;
  }
}
</style>
