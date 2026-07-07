<script setup>
import { ref, watch } from 'vue'
import { useI18n } from 'vue-i18n'
import { useSettings } from '../composables/useSettings'

const { t } = useI18n()
const { settings, updateSettings, DEFAULTS } = useSettings()

const emit = defineEmits(['close'])

const localSettings = ref({ ...settings.value })

function save() {
  updateSettings(localSettings.value)
  emit('close')
}

function cancel() {
  localSettings.value = { ...settings.value }
  emit('close')
}

function handleOverlayClick(e) {
  if (e.target === e.currentTarget) {
    cancel()
  }
}
</script>

<template>
  <Teleport to="body">
    <Transition name="modal">
      <div class="modal-overlay" @click="handleOverlayClick">
        <div class="modal" @click.stop>
          <div class="modal__header">
            <h3 class="modal__title">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                <circle cx="12" cy="12" r="3"/>
                <path d="M19.4 15a1.65 1.65 0 00.33 1.82l.06.06a2 2 0 010 2.83 2 2 0 01-2.83 0l-.06-.06a1.65 1.65 0 00-1.82-.33 1.65 1.65 0 00-1 1.51V21a2 2 0 01-2 2 2 2 0 01-2-2v-.09A1.65 1.65 0 009 19.4a1.65 1.65 0 00-1.82.33l-.06.06a2 2 0 01-2.83 0 2 2 0 010-2.83l.06-.06A1.65 1.65 0 004.68 15a1.65 1.65 0 00-1.51-1H3a2 2 0 01-2-2 2 2 0 012-2h.09A1.65 1.65 0 004.6 9a1.65 1.65 0 00-.33-1.82l-.06-.06a2 2 0 010-2.83 2 2 0 012.83 0l.06.06A1.65 1.65 0 009 4.68a1.65 1.65 0 001-1.51V3a2 2 0 012-2 2 2 0 012 2v.09a1.65 1.65 0 001 1.51 1.65 1.65 0 001.82-.33l.06-.06a2 2 0 012.83 0 2 2 0 010 2.83l-.06.06A1.65 1.65 0 0019.4 9a1.65 1.65 0 001.51 1H21a2 2 0 012 2 2 2 0 01-2 2h-.09a1.65 1.65 0 00-1.51 1z"/>
              </svg>
              {{ t('settings.title') }}
            </h3>
            <button class="modal__close" @click="cancel">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                <line x1="18" y1="6" x2="6" y2="18"/>
                <line x1="6" y1="6" x2="18" y2="18"/>
              </svg>
            </button>
          </div>

          <div class="modal__body">
            <!-- Timer Durations -->
            <div class="setting-group">
              <label class="setting-label">{{ t('settings.pomodoro') }}</label>
              <div class="setting-control">
                <input type="range" v-model.number="localSettings.pomodoro" min="1" max="60" class="slider" />
                <span class="setting-value">{{ localSettings.pomodoro }} {{ t('settings.minutes') }}</span>
              </div>
            </div>

            <div class="setting-group">
              <label class="setting-label">{{ t('settings.shortBreak') }}</label>
              <div class="setting-control">
                <input type="range" v-model.number="localSettings.shortBreak" min="1" max="30" class="slider" />
                <span class="setting-value">{{ localSettings.shortBreak }} {{ t('settings.minutes') }}</span>
              </div>
            </div>

            <div class="setting-group">
              <label class="setting-label">{{ t('settings.longBreak') }}</label>
              <div class="setting-control">
                <input type="range" v-model.number="localSettings.longBreak" min="1" max="60" class="slider" />
                <span class="setting-value">{{ localSettings.longBreak }} {{ t('settings.minutes') }}</span>
              </div>
            </div>

            <div class="setting-group">
              <label class="setting-label">{{ t('settings.longBreakInterval') }}</label>
              <div class="setting-control">
                <input type="range" v-model.number="localSettings.longBreakInterval" min="2" max="8" class="slider" />
                <span class="setting-value">{{ localSettings.longBreakInterval }} {{ t('settings.sessions') }}</span>
              </div>
            </div>

            <div class="setting-divider"></div>

            <!-- Toggles -->
            <div class="setting-group setting-group--toggle">
              <label class="setting-label">{{ t('settings.autoStartBreaks') }}</label>
              <label class="toggle">
                <input type="checkbox" v-model="localSettings.autoStartBreaks" />
                <span class="toggle__slider"></span>
              </label>
            </div>

            <div class="setting-group setting-group--toggle">
              <label class="setting-label">{{ t('settings.autoStartPomodoros') }}</label>
              <label class="toggle">
                <input type="checkbox" v-model="localSettings.autoStartPomodoros" />
                <span class="toggle__slider"></span>
              </label>
            </div>

            <div class="setting-divider"></div>

            <!-- Sound & Notifications -->
            <div class="setting-group setting-group--toggle">
              <label class="setting-label">{{ t('settings.sound') }}</label>
              <label class="toggle">
                <input type="checkbox" v-model="localSettings.sound" />
                <span class="toggle__slider"></span>
              </label>
            </div>

            <div class="setting-group" v-if="localSettings.sound">
              <label class="setting-label">{{ t('settings.volume') }}</label>
              <div class="setting-control">
                <input type="range" v-model.number="localSettings.volume" min="0" max="100" class="slider" />
                <span class="setting-value">{{ localSettings.volume }}%</span>
              </div>
            </div>

            <div class="setting-group setting-group--toggle">
              <label class="setting-label">{{ t('settings.notifications') }}</label>
              <label class="toggle">
                <input type="checkbox" v-model="localSettings.notifications" />
                <span class="toggle__slider"></span>
              </label>
            </div>
          </div>

          <div class="modal__footer">
            <button class="btn btn--ghost-modal" @click="cancel">{{ t('settings.cancel') }}</button>
            <button class="btn btn--save" @click="save">{{ t('settings.save') }}</button>
          </div>
        </div>
      </div>
    </Transition>
  </Teleport>
