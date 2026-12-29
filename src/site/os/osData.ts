import { getEntry, type Block, type Entry } from '../content'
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

export type FsKind = 'drive' | 'folder' | 'text' | 'image' | 'locked' | 'app' | 'shortcut'

export type FsTarget =
  | { type: 'app'; appId: OsAppId }
  | { type: 'folder'; path: string[] }

export interface FsNode {
  id: string
  name: LText
  kind: FsKind
  content?: LText
  src?: string
  alt?: LText
  meta?: LText
  appId?: OsAppId
  target?: FsTarget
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
    '你读完了那三篇吧。能看的应该都看完了。\n\n我想看看更深的东西——Gamma 级那些，可惜权限不够。\n\n你有没有办法？',
    'You finished those three, didn’t you? That should be everything within reach.\n\nI want to see something deeper—the Gamma-level stuff—but my permissions are not enough.\n\nAny ideas?',
  ),
}

export const FRIEND_EPILOGUE_MAIL: MailMessage = {
  id: 'm-friend-after',
  from: L('朋友', 'Friend'),
  to: L('你', 'You'),
  subject: L('那些信不是我写的', 'I didn’t write those messages'),
  date: L('刚刚', 'Just now'),
  body: L(
    '我邮箱前阵子一直登不上，刚才才找回来。\n\n发件箱里多了几封信，时间正好是你收到它们的那几分钟。\n\n那些不是我写的。\n\n如果你照着里面说的做了什么，先别慌。账号我已经改回来了。你那边没事吧？\n\n之前那个旧站确实是我发给你的。后面那些，不是。',
    'My mailbox was locked out for a while. I only just got it back.\n\nThe sent folder had several messages in it, stamped at the exact minutes you received them.\n\nI did not write any of them.\n\nIf you did what they said, don’t panic. I have changed the password. Are you all right?\n\nThe old site really was from me. Everything after that was not.',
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

export function getMails(
  accountDelivered: boolean,
  deepDelivered: boolean,
  d04Stopped = false,
): MailMessage[] {
  return [
    ...(d04Stopped ? [FRIEND_EPILOGUE_MAIL] : []),
    ...(deepDelivered ? [DEEP_MAIL] : []),
    ...(accountDelivered ? [ACCOUNT_MAIL] : []),
    ...MAILS,
  ]
}

function sanitizeFileName(value: string): string {
  return value.replace(/[\\/:*?"<>|]/g, '_').trim()
}

function blockText(block: Block): string {
  switch (block.type) {
    case 'p':
      return block.text
    case 'quote':
      return block.cite ? `${block.text}\n—— ${block.cite}` : block.text
    case 'chat':
      return `${block.speaker}: ${block.text}`
    case 'choice':
      return block.options.map((option) => `- ${option}`).join('\n')
    case 'field':
      return `${block.label}: ${block.text}`
  }
}

function buildEntryDocument(entry: Entry): string {
  const body = entry.body.map(blockText).filter(Boolean).join('\n\n')
  return [`${entry.code} · ${entry.title}`, entry.category, entry.summary, '────────', body].join(
    '\n\n',
  )
}

function buildDocumentNodes(entries: Entry[]): FsNode[] {
  return entries.map((entry) => {
    const fileName = sanitizeFileName(`${entry.code} ${entry.title}.txt`)
    const content = buildEntryDocument(entry)
    return {
      id: `fs-doc-${entry.id}`,
      name: L(fileName, fileName),
      kind: 'text',
      content: L(content, content),
      meta: L('已读词条存档', 'Saved from a visited entry'),
    }
  })
}

const ENTRY_IMAGES: Record<string, { src: string; zh: string; en: string }[]> = {
  'e-dissociatives': [
    { src: '/media/drugs/dxm-tablet.png', zh: '右美沙芬 片剂', en: 'Dextromethorphan Tablet' },
    { src: '/media/drugs/dxm-syrup.png', zh: '右美沙芬 糖浆剂', en: 'Dextromethorphan Syrup' },
    { src: '/media/drugs/amantadine-tablet.png', zh: '金刚烷胺 片剂', en: 'Amantadine Tablet' },
    { src: '/media/drugs/amantadine-capsule.png', zh: '金刚烷胺 胶囊剂', en: 'Amantadine Capsule' },
  ],
  'e-deliriants': [
    { src: '/media/drugs/dimenhydrinate-tablet.png', zh: '茶苯海明 片剂', en: 'Dimenhydrinate Tablet' },
    { src: '/media/drugs/dimenhydrinate-lozenge.png', zh: '茶苯海明 含片', en: 'Dimenhydrinate Lozenge' },
  ],
  'e-sedatives': [
    { src: '/media/drugs/clonazepam-tablet.png', zh: '氯硝西泮 片剂', en: 'Clonazepam Tablet' },
    { src: '/media/drugs/clonazepam-injection.png', zh: '氯硝西泮 注射液', en: 'Clonazepam Injection' },
  ],
}

function buildImageNodes(entries: Entry[], locale: Locale): FsNode[] {
  const images: FsNode[] = []
  entries.forEach((entry) => {
    ENTRY_IMAGES[entry.id]?.forEach((image, index) => {
      const ext = image.src.match(/\.[a-z0-9]+$/i)?.[0] ?? '.png'
      const label = locale === 'en' ? image.en : image.zh
      const fileName = sanitizeFileName(`${entry.code} ${entry.title} - ${label}${ext}`)
      const alt = `${entry.title} · ${label}`
      images.push({
        id: `fs-img-${entry.id}-${index}`,
        name: L(fileName, fileName),
        kind: 'image',
        src: image.src,
        alt: L(alt, alt),
        meta: L(`${entry.code} · ${entry.title}`, `${entry.code} · ${entry.title}`),
      })
    })
  })
  return images
}

export function getFsRoots(
  readEntryIds: string[],
  ideInstalled: boolean,
  locale: Locale,
): FsNode[] {
  const entries = readEntryIds
    .map((id) => getEntry(id))
    .filter((entry): entry is Entry => !!entry)
    .sort((a, b) => a.code.localeCompare(b.code, undefined, { numeric: true }))

  const desktopChildren: FsNode[] = []
  if (ideInstalled) {
    desktopChildren.push({
      id: 'fs-desktop-catalyst-lnk',
      name: L('Catalyst.lnk', 'Catalyst.lnk'),
      kind: 'shortcut',
      target: { type: 'app', appId: 'catalyst' },
      meta: L(
        '快捷方式 · C:\\下载\\Catalyst\\Catalyst.exe',
        'Shortcut · C:\\Downloads\\Catalyst\\Catalyst.exe',
      ),
      content: L('打开 Catalyst IDE。', 'Open Catalyst IDE.'),
    })
  }

  const catalystReadme = L(
    [
      'Catalyst',
      '',
      '来源：oldweb.soft/catalyst',
      '状态：已安装',
      '',
      '从旧网下载的后台工具。它可以连接站点后台，向权限表写入一条伽马级记录。',
      '不要在来历不明的终端里运行你不认识的脚本。',
    ].join('\n'),
    [
      'Catalyst',
      '',
      'Source: oldweb.soft/catalyst',
      'Status: installed',
      '',
      'A backend tool downloaded from the old web. It can connect to the site backend and write a Gamma-level entry into the permissions table.',
      'Do not run scripts you do not recognise in a terminal you do not trust.',
    ].join('\n'),
  )

  const downloadChildren: FsNode[] = ideInstalled
    ? [
        {
          id: 'fs-downloads-catalyst',
          name: L('Catalyst', 'Catalyst'),
          kind: 'folder',
          children: [
            {
              id: 'fs-catalyst-exe',
              name: L('Catalyst.exe', 'Catalyst.exe'),
              kind: 'app',
              appId: 'catalyst',
              meta: L('应用程序 · Catalyst IDE', 'Application · Catalyst IDE'),
              content: L(
                'Catalyst IDE。从旧网下载的站点后台工具。',
                'Catalyst IDE. A site-backend tool downloaded from the old web.',
              ),
            },
            {
              id: 'fs-catalyst-readme',
              name: L('说明.txt', 'README.txt'),
              kind: 'text',
              content: catalystReadme,
              meta: L('文本文件', 'Text file'),
            },
          ],
        },
      ]
    : []

  const drive: FsNode = {
    id: 'fs-c',
    name: L('本地磁盘 (C:)', 'Local Disk (C:)'),
    kind: 'drive',
    meta: L('本地计算机', 'Local computer'),
    children: [
      {
        id: 'fs-desktop',
        name: L('桌面', 'Desktop'),
        kind: 'folder',
        children: desktopChildren,
      },
      {
        id: 'fs-documents',
        name: L('文档', 'Documents'),
        kind: 'folder',
        children: [
          {
            id: 'fs-docs-odw',
            name: L('高原档案', 'Plateau Archive'),
            kind: 'folder',
            children: buildDocumentNodes(entries),
          },
        ],
      },
      {
        id: 'fs-pictures',
        name: L('图片', 'Pictures'),
        kind: 'folder',
        children: [
          {
            id: 'fs-pics-odw',
            name: L('高原档案', 'Plateau Archive'),
            kind: 'folder',
            children: buildImageNodes(entries, locale),
          },
        ],
      },
      {
        id: 'fs-downloads',
        name: L('下载', 'Downloads'),
        kind: 'folder',
        children: downloadChildren,
      },
    ],
  }

  return [drive]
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
