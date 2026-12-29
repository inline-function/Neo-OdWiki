import type { Locale } from '../i18n'

export type OsAppId = 'thispc' | 'recycle' | 'browser' | 'mail' | 'catalyst'

export const OS_APPS: { id: OsAppId; titleKey: string }[] = [
  { id: 'thispc', titleKey: '此电脑' },
  { id: 'recycle', titleKey: '回收站' },
  { id: 'browser', titleKey: '浏览器' },
  { id: 'mail', titleKey: '邮箱' },
]

export const CATALYST_APP: { id: OsAppId; titleKey: string } = {
  id: 'catalyst',
  titleKey: 'Catalyst',
}

export function getOsApps(ideInstalled: boolean): { id: OsAppId; titleKey: string }[] {
  return ideInstalled ? [...OS_APPS, CATALYST_APP] : OS_APPS
}

export interface LText {
  zh: string
  en: string
}

export const L = (zh: string, en: string): LText => ({ zh, en })
export const pick = (value: LText, locale: Locale): string => value[locale]

export type FsKind = 'drive' | 'folder' | 'text' | 'image' | 'locked'

export interface FsNode {
  id: string
  name: LText
  kind: FsKind
  content?: LText
  src?: string
  alt?: LText
  meta?: LText
  children?: FsNode[]
}

export interface MailLink {
  label: string
  href: string
}

export interface MailMessage {
  id: string
  from: LText
  to: LText
  subject: LText
  date: LText
  body: LText
  link?: MailLink
}

export const ACCOUNT_MAIL: MailMessage = {
  id: 'm-account',
  from: L('朋友', 'Friend'),
  to: L('你', 'You'),
  subject: L('试试这个账户', 'Try this account'),
  date: L('今天', 'Today'),
  body: L(
    '我这边刚好有个闲置的居民账户，你拿去看看，应该能进高原的档案。\n\n账号：resident_0417\n通行码：0417\n\n别外传。',
    'I happen to have a spare resident account. Try it—it should get you into the Plateau archive.\n\nUsername: resident_0417\nPasscode: 0417\n\nKeep it to yourself.',
  ),
  link: { label: 'neo-od.wiki', href: '#/home' },
}

export const DEEP_MAIL: MailMessage = {
  id: 'm-deeper',
  from: L('朋友', 'Friend'),
  to: L('你', 'You'),
  subject: L('更深的东西', 'Something Deeper'),
  date: L('今天', 'Today'),
  body: L(
    '现在能看的都看完了。我想看看更深的东西——Gamma 级那些，可惜权限不够。\n\n你有没有办法？',
    'I have read everything I can get to. I want to see something deeper—the Gamma-level stuff—but my permissions are not enough.\n\nAny ideas?',
  ),
}

export const MAILS: MailMessage[] = [
  {
    id: 'm-friend',
    from: L('朋友', 'Friend'),
    to: L('你', 'You'),
    subject: L('之前你问的那个站', 'That site you asked about'),
    date: L('今天', 'Today'),
    body: L(
      '翻旧收藏找到一个旧站：\n\n看起来很久没更新了，不确定还能不能打开。\n你做资料用的话可以看看，别到处转。',
      "Found an old site while digging through my old bookmarks:\n\nLooks like it hasn't been updated in a long time. Not sure if it still opens.\nUseful for your research if you want to take a look — don't pass it around.",
    ),
    link: { label: 'neo-od.wiki', href: '#/home' },
  },
]

export function getMails(accountDelivered: boolean, deepDelivered: boolean): MailMessage[] {
  return [
    ...(deepDelivered ? [DEEP_MAIL] : []),
    ...(accountDelivered ? [ACCOUNT_MAIL] : []),
    ...MAILS,
  ]
}

const C_DRIVE: FsNode = {
  id: 'fs-c',
  name: L('本地磁盘 (C:)', 'Local Disk (C:)'),
  kind: 'drive',
  meta: L('本地计算机', 'Local computer'),
  children: [
    { id: 'fs-desktop', name: L('桌面', 'Desktop'), kind: 'folder', children: [] },
    { id: 'fs-documents', name: L('文档', 'Documents'), kind: 'folder', children: [] },
    { id: 'fs-pictures', name: L('图片', 'Pictures'), kind: 'folder', children: [] },
    { id: 'fs-downloads', name: L('下载', 'Downloads'), kind: 'folder', children: [] },
  ],
}

export function getFsRoots(): FsNode[] {
  return [C_DRIVE]
}

export function findNodeTrail(roots: FsNode[], path: string[]): FsNode[] | null {
  let level = roots
  const trail: FsNode[] = []
  for (const id of path) {
    const found = level.find((node) => node.id === id)
    if (!found) return null
    trail.push(found)
    level = found.children ?? []
  }
  return trail
}
