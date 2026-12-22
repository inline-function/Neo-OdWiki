// 剧情内容的本地化查询：中文默认用台本原文，英文查 content.en.ts 覆盖表，缺译回退中文。
// 不依赖模块级语言状态，调用方传入 locale（来自 progress.locale），切换语言时随之重算。

import { t, type Locale } from '../i18n'
import { EN_STORY_CHAPTERS, EN_STORY_INSERTS, type StoryBeatEn, type StorySceneEn } from './content.en'
import type { StoryBeat, StoryChapter, StoryInsert, StoryLineBeat, StoryScene } from './types'

// Arc chapters merge several legacy parts; scene / beat ids stay unique so lookup by id across all parts.
const ALL_SCENES_EN: Record<string, StorySceneEn> = {}
const ALL_BEATS_EN: Record<string, StoryBeatEn> = {}
for (const entry of Object.values(EN_STORY_CHAPTERS)) {
  Object.assign(ALL_SCENES_EN, entry.scenes ?? {})
  Object.assign(ALL_BEATS_EN, entry.beats ?? {})
}

export interface StoryChapterMeta {
  numberLabel: string
  title: string
  date: string
}

export interface StorySceneMeta {
  label: string
  time: string
}

export function getStoryChapterMeta(chapter: StoryChapter, locale: Locale): StoryChapterMeta {
  if (locale !== 'en') {
    return { numberLabel: chapter.numberLabel, title: chapter.title, date: chapter.date }
  }
  const en = EN_STORY_CHAPTERS[chapter.id]
  return {
    numberLabel: en?.numberLabel ?? t(chapter.numberLabel),
    title: en?.title ?? t(chapter.title),
    date: en?.date ?? chapter.date,
  }
}

export function getStorySceneMeta(chapterId: string, scene: StoryScene, locale: Locale): StorySceneMeta {
  if (locale !== 'en') return { label: scene.label, time: scene.time }
  const en = ALL_SCENES_EN[scene.id] ?? EN_STORY_CHAPTERS[chapterId]?.scenes?.[scene.id]
  return {
    label: en?.label ?? t(scene.label),
    time: en?.time ?? t(scene.time),
  }
}

export function localizeBeat(chapterId: string, beat: StoryBeat, locale: Locale): StoryBeat {
  if (locale !== 'en') return beat
  const en = ALL_BEATS_EN[beat.id] ?? EN_STORY_CHAPTERS[chapterId]?.beats?.[beat.id]
  if (!en) return beat
  if (beat.kind === 'line') {
    return en.text !== undefined ? { ...beat, text: en.text } : beat
  }
  if (beat.kind === 'choice') {
    const prompt = en.prompt ?? beat.prompt
    const optionLabels = en.optionLabels
    const options = optionLabels
      ? beat.options.map((option) => {
          const label = optionLabels[option.id]
          return label !== undefined && label !== option.label ? { ...option, label } : option
        })
      : beat.options
    if (prompt === beat.prompt && options === beat.options) return beat
    return { ...beat, prompt, options }
  }
  if (en.label !== undefined && en.label !== beat.config.label) {
    return { ...beat, config: { ...beat.config, label: en.label } }
  }
  return beat
}

export function getStoryBeatText(chapterId: string, beat: StoryLineBeat, locale: Locale): string {
  if (locale !== 'en') return beat.text
  return ALL_BEATS_EN[beat.id]?.text ?? EN_STORY_CHAPTERS[chapterId]?.beats?.[beat.id]?.text ?? beat.text
}

export function localizeSceneInserts(scene: StoryScene, locale: Locale): StoryInsert[] {
  const inserts = scene.inserts ?? []
  if (locale !== 'en' || inserts.length === 0) return inserts
  const enScenes = EN_STORY_INSERTS[scene.id]
  if (!enScenes) return inserts
  return inserts.map((ins) => {
    const en = enScenes[ins.id]
    if (!en) return ins
    return {
      ...ins,
      alt: en.alt ?? ins.alt,
      kicker: en.kicker ?? ins.kicker,
      lines: ins.lines?.map((line) => ({ ...line, text: en.lines?.[line.id] ?? line.text })),
    }
  })
}
