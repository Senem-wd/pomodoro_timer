<script setup>
import { useI18n } from 'vue-i18n'

const { t } = useI18n()

const props = defineProps({
  isRunning: Boolean
})

const emit = defineEmits(['start', 'pause', 'reset', 'skip'])
</script>

<template>
  <div class="timer-controls">
    <button
      v-if="!isRunning"
      class="btn btn--primary btn--large"
      @click="emit('start')"
    >
      <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
        <path d="M8 5v14l11-7z"/>
      </svg>
      {{ t('timer.start') }}
    </button>

    <button
      v-else
      class="btn btn--primary btn--large"
      @click="emit('pause')"
    >
      <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
        <path d="M6 19h4V5H6v14zm8-14v14h4V5h-4z"/>
      </svg>
      {{ t('timer.pause') }}
    </button>

    <div class="timer-controls__secondary">
      <button
        class="btn btn--ghost"
        @click="emit('reset')"
        :title="t('timer.reset')"
      >
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
          <path d="M1 4v6h6"/>
          <path d="M3.51 15a9 9 0 1 0 2.13-9.36L1 10"/>
        </svg>
      </button>

      <button
        class="btn btn--ghost"
        @click="emit('skip')"
        :title="t('timer.skip')"
      >
        <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
          <path d="M6 18l8.5-6L6 6v12zM16 6v12h2V6h-2z"/>
        </svg>
      </button>
    </div>
  </div>
</template>

<style scoped>
.timer-controls {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 16px;
  margin-top: 8px;
}

.timer-controls__secondary {
  display: flex;
  gap: 8px;
}

.btn {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  border: none;
  border-radius: 12px;
  cursor: pointer;
  font-family: inherit;
  font-weight: 500;
  transition: all 0.25s cubic-bezier(0.4, 0, 0.2, 1);
  letter-spacing: 0.5px;
}

.btn--primary {
  background: var(--color-primary);
  color: #fff;
  font-size: 1.1rem;
  box-shadow: 0 4px 20px rgba(0, 0, 0, 0.3), 0 0 30px var(--color-primary-alpha, rgba(192, 57, 43, 0.2));
}

.btn--primary:hover {
  background: var(--color-primary-light);
  transform: translateY(-2px);
  box-shadow: 0 6px 25px rgba(0, 0, 0, 0.4), 0 0 40px var(--color-primary-alpha, rgba(192, 57, 43, 0.3));
}

.btn--primary:active {
  transform: translateY(0);
}

.btn--large {
  padding: 14px 48px;
  font-size: 1.1rem;
}

.btn--ghost {
  background: var(--tint-md);
  color: var(--text-secondary);
  padding: 10px;
  border-radius: 10px;
}

.btn--ghost:hover {
  background: var(--tint-xl);
  color: var(--text-primary);
}
</style>
