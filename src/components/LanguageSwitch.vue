<script setup>
import { useI18n } from 'vue-i18n'

const { locale, t } = useI18n()

function setLang(lang) {
  locale.value = lang
  localStorage.setItem('lang', lang)
}
</script>

<template>
  <div class="language-switch">
    <button
      class="language-switch__btn"
      :class="{ active: locale === 'de' }"
      @click="setLang('de')"
    >
      {{ t('language.de') }}
    </button>
    <button
      class="language-switch__btn"
      :class="{ active: locale === 'en' }"
      @click="setLang('en')"
    >
      {{ t('language.en') }}
    </button>
  </div>
</template>

<style scoped>
.language-switch {
  display: flex;
  background: var(--tint-sm);
  border-radius: 8px;
  padding: 3px;
  gap: 2px;
}

.language-switch__btn {
  padding: 5px 12px;
  border: none;
  border-radius: 6px;
  background: transparent;
  color: var(--text-muted);
  cursor: pointer;
  font-family: inherit;
  font-size: 0.75rem;
  font-weight: 600;
  letter-spacing: 0.5px;
  transition: all 0.2s ease;
}

.language-switch__btn:hover {
  color: var(--text-primary);
}

.language-switch__btn.active {
  background: var(--tint-xl);
  color: var(--text-primary);
}
</style>
