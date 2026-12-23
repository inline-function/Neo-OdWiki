import { useSyncExternalStore } from 'react'

export const GATE_TOAST = '不给你看半成品文本AwA'

// 调试模式：页脚 OverdoseWiki 连点三下开启，开启后再点一下关闭（不持久化）
let debugMode = false
const debugListeners = new Set<() => void>()

export function isDebugMode() {
  return debugMode
}

export function setDebugMode(on: boolean) {
  if (debugMode === on) return
  debugMode = on
  debugListeners.forEach((cb) => cb())
}

function subscribeDebug(cb: () => void) {
  debugListeners.add(cb)
  return () => {
    debugListeners.delete(cb)
  }
}

export function useDebugMode() {
  return useSyncExternalStore(
    subscribeDebug,
    () => debugMode,
    () => debugMode,
  )
}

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
