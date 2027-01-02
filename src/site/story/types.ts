import { TEXT } from '../../texts/text'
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
  | 'feast'
  | 'higan-room'
  | 'ayaka-chat'
  | 'ayaka-room'
  | 'report-desk'
  | 'bridge-night'
  | 'glass-room'
  | 'ward-night'
  | 'classroom'
  | 'group-chat'
  | 'higan-bright'
  | 'higan-insomnia'
  | 'ayaka-sunlight'
  | 'goto-rain'
  | 'goto-dark'
  | 'station'
  | 'precinct'
  | 'ayaka-living'
  | 'home-dusk'
  | 'ayaka-empty'
  | 'apartment-night'
  | 'chat-dawn'
  | 'chat-glitch-night'
  | 'goto-desk-day'
  | 'goto-desk-dawn'
  | 'report-night'
  | 'ayaka-chat-dawn'
  | 'ayaka-rain'
  | 'ayaka-gaming-night'
  | 'hotel-night'
  | 'clinic-night'
  | 'river-bottom'
  | 'river-dusk'

export type StoryFilter = 'dissociation' | 'anti' | 'delirium' | 'psychedelic' | 'unstable'

export type StoryEmote = 'question' | 'exclaim' | 'dots' | 'heart'

export type StoryTextEffect = 'shake-red' | 'glitch' | 'big'

export type StoryInsertLayout = 'task' | 'report' | 'note' | 'message' | 'book' | 'photo' | 'post' | 'doc' | 'drawing'

export type StoryInsertLineStyle = 'title' | 'meta' | 'item' | 'note' | 'signature' | 'caption' | 'blank'

export interface StoryInsertLine {
  id: string
  text: string
  style?: StoryInsertLineStyle
  at?: string
  strikeAt?: string
}

export interface StoryInsert {
  id: string
  layout: StoryInsertLayout
  from: string
  to: string
  art?: string
  alt?: string
  kicker?: string
  lines?: StoryInsertLine[]
}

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
  emote?: StoryEmote
  effect?: StoryTextEffect
  filter?: StoryFilter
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
  mood?: Partial<Record<StorySpeaker, string>>
  filter?: StoryFilter
  inserts?: StoryInsert[]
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
  goto: TEXT.ui["后藤"].zh,
  higan: TEXT.ui["彼岸境"].zh,
  ayaka: TEXT.ui["彩加"].zh,
  ayakaSister: TEXT.ui["彩加姐姐"].zh,
  sister: TEXT.ui["姐姐"].zh,
  police: TEXT.ui["刑警"].zh,
  youzai: TEXT.ui["右仔"].zh,
  xiaoyu: TEXT.ui["小郁"].zh,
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
