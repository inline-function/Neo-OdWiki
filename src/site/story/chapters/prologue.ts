import { TEXT } from '../../../texts/text'
import type { StoryChapter } from '../types'

// 源稿：项目资料/剧情/四段式/正文/00_序章_彩加之死.md
// 只做拆句、去掉「刑警说」「姐姐说」这类提示语；文字不改写。
export const PROLOGUE: StoryChapter = {
  id: 'prologue',
  order: 0,
  numberLabel: TEXT.ui["序章"].zh,
  title: TEXT.ui["彩加之死"].zh,
  date: TEXT.story_chapters_prologue.prologue_date,
  source: '四段式/正文/00_序章_彩加之死.md',
  scenes: [
    {
      id: 'p-night',
      label: TEXT.ui["凌晨"].zh,
      time: TEXT.ui["03:00 — 05:00"].zh,
      motif: 'apartment-night',
      inserts: [
          {
            "id": "ins-p-window",
            "layout": "drawing",
            "from": "p04",
            "to": "p06",
            "art": "/media/story/inserts/ayaka-unfinished-window.png",
            "alt": TEXT.story_chapters_prologue.ins_p_window_alt
          }
        ],
      beats: [
        {
          id: 'p01',
          kind: 'line',
          mode: 'narration',
          who: 'narrator',
          text: TEXT.story_chapters_prologue.p01_text,
        },
        {
          id: 'p02',
          kind: 'line',
          mode: 'narration',
          who: 'narrator',
          text: TEXT.story_chapters_prologue.p02_text,
        },
        {
          id: 'p03',
          kind: 'line',
          mode: 'narration',
          who: 'narrator',
          text: TEXT.story_chapters_prologue.p03_text,
        },
        {
          id: 'p04',
          kind: 'line',
          mode: 'narration',
          who: 'narrator',
          text: TEXT.story_chapters_prologue.p04_text,
        },
        {
          id: 'p05',
          kind: 'line',
          mode: 'narration',
          who: 'narrator',
          text: TEXT.story_chapters_prologue.p05_text,
        },
        {
          id: 'p06',
          kind: 'line',
          mode: 'narration',
          who: 'narrator',
          text: TEXT.story_chapters_prologue.p06_text,
        },
      ],
    },
    {
      id: 'p-chat',
      label: TEXT.ui["群消息"].zh,
      time: TEXT.ui["06:49"].zh,
      motif: 'chat-dawn',
      beats: [
        {
          id: 'p07',
          kind: 'line',
          mode: 'narration',
          who: 'narrator',
          text: TEXT.story_chapters_prologue.p07_text,
        },
        {
          id: 'c01',
          kind: 'line',
          mode: 'message',
          who: 'ayakaSister',
          text: TEXT.story_chapters_prologue.c01_text,
          meta: TEXT.ui["06:49"].zh,
        },
        {
          id: 'p08',
          kind: 'line',
          mode: 'narration',
          who: 'narrator',
          text: TEXT.story_chapters_prologue.p08_text,
        },
        {
          id: 'g01',
          kind: 'miniGame',
          game: 'chat-image',
          config: {
            kind: 'chat-image',
            time: TEXT.ui["06:49"].zh,
            sender: 'ayakaSister',
            label: TEXT.ui["图片"].zh,
          },
        },
        {
          id: 'p09',
          kind: 'line',
          mode: 'narration',
          who: 'narrator',
          text: TEXT.story_chapters_prologue.p09_text,
        },
        {
          id: 'p09b',
          kind: 'line',
          mode: 'narration',
          who: 'narrator',
          text: TEXT.story_chapters_prologue.p09b_text,
        },
      ],
    },
    {
      id: 'p-police',
      label: TEXT.ui["刑警与姐姐"].zh,
      time: TEXT.ui["当天"].zh,
      motif: 'police',
      beats: [
        {
          id: 'p10',
          kind: 'line',
          mode: 'narration',
          who: 'narrator',
          text: TEXT.story_chapters_prologue.p10_text,
        },
        {
          id: 'p11',
          kind: 'line',
          mode: 'narration',
          who: 'narrator',
          text: TEXT.story_chapters_prologue.p11_text,
        },
        {
          id: 'p12',
          kind: 'line',
          mode: 'narration',
          who: 'narrator',
          text: TEXT.story_chapters_prologue.p12_text,
        },
        {
          id: 'p13',
          kind: 'line',
          mode: 'narration',
          who: 'narrator',
          text: TEXT.story_chapters_prologue.p13_text,
        },
      ],
    },
    {
      id: 'p-dawn',
      label: TEXT.ui["天亮"].zh,
      time: TEXT.ui["清晨"].zh,
      motif: 'dawn',
      beats: [
        {
          id: 'p14',
          kind: 'line',
          mode: 'narration',
          who: 'narrator',
          text: TEXT.story_chapters_prologue.p14_text,
        },
        {
          id: 'p15',
          kind: 'line',
          mode: 'narration',
          who: 'narrator',
          text: TEXT.story_chapters_prologue.p15_text,
        },
      ],
    },
    {
      id: 'p-dusk',
      label: TEXT.ui["晚上"].zh,
      time: TEXT.ui["那天晚上"].zh,
      motif: 'dusk',
      beats: [
        {
          id: 'p16',
          kind: 'line',
          mode: 'narration',
          who: 'narrator',
          text: TEXT.story_chapters_prologue.p16_text,
        },
      ],
    },
  ],
}
