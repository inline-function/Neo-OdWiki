// 剧情正文英文覆盖层：按「章节 id → 场景 id / beat id」局部覆盖中文台本
// （src/site/story/chapters/*.ts）。中文是唯一事实源，这里只放已翻译并审校的字段，
// 缺省字段自动回退中文原文。界面按钮 / 标签 / 说话人名在 src/site/i18n.ts 的 EN_UI。
//
// 新增章节：在 EN_STORY_CHAPTERS 下加一个与 chapter.id 同名的条目；
// 场景用 scene.id 作 key，台词用 beat.id 作 key。

export interface StorySceneEn {
  label?: string
  time?: string
}

export interface StoryBeatEn {
  /** line beat 的正文 */
  text?: string
  /** choice beat 的提示语 */
  prompt?: string
  /** choice beat 的选项文案：option.id → 英文 */
  optionLabels?: Record<string, string>
  /** miniGame beat 的 config.label */
  label?: string
}

export interface StoryChapterEn {
  numberLabel?: string
  title?: string
  date?: string
  scenes?: Record<string, StorySceneEn>
  beats?: Record<string, StoryBeatEn>
}

export const EN_STORY_CHAPTERS: Record<string, StoryChapterEn> = {
  prologue: {
    numberLabel: 'Prologue',
    title: "Ayaka's Death",
    date: 'May 5, 2024',
    scenes: {
      'p-night': { label: 'Early hours', time: '03:00 — 05:00' },
      'p-chat': { label: 'Group chat', time: '06:49' },
      'p-police': { label: 'Detective & Sister', time: 'The same day' },
      'p-dawn': { label: 'Daybreak', time: 'Early morning' },
      'p-dusk': { label: 'Night', time: 'That evening' },
    },
    beats: {
      p01: {
        text: 'On May 5, 2024, between three and five in the morning, Ayaka fell from the tenth floor.',
      },
      p02: {
        text: 'She was wearing only a T-shirt.',
      },
      p03: {
        text: 'The night before, she had been playing Dark Souls.',
      },
      p04: {
        text: 'The day before that, she sent a drawing: a window, and beyond it the evening sky, the clouds lit bright.',
      },
      p05: {
        text: 'The lower right corner was left empty. The white of the paper.',
      },
      p06: {
        text: 'No caption.',
      },
      p07: {
        text: 'At 6:49, a message popped up in the group chat.',
      },
      c01: {
        text: 'Ayaka…… is dead……………… fell',
      },
      c02: {
        text: 'Suicide',
      },
      p08: {
        text: 'Below it came a picture.',
      },
      g01: {
        label: 'Picture',
      },
      p09: {
        text: "A lot of people didn't open it.",
      },
      p10: {
        text: "If she doesn't die today, she'll die tomorrow. If she doesn't die tomorrow, she'll die the day after.",
      },
      p11: {
        text: "I'm sorry. I didn't take care of her well enough.",
      },
      p12: {
        text: "Her mother asked me why I didn't let her take her home.",
      },
      p13: {
        text: 'Because Ayaka was afraid of her mother.',
      },
      p14: {
        text: 'That morning, day broke.',
      },
      p15: {
        text: 'On the stone pavement below, tree shadows covered most of it; only a small patch of red was left, as if someone had knocked over paint.',
      },
      p16: {
        text: 'That evening, Goto opened the chat window with Gin.',
      },
    },
  },
}
