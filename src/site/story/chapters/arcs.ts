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
    numberLabel: '第一章 · 彼岸境篇',
    title: '万物于我之中',
    date: '2024.05 — 07',
    source: '四段式/正文/00_序章 + 第一幕 00–05',
    scenes: collect(PROLOGUE, ...ACT1_CHAPTERS),
  },
  {
    id: 'ayaka',
    order: 1,
    numberLabel: '第二章 · 彩加篇',
    title: '苦涩的颜料',
    date: '2023.10 — 2024.05',
    source: '四段式/正文/第二幕 01–03',
    scenes: collect(...ACT2_CHAPTERS),
  },
  {
    id: 'goto',
    order: 2,
    numberLabel: '第三章 · 后藤篇',
    title: '虚数根',
    date: '2026 — 之后',
    source: '四段式/正文/终章 + 尾声',
    scenes: collect(...FINALE_CHAPTERS),
  },
]
