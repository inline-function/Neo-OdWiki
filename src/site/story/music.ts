let audio: HTMLAudioElement | null = null
let wanted = false
let unlockBound = false

function ensureAudio(): HTMLAudioElement {
  if (!audio) {
    audio = new Audio('/media/audio/story-bgm.mp3')
    audio.loop = true
    audio.preload = 'auto'
    audio.volume = 0.45
  }
  return audio
}

function bindUnlock() {
  if (unlockBound || typeof window === 'undefined') return
  unlockBound = true
  const resume = () => {
    window.removeEventListener('pointerdown', resume)
    window.removeEventListener('keydown', resume)
    unlockBound = false
    if (wanted) ensureAudio().play().catch(() => {})
  }
  window.addEventListener('pointerdown', resume, { once: true })
  window.addEventListener('keydown', resume, { once: true })
}

export function setStoryMusic(on: boolean) {
  wanted = on
  if (typeof window === 'undefined') return
  if (!on) {
    audio?.pause()
    return
  }
  const el = ensureAudio()
  const p = el.play()
  if (p && typeof p.catch === 'function') p.catch(() => bindUnlock())
}

export function pauseStoryMusic() {
  wanted = false
  audio?.pause()
}
