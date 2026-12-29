import { useSyncExternalStore } from 'react'

// 全局轻提示
export interface ToastState {
  message: string
  key: number
}

let toastSnapshot: ToastState = { message: '', key: 0 }
let toastTimer: ReturnType<typeof setTimeout> | undefined
const toastListeners = new Set<() => void>()

function emitToast(next: ToastState) {
  toastSnapshot = next
  toastListeners.forEach((cb) => cb())
}

export function showToast(message: string, duration = 1800) {
  emitToast({ message, key: toastSnapshot.key + 1 })
  if (toastTimer) clearTimeout(toastTimer)
  toastTimer = setTimeout(() => {
    emitToast({ message: '', key: toastSnapshot.key + 1 })
  }, duration)
}

function subscribeToast(cb: () => void) {
  toastListeners.add(cb)
  return () => {
    toastListeners.delete(cb)
  }
}

export function useToast() {
  return useSyncExternalStore(
    subscribeToast,
    () => toastSnapshot,
    () => toastSnapshot,
  )
}
