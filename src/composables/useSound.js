import { useSettings } from './useSettings'

export function useSound() {
  const { settings } = useSettings()
  let audioContext = null

  function getAudioContext() {
    if (!audioContext) {
      audioContext = new (window.AudioContext || window.webkitAudioContext)()
    }
    return audioContext
  }

  function playAlarm() {
    if (!settings.value.sound) return

    try {
      const ctx = getAudioContext()
      const vol = settings.value.volume / 100

      // Play a melodic alarm sequence
      const notes = [523.25, 659.25, 783.99, 659.25, 523.25]
      const duration = 0.15
      const gap = 0.05

      notes.forEach((freq, i) => {
        const osc = ctx.createOscillator()
        const gain = ctx.createGain()

        osc.type = 'sine'
        osc.frequency.value = freq

        gain.gain.setValueAtTime(0, ctx.currentTime + i * (duration + gap))
        gain.gain.linearRampToValueAtTime(vol * 0.3, ctx.currentTime + i * (duration + gap) + 0.02)
        gain.gain.linearRampToValueAtTime(0, ctx.currentTime + i * (duration + gap) + duration)

        osc.connect(gain)
        gain.connect(ctx.destination)

        osc.start(ctx.currentTime + i * (duration + gap))
        osc.stop(ctx.currentTime + i * (duration + gap) + duration)
      })
    } catch (e) {
      console.warn('Sound playback failed:', e)
    }
  }

  function playTick() {
    if (!settings.value.sound) return

    try {
      const ctx = getAudioContext()
      const vol = settings.value.volume / 100

      const osc = ctx.createOscillator()
      const gain = ctx.createGain()

      osc.type = 'sine'
      osc.frequency.value = 800

      gain.gain.setValueAtTime(vol * 0.05, ctx.currentTime)
      gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.05)

      osc.connect(gain)
      gain.connect(ctx.destination)

      osc.start(ctx.currentTime)
      osc.stop(ctx.currentTime + 0.05)
    } catch (e) {
      console.warn('Tick playback failed:', e)
    }
  }

  return { playAlarm, playTick }
}
