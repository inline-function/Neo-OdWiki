import type { StoryChapter } from '../types'

// 源稿：项目资料/剧情/四段式/正文/00_序章_彩加之死.md
// 只做拆句、去掉「刑警说」「姐姐说」这类提示语；文字不改写。
export const PROLOGUE: StoryChapter = {
  id: 'prologue',
  order: 0,
  numberLabel: '序章',
  title: '彩加之死',
  date: '2024.05.05',
  source: '四段式/正文/00_序章_彩加之死.md',
  scenes: [
    {
      id: 'p-night',
      label: '凌晨',
      time: '03:00 — 05:00',
      motif: 'apartment-night',
      inserts: [
          {
            "id": "ins-p-window",
            "layout": "drawing",
            "from": "p04",
            "to": "p06",
            "art": "/media/story/inserts/ayaka-unfinished-window.png",
            "alt": "彩加的画：一扇窗，窗外是傍晚的天，云是亮的，右下角空着一块。"
          }
        ],
      beats: [
        {
          id: 'p01',
          kind: 'line',
          mode: 'narration',
          who: 'narrator',
          text: '2024年5月5日，凌晨三点到五点之间，彩加从十楼掉了下去。',
        },
        {
          id: 'p02',
          kind: 'line',
          mode: 'narration',
          who: 'narrator',
          text: '她只穿了一件T恤。',
        },
        {
          id: 'p03',
          kind: 'line',
          mode: 'narration',
          who: 'narrator',
          text: '前一天晚上，她还在玩一款很难的游戏。',
        },
        {
          id: 'p04',
          kind: 'line',
          mode: 'narration',
          who: 'narrator',
          text: '再往前一天，她发来一张画：一扇窗，窗外是傍晚的天，云是亮的。',
        },
        {
          id: 'p05',
          kind: 'line',
          mode: 'narration',
          who: 'narrator',
          text: '右下角空着一块，纸的白。',
        },
        {
          id: 'p06',
          kind: 'line',
          mode: 'narration',
          who: 'narrator',
          text: '没有配文。',
        },
      ],
    },
    {
      id: 'p-chat',
      label: '群消息',
      time: '06:49',
      motif: 'chat-dawn',
      beats: [
        {
          id: 'p07',
          kind: 'line',
          mode: 'narration',
          who: 'narrator',
          text: '六点四十九分，群里弹出一条消息。',
        },
        {
          id: 'c01',
          kind: 'line',
          mode: 'message',
          who: 'ayakaSister',
          text: '彩加……死了………………坠楼',
          meta: '06:49',
        },
        {
          id: 'c02',
          kind: 'line',
          mode: 'message',
          who: 'ayakaSister',
          text: '自杀',
          meta: '06:49',
        },
        {
          id: 'p08',
          kind: 'line',
          mode: 'narration',
          who: 'narrator',
          text: '底下跟着一张图片。',
        },
        {
          id: 'g01',
          kind: 'miniGame',
          game: 'chat-image',
          config: {
            kind: 'chat-image',
            time: '06:49',
            sender: 'ayakaSister',
            label: '图片',
          },
        },
        {
          id: 'p09',
          kind: 'line',
          mode: 'narration',
          who: 'narrator',
          text: '很多人没有点开。',
        },
        {
          id: 'p09b',
          kind: 'line',
          mode: 'narration',
          who: 'narrator',
          text: '点开的人，也没有说话。',
        },
      ],
    },
    {
      id: 'p-police',
      label: '刑警与姐姐',
      time: '当天',
      motif: 'police',
      beats: [
        {
          id: 'p10',
          kind: 'line',
          mode: 'dialogue',
          who: 'police',
          text: '她今天不死，明天也会死。明天不死，后天也会死。',
        },
        {
          id: 'p11',
          kind: 'line',
          mode: 'dialogue',
          who: 'sister',
          text: '对不起。我没有照顾好她。',
        },
        {
          id: 'p12',
          kind: 'line',
          mode: 'dialogue',
          who: 'sister',
          text: '她妈妈问我，为什么不让她接她回家。',
        },
        {
          id: 'p13',
          kind: 'line',
          mode: 'dialogue',
          who: 'sister',
          text: '因为，彩加害怕她妈妈。',
        },
      ],
    },
    {
      id: 'p-dawn',
      label: '天亮',
      time: '清晨',
      motif: 'dawn',
      beats: [
        {
          id: 'p14',
          kind: 'line',
          mode: 'narration',
          who: 'narrator',
          text: '那天早上，天亮了。',
        },
        {
          id: 'p15',
          kind: 'line',
          mode: 'narration',
          who: 'narrator',
          text: '楼下的石砖路上，树影遮住了大半，只剩一小块红色，像谁打翻了颜料。',
        },
      ],
    },
    {
      id: 'p-dusk',
      label: '晚上',
      time: '那天晚上',
      motif: 'dusk',
      beats: [
        {
          id: 'p16',
          kind: 'line',
          mode: 'narration',
          who: 'narrator',
          text: '那天晚上，后藤点开了彼岸境的对话框。',
        },
      ],
    },
  ],
}
