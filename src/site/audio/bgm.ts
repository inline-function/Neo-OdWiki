import { asset } from '../asset'
import { TRACKS, type TrackId } from './tracks'

const FADE_MS = 800
const STOP_FADE_MS = 300
const TICK_MS = 40

let enabled = false
let requested: TrackId | null = null
let requestedOwner: number | null = null
let activeOwner: number | null = null
let currentTrack: TrackId | null = null
let currentAudio: HTMLAudioElement | null = null
let fadeTimer: number | null = null
let gen = 0
let ownerSeq = 0
let unlockBound = false
const live = new Set<HTMLAudioElement>()

export function createBgmOwner(): number {
  ownerSeq += 1
  return ownerSeq
}

function baseVolume(track: TrackId): number {
  return TRACKS[track]?.volume ?? 0.45
}

function setVol(audio: HTMLAudioElement, v: number) {
  audio.volume = Math.max(0, Math.min(1, v))
}

let lifecycleBound = false
function bindLifecycle() {
  if (lifecycleBound || typeof window === 'undefined') return
  lifecycleBound = true
  document.addEventListener('visibilitychange', () => {
    if (document.hidden) {
      for (const a of Array.from(live)) a.pause()
    } else if (enabled && currentAudio && currentAudio.paused) {
      attemptPlay(currentAudio)
    }
  })
  window.addEventListener('pagehide', () => {
    for (const a of Array.from(live)) a.pause()
  })
  window.addEventListener('pageshow', () => {
    if (enabled && currentAudio && currentAudio.paused) attemptPlay(currentAudio)
  })
}

function bindUnlock() {
  if (unlockBound || typeof window === 'undefined') return
  unlockBound = true
  const unlock = () => {
    window.removeEventListener('pointerdown', unlock, true)
    window.removeEventListener('keydown', unlock, true)
    unlockBound = false
    if (enabled && currentAudio && currentAudio.paused) {
      currentAudio.play().catch(() => {})
    }
  }
  window.addEventListener('pointerdown', unlock, true)
  window.addEventListener('keydown', unlock, true)
}

function attemptPlay(audio: HTMLAudioElement) {
  const p = audio.play()
  if (p && typeof p.catch === 'function') {
    p.catch(() => bindUnlock())
  }
}

function clearFade() {
  if (fadeTimer !== null && typeof window !== 'undefined') {
    window.clearInterval(fadeTimer)
    fadeTimer = null
  }
}

function pauseAll() {
  for (const a of Array.from(live)) {
    a.pause()
    live.delete(a)
  }
  currentAudio = null
  currentTrack = null
  activeOwner = null
}

function startTrack(track: TrackId, owner: number) {
  if (typeof window === 'undefined' || typeof Audio === 'undefined') return
  if (currentTrack === track && currentAudio) {
    activeOwner = owner
    if (currentAudio.paused) attemptPlay(currentAudio)
    return
  }
  const def = TRACKS[track]
  if (!def) return

  clearFade()
  gen += 1
  const token = gen
  const prev = currentAudio
  const prevVol = prev ? prev.volume : 0
  for (const a of Array.from(live)) {
    if (a !== prev) {
      a.pause()
      live.delete(a)
    }
  }
  const next = new Audio(asset(def.src))
  next.loop = true
  next.preload = 'auto'
  next.volume = 0
  live.add(next)
  currentAudio = next
  currentTrack = track
  activeOwner = owner
  attemptPlay(next)

  const steps = Math.max(1, Math.round(FADE_MS / TICK_MS))
  let step = 0
  fadeTimer = window.setInterval(() => {
    if (token !== gen) {
      clearFade()
      return
    }
    step += 1
    const p = Math.min(1, step / steps)
    if (prev) setVol(prev, prevVol * (1 - p))
    setVol(next, baseVolume(track) * p)
    if (p >= 1) {
      clearFade()
      if (prev) {
        prev.pause()
        live.delete(prev)
      }
    }
  }, TICK_MS)
}

function fadeOutCurrent(ms = STOP_FADE_MS) {
  if (typeof window === 'undefined') return
  clearFade()
  gen += 1
  const token = gen
  const audio = currentAudio
  const startVol = audio ? audio.volume : 0
  currentAudio = null
  currentTrack = null
  activeOwner = null
  if (!audio) {
    pauseAll()
    return
  }
  const steps = Math.max(1, Math.round(ms / TICK_MS))
  let step = 0
  fadeTimer = window.setInterval(() => {
    if (token !== gen) {
      clearFade()
      return
    }
    step += 1
    const p = Math.min(1, step / steps)
    setVol(audio, startVol * (1 - p))
    if (p >= 1) {
      clearFade()
      for (const a of Array.from(live)) {
        a.pause()
        live.delete(a)
      }
    }
  }, TICK_MS)
}

export function setBgmEnabled(on: boolean) {
  if (enabled === on) return
  enabled = on
  if (on) {
    if (requested && requestedOwner !== null) startTrack(requested, requestedOwner)
  } else {
    fadeOutCurrent()
  }
}

export function playBgm(track: TrackId, owner: number) {
  requested = track
  requestedOwner = owner
  if (enabled) startTrack(track, owner)
}

export function stopBgm(owner: number) {
  if (requestedOwner === owner) {
    requested = null
    requestedOwner = null
  }
  if (activeOwner === owner) {
    fadeOutCurrent()
  }
}

bindLifecycle()
