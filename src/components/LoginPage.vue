<script setup>
import { ref, computed } from 'vue'
import { useI18n } from 'vue-i18n'
import { useAuth } from '../composables/useAuth'

const { t } = useI18n()
const { login } = useAuth()

const name = ref('')
const email = ref('')
const isSubmitting = ref(false)
const touched = ref({ name: false, email: false })

const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

const nameError = computed(() => {
  if (!touched.value.name) return ''
  if (!name.value.trim()) return t('login.nameRequired')
  if (name.value.trim().length < 2) return t('login.nameTooShort')
  return ''
})

const emailError = computed(() => {
  if (!touched.value.email) return ''
  if (!email.value.trim()) return t('login.emailRequired')
  if (!emailRegex.test(email.value.trim())) return t('login.emailInvalid')
  return ''
})

const isValid = computed(() => {
  const trimmed = name.value.trim()
  return name.value.trim().length >= 2 && emailRegex.test(email.value.trim())
})

async function handleSubmit() {
  touched.value = { name: true, email: true }
  if (!isValid.value) return

  isSubmitting.value = true

  // Brief animation delay for polish
  await new Promise(resolve => setTimeout(resolve, 600))

  login(name.value, email.value)
}
</script>

<template>
  <div class="login-page">
    <!-- Animated background -->
    <div class="login-bg">
      <div class="login-bg__orb login-bg__orb--1"></div>
      <div class="login-bg__orb login-bg__orb--2"></div>
      <div class="login-bg__orb login-bg__orb--3"></div>
    </div>

    <div class="login-container">
      <!-- Logo & Welcome -->
      <div class="login-header">
        <div class="login-logo">
          <span class="login-logo__icon">🍅</span>
          <div class="login-logo__ring"></div>
        </div>
        <h1 class="login-title">{{ t('login.welcome') }}</h1>
        <p class="login-subtitle">{{ t('login.subtitle') }}</p>
      </div>

      <!-- Login Form -->
      <form class="login-form" @submit.prevent="handleSubmit">
        <div class="form-group" :class="{ 'has-error': nameError }">
          <label class="form-label" for="login-name">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
              <path d="M20 21v-2a4 4 0 00-4-4H8a4 4 0 00-4 4v2"/>
              <circle cx="12" cy="7" r="4"/>
            </svg>
            {{ t('login.name') }}
          </label>
          <input
            id="login-name"
            v-model="name"
            class="form-input"
            type="text"
            :placeholder="t('login.namePlaceholder')"
            autocomplete="name"
            @blur="touched.name = true"
            maxlength="40"
          />
          <Transition name="error">
            <span v-if="nameError" class="form-error">{{ nameError }}</span>
          </Transition>
        </div>

        <div class="form-group" :class="{ 'has-error': emailError }">
          <label class="form-label" for="login-email">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
              <rect x="2" y="4" width="20" height="16" rx="2"/>
              <path d="M22 7l-8.97 5.7a1.94 1.94 0 01-2.06 0L2 7"/>
            </svg>
            {{ t('login.email') }}
          </label>
          <input
            id="login-email"
            v-model="email"
            class="form-input"
            type="email"
            :placeholder="t('login.emailPlaceholder')"
            autocomplete="email"
            @blur="touched.email = true"
            maxlength="60"
          />
          <Transition name="error">
            <span v-if="emailError" class="form-error">{{ emailError }}</span>
          </Transition>
        </div>

        <button
          type="submit"
          class="login-btn"
          :class="{ 'is-loading': isSubmitting }"
          :disabled="isSubmitting"
        >
          <span v-if="!isSubmitting" class="login-btn__content">
            {{ t('login.start') }}
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5">
              <path d="M5 12h14M12 5l7 7-7 7"/>
            </svg>
          </span>
          <span v-else class="login-btn__spinner"></span>
        </button>
      </form>

      <!-- Features -->
      <div class="login-features">
        <div class="login-feature">
          <span class="login-feature__icon">⏱</span>
          <span class="login-feature__text">{{ t('login.feature1') }}</span>
        </div>
        <div class="login-feature">
          <span class="login-feature__icon">📊</span>
          <span class="login-feature__text">{{ t('login.feature2') }}</span>
        </div>
        <div class="login-feature">
          <span class="login-feature__icon">🎯</span>
          <span class="login-feature__text">{{ t('login.feature3') }}</span>
        </div>
      </div>
    </div>
  </div>
</template>

<style scoped>
.login-page {
  min-height: 100vh;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 24px;
  position: relative;
  overflow: hidden;
}

/* ---- Animated background orbs ---- */
.login-bg {
  position: fixed;
  inset: 0;
  z-index: 0;
  pointer-events: none;
}

.login-bg__orb {
  position: absolute;
  border-radius: 50%;
  filter: blur(80px);
  opacity: 0.35;
}

.login-bg__orb--1 {
  width: 400px;
  height: 400px;
  background: #c0392b;
  top: -10%;
  left: -5%;
  animation: orb-float 12s ease-in-out infinite;
}

.login-bg__orb--2 {
  width: 300px;
  height: 300px;
  background: #2980b9;
  bottom: -5%;
  right: -5%;
  animation: orb-float 15s ease-in-out infinite reverse;
}

.login-bg__orb--3 {
  width: 200px;
  height: 200px;
  background: #27ae60;
  top: 50%;
  left: 60%;
  animation: orb-float 10s ease-in-out infinite 2s;
}

@keyframes orb-float {
  0%, 100% { transform: translate(0, 0) scale(1); }
  25% { transform: translate(30px, -40px) scale(1.05); }
  50% { transform: translate(-20px, 20px) scale(0.95); }
  75% { transform: translate(15px, 30px) scale(1.02); }
}

