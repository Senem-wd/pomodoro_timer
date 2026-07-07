<script setup>
import { computed } from 'vue'

const props = defineProps({
  formattedTime: String,
  progress: Number,
  isRunning: Boolean,
  mode: String
})

const circumference = 2 * Math.PI * 140
const dashOffset = computed(() => {
  return circumference - (props.progress / 100) * circumference
})
</script>

<template>
  <div class="timer-display" :class="{ 'is-running': isRunning }">
    <svg class="timer-ring" viewBox="0 0 300 300">
      <!-- Background ring -->
      <circle
        class="timer-ring__track"
        cx="150" cy="150" r="140"
        fill="none"
        stroke-width="6"
      />
      <!-- Progress ring -->
      <circle
        class="timer-ring__progress"
        cx="150" cy="150" r="140"
        fill="none"
        stroke="var(--color-primary)"
        stroke-width="6"
        stroke-linecap="round"
        :stroke-dasharray="circumference"
        :stroke-dashoffset="dashOffset"
        transform="rotate(-90 150 150)"
      />
    </svg>
    <div class="timer-time">
      <span class="timer-time__digits">{{ formattedTime }}</span>
    </div>
    <div class="timer-pulse" :class="{ active: isRunning }"></div>
  </div>
</template>

<style scoped>
.timer-display {
  position: relative;
  width: 300px;
  height: 300px;
  display: flex;
  align-items: center;
  justify-content: center;
  margin: 0 auto;
}

.timer-ring {
  position: absolute;
  width: 100%;
  height: 100%;
}

.timer-ring__track {
  stroke: var(--ring-track);
}

.timer-ring__progress {
  transition: stroke-dashoffset 0.5s ease, stroke 0.4s ease;
  filter: drop-shadow(0 0 8px var(--color-primary));
}

.timer-time {
  position: relative;
  z-index: 2;
  text-align: center;
}

.timer-time__digits {
  font-size: 4.5rem;
  font-weight: 200;
  letter-spacing: 4px;
  color: var(--text-primary);
  font-variant-numeric: tabular-nums;
  text-shadow: 0 0 30px var(--text-glow);
}

.timer-pulse {
  position: absolute;
  inset: -10px;
  border-radius: 50%;
  border: 1px solid var(--color-primary);
  opacity: 0;
  pointer-events: none;
}

.timer-pulse.active {
  animation: pulse 2s ease-in-out infinite;
}

@keyframes pulse {
  0%, 100% { opacity: 0; transform: scale(1); }
  50% { opacity: 0.15; transform: scale(1.03); }
}

@media (max-width: 480px) {
  .timer-display {
    width: 240px;
    height: 240px;
  }
  .timer-time__digits {
    font-size: 3.5rem;
  }
}
</style>
