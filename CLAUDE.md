# Pomodoro Timer — CLAUDE.md

---

## 🛠 Bash Komutları

```bash
npm run dev          # Geliştirme sunucusunu başlat (Vite)
npm run build        # Production build
npm run preview      # Build önizleme
npm run typecheck    # Tip kontrolü (eğer TypeScript eklersen)
```

---

## 📐 Proje Yapısı

```
src/
  components/     ← Vue bileşenleri (TimerDisplay, TaskList, SettingsModal, ...)
  composables/    ← Tüm logic burada (useTimer, useTasks, useSettings, useStats)
  locales/        ← i18n dosyaları (en.json, de.json)
  assets/
    sounds/       ← alarm.mp3, tick.mp3
  i18n.js         ← vue-i18n kurulumu
  App.vue
  main.js
```

---

## ⚙️ Tech Stack

- **Framework:** Vue 3 (Composition API, `<script setup>`)
- **Build:** Vite
- **i18n:** vue-i18n@9
- **Styling:** CSS Variables (SCSS)
- **State:** composables + localStorage 

---

## 📏 Kod Stili

- Her zaman `<script setup>` kullan, Options API kullanma
- Logic'i composable'lara taşı, bileşenler sadece UI içersin
- ES modules kullan (`import/export`), CommonJS (`require`) kullanma
- Destructure imports: `import { ref, computed } from 'vue'`
- CSS class isimleri: kebab-case (`timer-display`, `task-item`)
- Composable isimleri: `use` prefix ile (`useTimer`, useTasks`)
- Her composable tek bir sorumluluk taşısın

---

## 🌍 i18n Kuralları

- Hardcoded Türkçe/İngilizce/Almanca metin kullanma — her şey key üzerinden
- Dil dosyaları: `src/locales/en.json` ve `src/locales/de.json`
- Bileşende metin eklerken her iki dil dosyasına da ekle
- Kullanım: `{{ t('timer.start') }}` veya `t('tasks.placeholder')`
- Aktif dil `localStorage` key'i: `'lang'` (varsayılan: `'de'`)

---

## 💾 localStorage Yapısı

| Key | İçerik |
|-----|--------|
| `lang` | `'de'` veya `'en'` |
| `tasks` | JSON array — görev listesi |
| `settings` | JSON object — kullanıcı ayarları |
| `statsLog` | JSON object — `{ "2026-05-28": 4, ... }` |

---

## ⏱ Timer Kuralları

- `setInterval` kullanan her composable `onUnmounted` içinde `clearInterval` yapmalı
- Sekme arka plana geçince timer durmamalı — `visibilitychange` event'ini handle et
- Her pomodoro bitişinde `document.title` güncelle: `"25:00 — Pomodoro"` formatı
- Mod geçişlerinde CSS variable `--color-primary` güncellenmeli

---

## 🔔 Browser API Kullanımı

- `Notification API`: izin istenmeden bildirim gönderme
- `Web Audio API` veya `<audio>` elementi: ses için
- `localStorage`: tüm persist işlemleri için
- `document.title`: aktif timer süresini göster

---

## ✅ Yeni Özellik Eklerken

1. Önce logic'i composable'a yaz
2. Composable'ı bileşende import et
3. Hem `en.json` hem `de.json`'a metinleri ekle
4. localStorage'a persist gerekiyorsa `watch` ile kaydet
5. `npm run dev` ile çalıştığını doğrula

---

## 🚫 Yapılmaması Gerekenler

- `Options API` kullanma
- Hardcoded UI metni kullanma
- Doğrudan `localStorage` yerine composable dışından state değiştirme
- CSS framework (Tailwind, Bootstrap) ekleme — mevcut CSS variables sistemi yeterli
- Backend veya veritabanı ekleme — her şey localStorage ile çalışıyor

---

## 🎨 Tema Sistemi

Mod değişince bu CSS variable'lar güncellenir:

```css
--color-primary       ← aktif mod rengi
--color-primary-light ← hover/accent tonu
```

Mod → renk eşleşmesi:
- `pomodoro` → `#c0392b`
- `shortBreak` → `#27ae60`
- `longBreak` → `#2980b9`

---

## 📋 Mevcut Bileşenler

| Bileşen | Görev |
|---------|-------|
| `TimerDisplay.vue` | Sayacı gösterir (MM:SS) |
| `TimerControls.vue` | Start / Pause / Reset butonları |
| `ModeSelector.vue` | Mod sekmeleri (Pomodoro / Kısa / Uzun) |
| `TaskList.vue` | Görev listesi wrapper |
| `TaskItem.vue` | Tek görev satırı |
| `SettingsModal.vue` | Ayarlar popup |
| `StatsPanel.vue` | Günlük istatistik |
| `LanguageSwitch.vue` | DE / EN toggle |

---

## 📦 Composables

| Composable | Sorumluluk |
|------------|-----------|
| `useTimer.js` | Interval, mod geçişi, süre hesaplama |
| `useTasks.js` | CRUD, localStorage persist |
| `useSettings.js` | Kullanıcı tercihleri, defaults |
| `useStats.js` | Günlük/haftalık log |
| `useSound.js` | Alarm ve tick sesleri |
| `useNotifications.js` | Browser Notification API |
