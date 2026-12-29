import { useSyncExternalStore } from 'react'
import { ACCESS_LEVELS, DEFAULT_ACCESS_LEVEL, type AccessLevel } from './access'
import type { Locale } from './i18n'
import { normalizeStorySave } from './story/engine'
import type { StoryChapterSave, StorySave } from './story/types'

export type FontSize = 'sm' | 'md' | 'lg'

export interface LoginSession {
  username: string
  level: AccessLevel
}

export type MailStatus = 'idle' | 'notified' | 'dismissed'
export type DeepMailStatus = 'locked' | 'notified' | 'dismissed'

export interface Progress {
  consent: boolean
  read: string[]
  readEntries: string[]
  archived: string[]
  last?: string
  fontSize: FontSize
  reduceMotion: boolean
  locale: Locale
  accessLevel: AccessLevel
  login: LoginSession | null
  mailStatus: MailStatus
  deepMailStatus: DeepMailStatus
  ideInstalled: boolean
  story: StorySave
  storyMusic: boolean
  storyAuto: boolean
}

const KEY = 'odw.progress.v1'

const DEFAULT_PROGRESS: Progress = {
  consent: false,
  read: [],
  readEntries: [],
  archived: [],
  fontSize: 'md',
  reduceMotion: false,
  locale: 'zh',
  accessLevel: DEFAULT_ACCESS_LEVEL,
  login: null,
  mailStatus: 'idle',
  deepMailStatus: 'locked',
  ideInstalled: false,
  story: { chapters: {} },
  storyMusic: false,
  storyAuto: false,
}

function normalizeLocale(value: unknown): Locale | null {
  return value === 'en' || value === 'zh' ? value : null
}

function normalizeAccessLevel(value: unknown): AccessLevel {
  return typeof value === 'string' && (ACCESS_LEVELS as readonly string[]).includes(value)
    ? (value as AccessLevel)
    : DEFAULT_ACCESS_LEVEL
}

function normalizeLogin(value: unknown): LoginSession | null {
  if (!value || typeof value !== 'object') return null
  const login = value as Record<string, unknown>
  if (typeof login.username !== 'string' || typeof login.level !== 'string') return null
  if (!(ACCESS_LEVELS as readonly string[]).includes(login.level)) return null
  return { username: login.username, level: login.level as AccessLevel }
}

function normalizeMailStatus(value: unknown): MailStatus {
  if (value === 'open' || value === 'notified') return 'notified'
  return value === 'dismissed' ? 'dismissed' : 'idle'
}

function normalizeDeepMailStatus(value: unknown): DeepMailStatus {
  if (value === 'notified' || value === 'dismissed') return value
  return 'locked'
}

function load(): Progress {
  try {
    const raw = localStorage.getItem(KEY)
    const parsed = raw ? (JSON.parse(raw) as Partial<Progress>) : {}
    const queryLang =
      typeof window !== 'undefined' ? new URLSearchParams(window.location.search).get('lang') : null
    return {
      ...DEFAULT_PROGRESS,
      ...parsed,
      read: Array.isArray(parsed.read) ? parsed.read : [],
      readEntries: Array.isArray(parsed.readEntries)
        ? parsed.readEntries.filter((item): item is string => typeof item === 'string')
        : [],
      archived: Array.isArray(parsed.archived) ? parsed.archived : [],
      fontSize: parsed.fontSize === 'sm' || parsed.fontSize === 'lg' ? parsed.fontSize : 'md',
      reduceMotion: !!parsed.reduceMotion,
      consent: !!parsed.consent,
      locale: normalizeLocale(queryLang) ?? normalizeLocale(parsed.locale) ?? 'zh',
      accessLevel: normalizeAccessLevel(parsed.accessLevel),
      login: normalizeLogin(parsed.login),
      mailStatus: normalizeMailStatus(parsed.mailStatus),
      deepMailStatus: normalizeDeepMailStatus(parsed.deepMailStatus),
      ideInstalled: !!parsed.ideInstalled,
      story: normalizeStorySave(parsed.story),
      storyMusic: !!parsed.storyMusic,
      storyAuto: !!parsed.storyAuto,
    }
  } catch {
    return { ...DEFAULT_PROGRESS }
  }
}

let state: Progress = load()
const listeners = new Set<() => void>()

function emit() {
  listeners.forEach((cb) => cb())
}

function persist() {
  try {
    localStorage.setItem(KEY, JSON.stringify(state))
  } catch {
    // storage may be unavailable (private mode); progress simply won't persist
  }
}

function subscribe(cb: () => void) {
  listeners.add(cb)
  return () => listeners.delete(cb)
}

export function useProgress(): Progress {
  return useSyncExternalStore(
    subscribe,
    () => state,
    () => state,
  )
}

export function patchProgress(patch: Partial<Progress>) {
  state = { ...state, ...patch }
  persist()
  emit()
}

export function markRead(id: string) {
  if (!state.read.includes(id)) {
    patchProgress({ read: [...state.read, id], last: id })
  } else if (state.last !== id) {
    patchProgress({ last: id })
  }
}

export function markEntryRead(id: string) {
  if (!state.readEntries.includes(id)) {
    patchProgress({ readEntries: [...state.readEntries, id] })
  }
}

export function toggleArchive(id: string) {
  const archived = state.archived.includes(id)
    ? state.archived.filter((x) => x !== id)
    : [...state.archived, id]
  patchProgress({ archived })
}

export function saveStoryChapter(chapterId: string, save: StoryChapterSave) {
  patchProgress({
    story: { chapters: { ...state.story.chapters, [chapterId]: save } },
  })
}

export function resetStoryChapter(chapterId: string) {
  const chapters = { ...state.story.chapters }
  delete chapters[chapterId]
  patchProgress({ story: { chapters } })
}

export function resetStory() {
  patchProgress({ story: { chapters: {} } })
}

export function clearProgress() {
  state = { ...DEFAULT_PROGRESS, consent: false, locale: state.locale, story: { chapters: {} } }
  persist()
  emit()
}
