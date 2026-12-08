import type { RetroTheme } from '../components/retro/VenireProvider'

export type RetroSoundName = 'click' | 'confirm' | 'close' | 'error'

type AudioWindow = Window & typeof globalThis & { webkitAudioContext?: typeof AudioContext }

let context: AudioContext | null = null

function getContext() {
  if (typeof window === 'undefined') return null
  const AudioContextCtor = window.AudioContext ?? (window as AudioWindow).webkitAudioContext
  if (!AudioContextCtor) return null
  context ??= new AudioContextCtor()
  if (context.state === 'suspended') void context.resume()
  return context
}

export function playRetroSound(theme: RetroTheme, sound: RetroSoundName = 'click') {
  const audio = getContext()
  if (!audio) return

  const now = audio.currentTime
  const oscillator = audio.createOscillator()
  const gain = audio.createGain()
  const filter = audio.createBiquadFilter()
  oscillator.connect(filter)
  filter.connect(gain)
  gain.connect(audio.destination)
  filter.type = theme === '80s' ? 'lowpass' : 'highpass'
  filter.frequency.value = theme === '80s' ? 1800 : theme === 'web1' ? 3200 : 4200
  oscillator.type = theme === '80s' ? 'square' : theme === '90s' ? 'triangle' : theme === 'web1' ? 'sawtooth' : 'sine'

  const base = theme === '80s' ? 520 : theme === '90s' ? 220 : theme === 'web1' ? 380 : 660
  const frequency = sound === 'confirm' ? base * 1.5 : sound === 'close' ? base * 0.7 : sound === 'error' ? base * 0.45 : base
  oscillator.frequency.setValueAtTime(frequency, now)
  if (sound === 'confirm') oscillator.frequency.exponentialRampToValueAtTime(frequency * 1.35, now + 0.12)
  if (sound === 'error') oscillator.frequency.exponentialRampToValueAtTime(frequency * 0.65, now + 0.16)

  const duration = sound === 'click' ? 0.045 : sound === 'confirm' ? 0.2 : 0.14
  gain.gain.setValueAtTime(0.0001, now)
  gain.gain.exponentialRampToValueAtTime(theme === 'web2' ? 0.055 : 0.08, now + 0.008)
  gain.gain.exponentialRampToValueAtTime(0.0001, now + duration)
  oscillator.start(now)
  oscillator.stop(now + duration + 0.02)
}
