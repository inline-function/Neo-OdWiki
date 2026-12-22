export type StoryWho =
  | 'narrator'
  | 'goto'
  | 'higan'
  | 'ayaka'
  | 'ayakaSister'
  | 'sister'
  | 'police'
  | 'youzai'
  | 'xiaoyu'

export type StorySpeaker = Exclude<StoryWho, 'narrator'>

export type StoryWhoTone = 'goto' | 'higan' | 'ayaka' | 'sister' | 'police'

export type StoryMotif =
  | 'night'
  | 'chat'
  | 'police'
  | 'dawn'
  | 'dusk'
  | 'river'
  | 'morgue'
  | 'street-rain'
  | 'hotel'
  | 'street-night'
  | 'kitchen-night'
  | 'clinic'
  | 'balcony-night'
  | 'school'
  | 'balcony-dawn'
  | 'epilogue'
  | 'void'
  | 'cover'

export type StoryFlags = Record<string, string | number | boolean>

export interface StoryLogEntry {
  id: string
  option?: string
}

export interface StoryChapterSave {
  at: string
  done: boolean
  flags: StoryFlags
  log: StoryLogEntry[]
}

export interface StorySave {
  chapters: Record<string, StoryChapterSave>
}

export interface StoryLineBeat {
  id: string
  kind: 'line'
  mode: 'narration' | 'dialogue' | 'message'
  who: StoryWho
  text: string
  meta?: string
  expression?: string
}

export interface StoryChoiceOption {
  id: string
  label: string
  flags?: StoryFlags
}

export interface StoryChoiceBeat {
  id: string
  kind: 'choice'
  prompt?: string
  options: StoryChoiceOption[]
}

export interface ChatImageConfig {
  kind: 'chat-image'
  time: string
  sender: StorySpeaker
  label: string
}

export type StoryMiniGameId = 'chat-image'

export interface StoryMiniGameBeat {
  id: string
  kind: 'miniGame'
  game: StoryMiniGameId
  config: ChatImageConfig
}

export type StoryBeat = StoryLineBeat | StoryChoiceBeat | StoryMiniGameBeat

export interface StoryScene {
  id: string
  label: string
  time: string
  motif: StoryMotif
  cast?: StorySpeaker[]
  beats: StoryBeat[]
}

export interface StoryChapter {
  id: string
  order: number
  numberLabel: string
  title: string
  date: string
  source: string
  scenes: StoryScene[]
}

export const STORY_WHO_NAME: Record<StorySpeaker, string> = {
  goto: '后藤',
  higan: '彼岸境',
  ayaka: '彩加',
  ayakaSister: '彩加姐姐',
  sister: '姐姐',
  police: '刑警',
  youzai: '右仔',
  xiaoyu: '小郁',
}

export const STORY_WHO_TONE: Record<StorySpeaker, StoryWhoTone> = {
  goto: 'goto',
  higan: 'higan',
  ayaka: 'ayaka',
  ayakaSister: 'sister',
  sister: 'sister',
  police: 'police',
  youzai: 'sister',
  xiaoyu: 'sister',
}
