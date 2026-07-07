<script setup>
import { computed } from 'vue'
import { useI18n } from 'vue-i18n'
import { useStats } from '../composables/useStats'
import { useSettings } from '../composables/useSettings'

const { t } = useI18n()
const { todaySessions, weekSessions, totalSessions, weekData, streak } = useStats()
const { settings } = useSettings()

const todayMinutes = computed(() => todaySessions.value * settings.value.pomodoro)
const weekMinutes = computed(() => weekSessions.value * settings.value.pomodoro)

const maxWeekSessions = computed(() => {
  return Math.max(...weekData.value.map(d => d.sessions), 1)
})

function formatTime(minutes) {
  const h = Math.floor(minutes / 60)
  const m = minutes % 60
  if (h > 0) return `${h}${t('stats.hours')} ${m}${t('stats.minutes')}`
  return `${m} ${t('stats.minutes')}`
}
</script>

<template>
  <div class="stats-panel">
    <h3 class="stats-panel__title">
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
        <path d="M18 20V10M12 20V4M6 20v-6"/>
      </svg>
      {{ t('stats.title') }}
    </h3>

    <!-- Stat Cards -->
    <div class="stats-grid">
      <div class="stat-card">
        <span class="stat-card__value">{{ todaySessions }}</span>
        <span class="stat-card__label">{{ t('stats.today') }}</span>
        <span class="stat-card__sub">{{ formatTime(todayMinutes) }}</span>
      </div>
      <div class="stat-card">
        <span class="stat-card__value">{{ weekSessions }}</span>
        <span class="stat-card__label">{{ t('stats.thisWeek') }}</span>
        <span class="stat-card__sub">{{ formatTime(weekMinutes) }}</span>
      </div>
      <div class="stat-card">
        <span class="stat-card__value">{{ totalSessions }}</span>
        <span class="stat-card__label">{{ t('stats.total') }}</span>
      </div>
      <div class="stat-card stat-card--streak">
        <span class="stat-card__value">{{ streak }} 🔥</span>
        <span class="stat-card__label">{{ t('stats.streak') }}</span>
      </div>
    </div>

    <!-- Week Chart -->
    <div class="week-chart">
      <div
        v-for="day in weekData"
        :key="day.date"
        class="week-chart__bar-group"
      >
        <div class="week-chart__bar-container">
          <div
            class="week-chart__bar"
            :style="{ height: (day.sessions / maxWeekSessions) * 100 + '%' }"
          >
            <span v-if="day.sessions > 0" class="week-chart__bar-value">{{ day.sessions }}</span>
          </div>
        </div>
        <span class="week-chart__label">{{ day.day }}</span>
      </div>
    </div>
  </div>
</template>

<style scoped>
.stats-panel {
  background: var(--surface-card);
  border-radius: 16px;
  padding: 20px;
  border: 1px solid var(--border-soft);
  backdrop-filter: blur(20px);
}

.stats-panel__title {
  display: flex;
  align-items: center;
  gap: 8px;
  font-size: 1rem;
  font-weight: 600;
  color: var(--text-primary);
  margin: 0 0 16px 0;
}

.stats-grid {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 10px;
  margin-bottom: 20px;
}

.stat-card {
  background: var(--border-faint);
  border-radius: 12px;
  padding: 14px;
  text-align: center;
  border: 1px solid var(--border-faint);
  transition: all 0.2s ease;
}

.stat-card:hover {
  background: var(--tint-md);
  border-color: var(--tint-lg);
}

.stat-card__value {
  display: block;
  font-size: 1.6rem;
  font-weight: 700;
  color: var(--color-primary);
  line-height: 1.2;
}

.stat-card__label {
  display: block;
  font-size: 0.75rem;
  color: var(--text-muted);
  text-transform: uppercase;
  letter-spacing: 0.5px;
  margin-top: 4px;
}

.stat-card__sub {
  display: block;
  font-size: 0.72rem;
  color: var(--text-secondary);
  margin-top: 2px;
}

.week-chart {
  display: flex;
  justify-content: space-between;
  align-items: flex-end;
  gap: 6px;
  padding-top: 10px;
  border-top: 1px solid var(--border-soft);
}

.week-chart__bar-group {
  flex: 1;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 6px;
}

.week-chart__bar-container {
  width: 100%;
  height: 80px;
  display: flex;
  align-items: flex-end;
  justify-content: center;
}

.week-chart__bar {
  width: 70%;
  min-height: 4px;
  background: var(--color-primary);
  border-radius: 4px 4px 0 0;
  transition: height 0.5s cubic-bezier(0.4, 0, 0.2, 1);
  position: relative;
  opacity: 0.7;
}

.week-chart__bar:hover {
  opacity: 1;
}

.week-chart__bar-value {
  position: absolute;
  top: -18px;
  left: 50%;
  transform: translateX(-50%);
  font-size: 0.7rem;
  color: var(--text-secondary);
  font-weight: 500;
}

.week-chart__label {
  font-size: 0.7rem;
  color: var(--text-muted);
  text-transform: uppercase;
  letter-spacing: 0.3px;
}
</style>
