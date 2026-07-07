<script setup>
import { ref, computed } from 'vue'
import { useI18n } from 'vue-i18n'
import { useTimer } from './composables/useTimer'
import { useNotifications } from './composables/useNotifications'
import { useAuth } from './composables/useAuth'
import { useTheme } from './composables/useTheme'
import { useTasks } from './composables/useTasks'
import ModeSelector from './components/ModeSelector.vue'
import ThemeSelector from './components/ThemeSelector.vue'
import TimerDisplay from './components/TimerDisplay.vue'
import TimerControls from './components/TimerControls.vue'
import TaskList from './components/TaskList.vue'
import StatsPanel from './components/StatsPanel.vue'
import SettingsModal from './components/SettingsModal.vue'
import LanguageSwitch from './components/LanguageSwitch.vue'
import LoginPage from './components/LoginPage.vue'

const { t } = useI18n()
const { isLoggedIn, user, logout } = useAuth()
const {
  mode, isRunning, formattedTime, progress,
  completedSessions, start, pause, reset, setMode, skip, MODES
} = useTimer()

const { requestPermission } = useNotifications()
const { theme, toggleTheme } = useTheme()
const { activeTask } = useTasks()

const showSettings = ref(false)
const showUserPanel = ref(false)

const displayName = computed(() =>
  user.value?.name?.replace(/\b\w/g, c => c.toUpperCase()) ?? ''
)

// Request notification permission on first interaction
function handleFirstStart() {
  requestPermission()
  start()
}
</script>

<template>
  <!-- Login Page -->
  <LoginPage v-if="!isLoggedIn" />

  <!-- Main App -->
  <div v-else class="app" :data-mode="mode">
    <!-- Ambient background -->
    <div class="app__bg"></div>
    <div class="app__glow"></div>

    <!-- Header -->
    <header class="app-header">
      <div class="app-header__left">
        <h1 class="app-header__logo">
          <span class="logo-icon">🍅</span>
          {{ t('app.title') }}
        </h1>
      </div>
      <div class="app-header__right">
        <div class="user-panel-wrapper">
          <button class="user-greeting" @click="showUserPanel = !showUserPanel">
            {{ t('login.greeting') }}, {{ displayName }}
          </button>
          <div v-if="showUserPanel" class="user-dropdown">
            <p>Statistic</p>
            <StatsPanel />
            <button class="user-dropdown__logout" @click="logout">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                <path d="M9 21H5a2 2 0 01-2-2V5a2 2 0 012-2h4"/>
                <polyline points="16 17 21 12 16 7"/>
                <line x1="21" y1="12" x2="9" y2="12"/>
              </svg>
              {{ t('login.logout') }}
            </button>
          </div>
        </div>
        <LanguageSwitch />
        <button class="icon-btn" @click="showSettings = true" :title="t('settings.title')">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
            <circle cx="12" cy="12" r="3"/>
            <path d="M19.4 15a1.65 1.65 0 00.33 1.82l.06.06a2 2 0 010 2.83 2 2 0 01-2.83 0l-.06-.06a1.65 1.65 0 00-1.82-.33 1.65 1.65 0 00-1 1.51V21a2 2 0 01-2 2 2 2 0 01-2-2v-.09A1.65 1.65 0 009 19.4a1.65 1.65 0 00-1.82.33l-.06.06a2 2 0 01-2.83 0 2 2 0 010-2.83l.06-.06A1.65 1.65 0 004.68 15a1.65 1.65 0 00-1.51-1H3a2 2 0 01-2-2 2 2 0 012-2h.09A1.65 1.65 0 004.6 9a1.65 1.65 0 00-.33-1.82l-.06-.06a2 2 0 010-2.83 2 2 0 012.83 0l.06.06A1.65 1.65 0 009 4.68a1.65 1.65 0 001-1.51V3a2 2 0 012-2 2 2 0 012 2v.09a1.65 1.65 0 001 1.51 1.65 1.65 0 001.82-.33l.06-.06a2 2 0 012.83 0 2 2 0 010 2.83l-.06.06A1.65 1.65 0 0019.4 9a1.65 1.65 0 001.51 1H21a2 2 0 012 2 2 2 0 01-2 2h-.09a1.65 1.65 0 00-1.51 1z"/>
          </svg>
        </button>

        <ThemeSelector />
      </div>
    </header>

    <!-- Main Content -->
    <main class="app-main">

      <!-- Timer Section -->
      <section class="timer-section">
        <ModeSelector :mode="mode" :MODES="MODES" @setMode="setMode" />

        <div class="session-counter">
          {{ t('timer.session') }} #{{ completedSessions + 1 }}
        </div>

        <div
          v-if="activeTask"
          class="active-task-name"
        >
          {{ activeTask.text }}
        </div>

        <TimerDisplay
          :formattedTime="formattedTime"
          :progress="progress"
          :isRunning="isRunning"
          :mode="mode"
        />

        <TimerControls
          :isRunning="isRunning"
          @start="handleFirstStart"
          @pause="pause"
          @reset="reset"
          @skip="skip"
        />
      </section>

      <!-- Task Panel -->
      <section class="task-section">
        <TaskList :isRunning="isRunning" @restartTimer="() => { reset(); start() }" />
      </section>
    </main>

    <!-- Settings Modal -->
    <SettingsModal v-if="showSettings" @close="showSettings = false" />

    <!-- Overlay to close user panel on outside click -->
    <div v-if="showUserPanel" class="user-panel-overlay" @click="showUserPanel = false"></div>
  </div>
