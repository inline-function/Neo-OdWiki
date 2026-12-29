import { useSyncExternalStore } from 'react'

export interface OsState {
  readMail: string[]
  music: boolean
}

const KEY = 'odw.os.v1'

const DEFAULT_STATE: OsState = {
  readMail: [],
  music: false,
}

function stringList(value: unknown): string[] {
  return Array.isArray(value) ? value.filter((item): item is string => typeof item === 'string') : []
}

function load(): OsState {
  try {
    const raw = localStorage.getItem(KEY)
    const parsed = raw ? (JSON.parse(raw) as Partial<OsState>) : {}
    return {
      readMail: stringList(parsed.readMail),
      music: parsed.music === true,
    }
  } catch {
    return { ...DEFAULT_STATE }
  }
}

let state: OsState = load()
const listeners = new Set<() => void>()

function emit() {
  listeners.forEach((cb) => cb())
}

function persist() {
  try {
    localStorage.setItem(KEY, JSON.stringify(state))
  } catch {
    // 浏览器禁用存储时只保留当前会话内的状态
  }
}

function subscribe(cb: () => void) {
  listeners.add(cb)
  return () => {
    listeners.delete(cb)
  }
}

export function useOsState(): OsState {
  return useSyncExternalStore(
    subscribe,
    () => state,
    () => state,
  )
}

function patchOs(patch: Partial<OsState>) {
  state = { ...state, ...patch }
  persist()
  emit()
}

export function markMailRead(id: string) {
  if (!state.readMail.includes(id)) {
    patchOs({ readMail: [...state.readMail, id] })
  }
}

export function toggleOsMusic() {
  patchOs({ music: !state.music })
}

export function resetOs() {
  state = { ...DEFAULT_STATE }
  persist()
  emit()
}
