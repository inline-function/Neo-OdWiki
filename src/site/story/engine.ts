import { ACT1_CHAPTERS } from './chapters/act1'
import { ACT2_CHAPTERS } from './chapters/act2'
import { FINALE_CHAPTERS } from './chapters/finale'
import { PROLOGUE } from './chapters/prologue'
import type {
  StoryBeat,
  StoryChapter,
  StoryChapterSave,
  StoryFlags,
  StoryLogEntry,
  StorySave,
  StoryScene,
} from './types'

export const STORY_CHAPTERS: StoryChapter[] = [PROLOGUE, ...ACT1_CHAPTERS, ...ACT2_CHAPTERS, ...FINALE_CHAPTERS].sort(
  (a, b) => a.order - b.order,
)

const CHAPTER_MAP: Record<string, StoryChapter> = Object.fromEntries(
  STORY_CHAPTERS.map((chapter) => [chapter.id, chapter]),
)

export function getChapter(id: string): StoryChapter | undefined {
  return CHAPTER_MAP[id]
}

export function getNextChapter(id: string): StoryChapter | undefined {
  const idx = STORY_CHAPTERS.findIndex((chapter) => chapter.id === id)
  return idx >= 0 ? STORY_CHAPTERS[idx + 1] : undefined
}

export interface BeatLocation {
  beat: StoryBeat
  scene: StoryScene
  sceneIndex: number
  beatIndex: number
  globalIndex: number
}

export function flattenBeats(chapter: StoryChapter): BeatLocation[] {
  const out: BeatLocation[] = []
  chapter.scenes.forEach((scene, sceneIndex) => {
    scene.beats.forEach((beat, beatIndex) => {
      out.push({ beat, scene, sceneIndex, beatIndex, globalIndex: out.length })
    })
  })
  return out
}

export function locateBeat(chapter: StoryChapter, beatId: string | undefined): BeatLocation | null {
  if (!beatId) return null
  return flattenBeats(chapter).find((loc) => loc.beat.id === beatId) ?? null
}

export function firstBeatId(chapter: StoryChapter): string {
  return flattenBeats(chapter)[0]?.beat.id ?? ''
}

export function lastBeatId(chapter: StoryChapter): string {
  const all = flattenBeats(chapter)
  return all[all.length - 1]?.beat.id ?? ''
}

export function nextBeatId(chapter: StoryChapter, beatId: string): string | null {
  const all = flattenBeats(chapter)
  const idx = all.findIndex((loc) => loc.beat.id === beatId)
  if (idx < 0) return firstBeatId(chapter)
  return all[idx + 1]?.beat.id ?? null
}

export function resolveResumeBeat(chapter: StoryChapter, at: string | undefined): string {
  return locateBeat(chapter, at)?.beat.id ?? firstBeatId(chapter)
}

export function emptyChapterSave(chapter: StoryChapter): StoryChapterSave {
  return {
    at: firstBeatId(chapter),
    done: false,
    flags: {},
    log: [],
  }
}

export function appendLog(log: StoryLogEntry[], entry: StoryLogEntry): StoryLogEntry[] {
  const last = log[log.length - 1]
  if (last && last.id === entry.id && last.option === entry.option) return log
  return [...log, entry]
}

function normalizeFlags(raw: unknown): StoryFlags {
  const out: StoryFlags = {}
  if (!raw || typeof raw !== 'object') return out
  for (const [key, value] of Object.entries(raw as Record<string, unknown>)) {
    if (typeof value === 'string' || typeof value === 'number' || typeof value === 'boolean') {
      out[key] = value
    }
  }
  return out
}

function normalizeLog(raw: unknown): StoryLogEntry[] {
  if (!Array.isArray(raw)) return []
  const out: StoryLogEntry[] = []
  for (const item of raw.slice(-400)) {
    if (!item || typeof item !== 'object') continue
    const record = item as Record<string, unknown>
    if (typeof record.id !== 'string') continue
    out.push(typeof record.option === 'string' ? { id: record.id, option: record.option } : { id: record.id })
  }
  return out
}

export function normalizeStorySave(raw: unknown): StorySave {
  const out: StorySave = { chapters: {} }
  if (!raw || typeof raw !== 'object') return out
  const chapters = (raw as Record<string, unknown>).chapters
  if (!chapters || typeof chapters !== 'object') return out
  for (const [id, value] of Object.entries(chapters as Record<string, unknown>)) {
    if (!value || typeof value !== 'object') continue
    const record = value as Record<string, unknown>
    out.chapters[id] = {
      at: typeof record.at === 'string' ? record.at : '',
      done: !!record.done,
      flags: normalizeFlags(record.flags),
      log: normalizeLog(record.log),
    }
  }
  return out
}
