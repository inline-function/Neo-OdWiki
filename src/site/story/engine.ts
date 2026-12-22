import { STORY_ARCS } from './chapters/arcs'
import type {
  StoryBeat,
  StoryChapter,
  StoryChapterSave,
  StoryFlags,
  StoryLogEntry,
  StorySave,
  StoryScene,
} from './types'

export const STORY_CHAPTERS: StoryChapter[] = STORY_ARCS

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
  const all = flattenBeats(chapter)
  if (!at) return all[0]?.beat.id ?? ''
  const exact = all.find((loc) => loc.beat.id === at)
  if (exact) return exact.beat.id
  const scene = all.find((loc) => at.startsWith(`${loc.scene.id}-`))?.scene
  if (!scene) return all[0]?.beat.id ?? ''
  const sceneBeats = all.filter((loc) => loc.scene === scene)
  const savedNo = Number(/-(\d+)$/.exec(at)?.[1])
  if (Number.isFinite(savedNo)) {
    const next = sceneBeats.find((loc) => {
      const n = Number(/-(\d+)$/.exec(loc.beat.id)?.[1])
      return Number.isFinite(n) && n >= savedNo
    })
    if (next) return next.beat.id
  }
  return sceneBeats[sceneBeats.length - 1]?.beat.id ?? all[0]?.beat.id ?? ''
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
  const source = chapters as Record<string, unknown>
  const normalizeChapter = (value: unknown): StoryChapterSave | null => {
    if (!value || typeof value !== 'object') return null
    const record = value as Record<string, unknown>
    return {
      at: typeof record.at === 'string' ? record.at : '',
      done: !!record.done,
      flags: normalizeFlags(record.flags),
      log: normalizeLog(record.log),
    }
  }
  for (const [id, value] of Object.entries(source)) {
    if (id in LEGACY_ARC_MAP) continue
    const save = normalizeChapter(value)
    if (save) out.chapters[id] = save
  }
  // migrate pre-three-chapter saves into the merged arcs (later parts win for the same arc)
  const legacyIds = Object.keys(LEGACY_ARC_MAP).sort((a, b) => LEGACY_ORDER.indexOf(a) - LEGACY_ORDER.indexOf(b))
  for (const legacyId of legacyIds) {
    const arcId = LEGACY_ARC_MAP[legacyId]
    if (arcId in source) continue
    const save = normalizeChapter(source[legacyId])
    if (save) out.chapters[arcId] = save
  }
  return out
}

const LEGACY_ORDER = [
  'prologue',
  'act1-00',
  'act1-01',
  'act1-02',
  'act1-03',
  'act1-04',
  'act1-05',
  'act2-01',
  'act2-02',
  'act2-03',
  'finale',
  'epilogue',
]

const LEGACY_ARC_MAP: Record<string, string> = {
  prologue: 'higan',
  'act1-00': 'higan',
  'act1-01': 'higan',
  'act1-02': 'higan',
  'act1-03': 'higan',
  'act1-04': 'higan',
  'act1-05': 'higan',
  'act2-01': 'ayaka',
  'act2-02': 'ayaka',
  'act2-03': 'ayaka',
  finale: 'goto',
  epilogue: 'goto',
}