/* ---- Container ---- */
.login-container {
  position: relative;
  z-index: 10;
  width: 100%;
  max-width: 400px;
  animation: fade-up 0.7s cubic-bezier(0.16, 1, 0.3, 1);
}

@keyframes fade-up {
  from {
    opacity: 0;
    transform: translateY(20px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

/* ---- Logo ---- */
.login-header {
  text-align: center;
  margin-bottom: 36px;
}

.login-logo {
  position: relative;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 80px;
  height: 80px;
  margin-bottom: 20px;
}

.login-logo__icon {
  font-size: 3rem;
  z-index: 2;
  animation: logo-bounce 2s ease-in-out infinite;
}

@keyframes logo-bounce {
  0%, 100% { transform: translateY(0); }
  50% { transform: translateY(-6px); }
}

.login-logo__ring {
  position: absolute;
  inset: 0;
  border-radius: 50%;
  border: 2px solid rgba(192, 57, 43, 0.3);
  animation: ring-pulse 3s ease-in-out infinite;
}

@keyframes ring-pulse {
  0%, 100% { transform: scale(1); opacity: 0.3; }
  50% { transform: scale(1.15); opacity: 0.6; }
}

.login-title {
  font-size: 1.8rem;
  font-weight: 700;
  color: var(--text-primary);
  margin: 0 0 8px;
  letter-spacing: -0.5px;
}

.login-subtitle {
  font-size: 0.92rem;
  color: var(--text-secondary);
  margin: 0;
  line-height: 1.5;
}

/* ---- Form ---- */
.login-form {
  background: var(--border-faint);
  border: 1px solid var(--border-soft);
  border-radius: 20px;
  padding: 28px 24px;
  backdrop-filter: blur(24px);
  display: flex;
  flex-direction: column;
  gap: 20px;
  margin-bottom: 28px;
}

.form-group {
  display: flex;
  flex-direction: column;
  gap: 6px;
}

.form-label {
  display: flex;
  align-items: center;
  gap: 6px;
  font-size: 0.82rem;
  font-weight: 500;
  color: var(--text-secondary);
  letter-spacing: 0.3px;
}

.form-input {
  background: var(--tint-sm);
  border: 1px solid var(--border-base);
  border-radius: 12px;
  padding: 13px 16px;
  color: var(--text-primary);
  font-family: inherit;
  font-size: 0.92rem;
  outline: none;
  transition: all 0.25s ease;
}

.form-input::placeholder {
  color: var(--text-muted);
}

.form-input:focus {
  border-color: var(--color-primary);
  background: var(--tint-lg);
  box-shadow: 0 0 0 3px rgba(192, 57, 43, 0.12);
}

.has-error .form-input {
  border-color: #e74c3c;
}

.has-error .form-input:focus {
  box-shadow: 0 0 0 3px rgba(231, 76, 60, 0.15);
}

.form-error {
  font-size: 0.75rem;
  color: #e74c3c;
  padding-left: 2px;
}

.error-enter-active,
.error-leave-active {
  transition: all 0.2s ease;
}
.error-enter-from,
.error-leave-to {
  opacity: 0;
  transform: translateY(-4px);
}

/* ---- Submit Button ---- */
.login-btn {
  width: 100%;
  padding: 15px;
  border: none;
  border-radius: 14px;
  background: linear-gradient(135deg, #c0392b 0%, #e74c3c 100%);
  color: #fff;
  font-family: inherit;
  font-size: 1rem;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
  position: relative;
  overflow: hidden;
  margin-top: 4px;
}

.login-btn::before {
  content: '';
  position: absolute;
  inset: 0;
  background: linear-gradient(135deg, transparent 0%, rgba(255,255,255,0.1) 100%);
  opacity: 0;
  transition: opacity 0.3s ease;
}

.login-btn:hover:not(:disabled) {
  transform: translateY(-2px);
  box-shadow: 0 8px 30px rgba(192, 57, 43, 0.35);
}

.login-btn:hover::before {
  opacity: 1;
}

.login-btn:active:not(:disabled) {
  transform: translateY(0);
}

.login-btn:disabled {
  cursor: not-allowed;
}

.login-btn__content {
  display: inline-flex;
  align-items: center;
  gap: 8px;
}

.login-btn__spinner {
  display: inline-block;
  width: 22px;
  height: 22px;
  border: 2.5px solid rgba(255, 255, 255, 0.3);
  border-top-color: #fff;
  border-radius: 50%;
  animation: spin 0.6s linear infinite;
}

@keyframes spin {
  to { transform: rotate(360deg); }
}

/* ---- Features ---- */
.login-features {
  display: flex;
  justify-content: center;
  gap: 24px;
  flex-wrap: wrap;
}

.login-feature {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 6px;
  opacity: 0;
  animation: fade-up 0.5s ease forwards;
}

.login-feature:nth-child(1) { animation-delay: 0.3s; }
.login-feature:nth-child(2) { animation-delay: 0.45s; }
.login-feature:nth-child(3) { animation-delay: 0.6s; }

.login-feature__icon {
  font-size: 1.3rem;
}

.login-feature__text {
  font-size: 0.72rem;
  color: var(--text-muted);
  text-align: center;
  letter-spacing: 0.3px;
  text-transform: uppercase;
  font-weight: 500;
}

@media (max-width: 480px) {
  .login-title {
    font-size: 1.5rem;
  }

  .login-form {
    padding: 22px 18px;
  }

  .login-features {
    gap: 16px;
  }
}
</style>
