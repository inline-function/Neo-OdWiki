import { useSyncExternalStore } from 'react'
import type { Locale } from './i18n'
import { normalizeStorySave } from './story/engine'
import type { StoryChapterSave, StorySave } from './story/types'

export type FontSize = 'sm' | 'md' | 'lg'

export interface Progress {
  consent: boolean
  read: string[]
  archived: string[]
  last?: string
  fontSize: FontSize
  reduceMotion: boolean
  locale: Locale
  story: StorySave
  storyMusic: boolean
  storyAuto: boolean
}

const KEY = 'odw.progress.v1'

const DEFAULT_PROGRESS: Progress = {
  consent: false,
  read: [],
  archived: [],
  fontSize: 'md',
  reduceMotion: false,
  locale: 'zh',
  story: { chapters: {} },
  storyMusic: false,
  storyAuto: false,
}

function normalizeLocale(value: unknown): Locale | null {
  return value === 'en' || value === 'zh' ? value : null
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
      archived: Array.isArray(parsed.archived) ? parsed.archived : [],
      fontSize: parsed.fontSize === 'sm' || parsed.fontSize === 'lg' ? parsed.fontSize : 'md',
      reduceMotion: !!parsed.reduceMotion,
      consent: !!parsed.consent,
      locale: normalizeLocale(queryLang) ?? normalizeLocale(parsed.locale) ?? 'zh',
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
