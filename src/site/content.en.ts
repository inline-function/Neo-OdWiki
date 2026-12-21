// 英文覆盖层：按 id 局部覆盖中文源（src/site/content.ts）。
// 只填已经翻译并审校过的字段，缺省字段自动回退中文原文。
// 术语请对照 项目资料/术语英译对照表.md；未拍板的译法先不要进正文。

import type { Entry, Fragment, Person } from './content'

export type FragmentText = Partial<Pick<Fragment, 'title' | 'summary' | 'body' | 'dual' | 'tags'>>
export type EntryText = Partial<Pick<Entry, 'title' | 'summary' | 'body'>>
export type PersonText = Partial<Pick<Person, 'name' | 'alias' | 'role' | 'quote' | 'body'>>

export const EN_MEDIUM: Record<'web' | '2d' | '3d', { label: string; en: string }> = {
  web: { label: 'Web', en: 'WEB' },
  '2d': { label: '2D', en: '2D' },
  '3d': { label: '3D', en: '3D' },
}

export const EN_THREAD: Record<'plateau' | 'corner' | 'public', string> = {
  plateau: 'Plateau thread',
  corner: 'Corner thread',
  public: 'Public thread',
}

// 待术语表拍板后逐条填写。示例（已注释，避免半成品进入游戏）：
//
// export const EN_FRAGMENTS: Record<string, FragmentText> = {
//   f03: {
//     title: "There's Still Time",
//     summary: 'Same person, same relationship: two testimonies that contradict each other.',
//     body: [
//       { type: 'p', text: '...' },
//       { type: 'quote', text: "There's still time. There's always still time.", cite: 'RP-49:933' },
//     ],
//   },
// }
export const EN_FRAGMENTS: Record<string, FragmentText> = {}

export const EN_ENTRIES: Record<string, EntryText> = {}

export const EN_PEOPLE: Record<string, PersonText> = {}
