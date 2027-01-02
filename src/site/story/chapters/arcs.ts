import { TEXT } from '../../../texts/text'
import { ACT1_CHAPTERS } from './act1'
import { ACT2_CHAPTERS } from './act2'
import { FINALE_CHAPTERS } from './finale'
import { PROLOGUE } from './prologue'
import type { StoryChapter, StoryScene } from '../types'

function collect(...chapters: StoryChapter[]): StoryScene[] {
  return chapters.flatMap((chapter) => chapter.scenes)
}

export const STORY_ARCS: StoryChapter[] = [
  {
    id: 'higan',
    order: 0,
    numberLabel: TEXT.story_chapters_arcs.higan_numberLabel,
    title: TEXT.ui["万物于我之中"].zh,
    date: TEXT.story_chapters_arcs.higan_date,
    source: '四段式/正文/00_序章 + 第一幕 00–05',
    scenes: collect(PROLOGUE, ...ACT1_CHAPTERS),
  },
  {
    id: 'ayaka',
    order: 1,
    numberLabel: TEXT.story_chapters_arcs.ayaka_numberLabel,
    title: TEXT.ui["苦涩的颜料"].zh,
    date: TEXT.story_chapters_arcs.ayaka_date,
    source: '四段式/正文/第二幕 01–03',
    scenes: collect(...ACT2_CHAPTERS),
  },
  {
    id: 'goto',
    order: 2,
    numberLabel: TEXT.story_chapters_arcs.goto_numberLabel,
    title: TEXT.ui["虚数根"].zh,
    date: TEXT.story_chapters_arcs.goto_date,
    source: '四段式/正文/终章 + 尾声',
    scenes: collect(...FINALE_CHAPTERS),
  },
]