</template>

<style scoped>
.app {
  position: relative;
  min-height: 100vh;
  overflow: hidden;
}

.app__bg {
  position: fixed;
  inset: 0;
  background:
    radial-gradient(ellipse at 20% 50%, rgba(var(--color-primary-rgb, 192, 57, 43), 0.08) 0%, transparent 50%),
    radial-gradient(ellipse at 80% 20%, rgba(var(--color-primary-rgb, 192, 57, 43), 0.05) 0%, transparent 50%),
    radial-gradient(ellipse at 50% 100%, rgba(var(--color-primary-rgb, 192, 57, 43), 0.04) 0%, transparent 50%);
  z-index: 0;
  transition: background 0.8s ease;
}

.app__glow {
  position: fixed;
  top: 30%;
  left: 50%;
  transform: translate(-50%, -50%);
  width: 500px;
  height: 500px;
  background: radial-gradient(circle, var(--color-primary) 0%, transparent 70%);
  opacity: 0.03;
  z-index: 0;
  pointer-events: none;
  transition: opacity 0.8s ease;
}

.app-header {
  position: relative;
  z-index: 200;
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 16px 24px;
  max-width: 1100px;
  margin: 0 auto;
  width: 100%;
}

.app-header__left {
  display: flex;
  align-items: center;
}

.app-header__logo {
  font-size: 1.15rem;
  font-weight: 600;
  color: var(--text-primary);
  margin: 0;
  display: flex;
  align-items: center;
  gap: 8px;
}

.logo-icon {
  font-size: 1.4rem;
}

.app-header__right {
  display: flex;
  align-items: center;
  gap: 10px;
}

.user-greeting {
  background: var(--tint-sm);
  border: 1px solid var(--tint-lg);
  color: var(--text-secondary);
  height: 38px;
  padding: 0 14px;
  border-radius: 10px;
  cursor: pointer;
  font-size: 0.875rem;
  font-weight: 500;
  transition: all 0.2s ease;
  white-space: nowrap;
}

.user-greeting:hover {
  background: var(--border-base);
  color: var(--text-primary);
  border-color: var(--border-strong);
}

.user-panel-wrapper {
  position: relative;
}

.user-dropdown {
  position: absolute;
  top: calc(100% + 10px);
  right: 0;
  width: 380px;
  background: var(--surface-card);
  border: 1px solid var(--border-soft);
  border-radius: 16px;
  padding: 16px;
  backdrop-filter: blur(20px);
  box-shadow: 0 8px 32px rgba(0, 0, 0, 0.15);
  z-index: 100;
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.user-dropdown__logout {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  width: 100%;
  padding: 10px 16px;
  background: var(--tint-sm);
  border: 1px solid var(--tint-lg);
  border-radius: 10px;
  color: var(--text-secondary);
  font-size: 0.875rem;
  font-weight: 500;
  cursor: pointer;
  transition: all 0.2s ease;
}

.user-dropdown__logout:hover {
  background: rgba(192, 57, 43, 0.1);
  border-color: rgba(192, 57, 43, 0.3);
  color: #c0392b;
}

.user-panel-overlay {
  position: fixed;
  inset: 0;
  z-index: 50;
}

.icon-btn {
  background: var(--tint-sm);
  border: 1px solid var(--tint-lg);
  color: var(--text-secondary);
  width: 38px;
  height: 38px;
  border-radius: 10px;
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  transition: all 0.2s ease;
}

.icon-btn:hover {
  background: var(--border-base);
  color: var(--text-primary);
  border-color: var(--border-strong);
}

.app-main {
  position: relative;
  z-index: 10;
  display: flex;
  flex-direction: column;
  align-items: center;
  max-width: 600px;
  margin: 0 auto;
  padding: 20px 24px 40px;
  gap: 24px;
}

.timer-section {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 24px;
  padding: 40px 0 0;
  width: 100%;
}

.session-counter {
  font-size: 0.82rem;
  color: var(--text-muted);
  font-weight: 500;
  letter-spacing: 1px;
  text-transform: uppercase;
}

.active-task-name {
  font-size: 1.1rem;
  color: var(--color-primary);
  font-weight: 600;
  margin-top: -12px;
  text-align: center;
  max-width: 320px;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
  animation: fadeIn 0.3s cubic-bezier(0.4, 0, 0.2, 1);
}

@keyframes fadeIn {
  from {
    opacity: 0;
    transform: translateY(-4px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

.task-section {
  width: 100%;
}

@media (max-width: 860px) {
  .timer-section {
    padding: 20px 0 0;
  }
}

@media (max-width: 480px) {
  .app-header {
    padding: 12px 16px;
  }

  .app-main {
    padding: 10px 16px 30px;
  }
}
</style>