</template>

<style scoped>
.modal-overlay {
  position: fixed;
  inset: 0;
  background: rgba(0, 0, 0, 0.6);
  backdrop-filter: blur(8px);
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 100;
  padding: 20px;
}

.modal {
  background: var(--surface-elevated);
  border-radius: 20px;
  width: 100%;
  max-width: 440px;
  max-height: 85vh;
  overflow: hidden;
  display: flex;
  flex-direction: column;
  border: 1px solid var(--tint-lg);
  box-shadow: 0 20px 60px rgba(0, 0, 0, 0.3);
}

.modal__header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 20px 24px 16px;
  border-bottom: 1px solid var(--border-soft);
}

.modal__title {
  display: flex;
  align-items: center;
  gap: 10px;
  font-size: 1.1rem;
  font-weight: 600;
  color: var(--text-primary);
  margin: 0;
}

.modal__close {
  background: none;
  border: none;
  color: var(--text-muted);
  cursor: pointer;
  padding: 6px;
  border-radius: 8px;
  transition: all 0.2s ease;
  display: flex;
}

.modal__close:hover {
  background: var(--tint-lg);
  color: var(--text-primary);
}

.modal__body {
  padding: 20px 24px;
  overflow-y: auto;
  flex: 1;
}

.setting-group {
  margin-bottom: 18px;
}

.setting-group--toggle {
  display: flex;
  align-items: center;
  justify-content: space-between;
}

.setting-label {
  display: block;
  font-size: 0.85rem;
  color: var(--text-secondary);
  margin-bottom: 8px;
}

.setting-group--toggle .setting-label {
  margin-bottom: 0;
}

.setting-control {
  display: flex;
  align-items: center;
  gap: 14px;
}

.slider {
  flex: 1;
  -webkit-appearance: none;
  appearance: none;
  height: 5px;
  background: var(--border-base);
  border-radius: 3px;
  outline: none;
}

.slider::-webkit-slider-thumb {
  -webkit-appearance: none;
  appearance: none;
  width: 18px;
  height: 18px;
  border-radius: 50%;
  background: var(--color-primary);
  cursor: pointer;
  box-shadow: 0 2px 6px rgba(0, 0, 0, 0.3);
  transition: transform 0.15s ease;
}

.slider::-webkit-slider-thumb:hover {
  transform: scale(1.15);
}

.setting-value {
  font-size: 0.85rem;
  color: var(--text-primary);
  font-weight: 500;
  min-width: 55px;
  text-align: right;
  font-variant-numeric: tabular-nums;
}

.setting-divider {
  height: 1px;
  background: var(--border-soft);
  margin: 18px 0;
}

/* Toggle switch */
.toggle {
  position: relative;
  display: inline-block;
  width: 44px;
  height: 24px;
  cursor: pointer;
}

.toggle input {
  opacity: 0;
  width: 0;
  height: 0;
}

.toggle__slider {
  position: absolute;
  inset: 0;
  background: var(--border-base);
  border-radius: 24px;
  transition: all 0.3s ease;
}

.toggle__slider::before {
  content: '';
  position: absolute;
  width: 18px;
  height: 18px;
  border-radius: 50%;
  background: #fff;
  top: 3px;
  left: 3px;
  transition: transform 0.3s ease;
}

.toggle input:checked + .toggle__slider {
  background: var(--color-primary);
}

.toggle input:checked + .toggle__slider::before {
  transform: translateX(20px);
}

.modal__footer {
  display: flex;
  justify-content: flex-end;
  gap: 10px;
  padding: 16px 24px 20px;
  border-top: 1px solid var(--border-soft);
}

.btn {
  border: none;
  border-radius: 10px;
  cursor: pointer;
  font-family: inherit;
  font-size: 0.88rem;
  font-weight: 500;
  padding: 10px 24px;
  transition: all 0.2s ease;
}

.btn--ghost-modal {
  background: var(--tint-md);
  color: var(--text-secondary);
}

.btn--ghost-modal:hover {
  background: var(--border-base);
  color: var(--text-primary);
}

.btn--save {
  background: var(--color-primary);
  color: #fff;
}

.btn--save:hover {
  background: var(--color-primary-light);
}

/* Transition */
.modal-enter-active,
.modal-leave-active {
  transition: all 0.3s ease;
}

.modal-enter-active .modal,
.modal-leave-active .modal {
  transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
}

.modal-enter-from,
.modal-leave-to {
  opacity: 0;
}

.modal-enter-from .modal,
.modal-leave-to .modal {
  transform: scale(0.95) translateY(10px);
  opacity: 0;
}
</style>
