import { useSyncExternalStore } from 'react'

const KEY = 'odw.springwind.won'
const listeners = new Set<() => void>()

function read(): boolean {
  try {
    return typeof window !== 'undefined' && window.localStorage.getItem(KEY) === '1'
  } catch {
    return false
  }
}

let won = read()

function emit() {
  listeners.forEach((cb) => cb())
}

function refresh() {
  const next = read()
  if (next !== won) {
    won = next
    emit()
  }
}

if (typeof window !== 'undefined') {
  window.addEventListener('storage', (event) => {
    if (event.key === KEY) refresh()
  })
  window.addEventListener('focus', refresh)
  window.addEventListener('pageshow', refresh)
  document.addEventListener('visibilitychange', () => {
    if (!document.hidden) refresh()
  })
}

function subscribe(cb: () => void) {
  listeners.add(cb)
  return () => {
    listeners.delete(cb)
  }
}

export function useSpringWindWon(): boolean {
  return useSyncExternalStore(
    subscribe,
    () => won,
    () => won,
  )
}
