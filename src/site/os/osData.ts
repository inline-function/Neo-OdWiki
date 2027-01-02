import { TEXT, formatGameText } from '../../texts/text'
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
  from: L(TEXT.ui["朋友"].zh, TEXT.os_osData.m_account_from),
  to: L(TEXT.os_osData.m_account_to, TEXT.os_osData.m_account_to_2),
  subject: L(TEXT.ui["试试这个账户"].zh, TEXT.os_osData.m_account_subject),
  date: L(TEXT.os_osData.m_account_date, TEXT.os_osData.m_account_date_2),
  body: L(
    TEXT.os_osData.m_account_body,
    TEXT.os_osData.m_account_body_2,
  ),
  link: { label: TEXT.os_osData.m_account_link_label, href: '#/home' },
}

export const DEEP_MAIL: MailMessage = {
  id: 'm-deeper',
  from: L(TEXT.ui["朋友"].zh, TEXT.os_osData.m_deeper_from),
  to: L(TEXT.os_osData.m_deeper_to, TEXT.os_osData.m_deeper_to_2),
  subject: L(TEXT.ui["更深的东西"].zh, TEXT.os_osData.m_deeper_subject),
  date: L(TEXT.os_osData.m_deeper_date, TEXT.os_osData.m_deeper_date_2),
  body: L(
    TEXT.os_osData.m_deeper_body,
    TEXT.os_osData.m_deeper_body_2,
  ),
}

export const FRIEND_EPILOGUE_MAIL: MailMessage = {
  id: 'm-friend-after',
  from: L(TEXT.ui["朋友"].zh, TEXT.os_osData.m_friend_after_from),
  to: L(TEXT.os_osData.m_friend_after_to, TEXT.os_osData.m_friend_after_to_2),
  subject: L(TEXT.os_osData.m_friend_after_subject, TEXT.os_osData.m_friend_after_subject_2),
  date: L(TEXT.os_osData.m_friend_after_date, TEXT.os_osData.m_friend_after_date_2),
  body: L(
    TEXT.os_osData.m_friend_after_body,
    TEXT.os_osData.m_friend_after_body_2,
  ),
}

export const MAILS: MailMessage[] = [
  {
    id: 'm-friend',
    from: L(TEXT.ui["朋友"].zh, TEXT.os_osData.m_friend_from),
    to: L(TEXT.os_osData.m_friend_to, TEXT.os_osData.m_friend_to_2),
    subject: L(TEXT.os_osData.m_friend_subject, TEXT.os_osData.m_friend_subject_2),
    date: L(TEXT.os_osData.m_friend_date, TEXT.os_osData.m_friend_date_2),
    body: L(
      TEXT.os_osData.m_friend_body,
      TEXT.os_osData.m_friend_body_2,
    ),
    link: { label: TEXT.os_osData.m_friend_link_label, href: '#/home' },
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
      return formatGameText(TEXT.os_osData.blockText, [block.speaker, block.text])
    case 'choice':
      return block.options.map((option) => `- ${option}`).join('\n')
    case 'field':
      return formatGameText(TEXT.os_osData.blockText, [block.label, block.text])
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
      meta: L(TEXT.os_osData.buildDocumentNodes_meta, TEXT.os_osData.buildDocumentNodes_meta_2),
    }
  })
}

const ENTRY_IMAGES: Record<string, { src: string; zh: string; en: string }[]> = {
  'e-dissociatives': [
    { src: '/media/drugs/dxm-tablet.png', zh: TEXT.os_osData.ENTRY_IMAGES_e_dissociatives_zh, en: TEXT.os_osData.ENTRY_IMAGES_e_dissociatives_en },
    { src: '/media/drugs/dxm-syrup.png', zh: TEXT.os_osData.ENTRY_IMAGES_e_dissociatives_zh_2, en: TEXT.os_osData.ENTRY_IMAGES_e_dissociatives_en_2 },
    { src: '/media/drugs/amantadine-tablet.png', zh: TEXT.os_osData.ENTRY_IMAGES_e_dissociatives_zh_3, en: TEXT.os_osData.ENTRY_IMAGES_e_dissociatives_en_3 },
    { src: '/media/drugs/amantadine-capsule.png', zh: TEXT.os_osData.ENTRY_IMAGES_e_dissociatives_zh_4, en: TEXT.os_osData.ENTRY_IMAGES_e_dissociatives_en_4 },
  ],
  'e-deliriants': [
    { src: '/media/drugs/dimenhydrinate-tablet.png', zh: TEXT.os_osData.ENTRY_IMAGES_e_deliriants_zh, en: TEXT.os_osData.ENTRY_IMAGES_e_deliriants_en },
    { src: '/media/drugs/dimenhydrinate-lozenge.png', zh: TEXT.os_osData.ENTRY_IMAGES_e_deliriants_zh_2, en: TEXT.os_osData.ENTRY_IMAGES_e_deliriants_en_2 },
  ],
  'e-sedatives': [
    { src: '/media/drugs/clonazepam-tablet.png', zh: TEXT.os_osData.ENTRY_IMAGES_e_sedatives_zh, en: TEXT.os_osData.ENTRY_IMAGES_e_sedatives_en },
    { src: '/media/drugs/clonazepam-injection.png', zh: TEXT.os_osData.ENTRY_IMAGES_e_sedatives_zh_2, en: TEXT.os_osData.ENTRY_IMAGES_e_sedatives_en_2 },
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
        meta: L(formatGameText(TEXT.os_osData.buildImageNodes_meta, [entry.code, entry.title]), formatGameText(TEXT.os_osData.buildImageNodes_meta, [entry.code, entry.title])),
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
      name: L(TEXT.os_osData.fs_desktop_catalyst_lnk_name, TEXT.os_osData.fs_desktop_catalyst_lnk_name),
      kind: 'shortcut',
      target: { type: 'app', appId: 'catalyst' },
      meta: L(
        TEXT.os_osData.fs_desktop_catalyst_lnk_meta,
        TEXT.os_osData.fs_desktop_catalyst_lnk_meta_2,
      ),
      content: L(TEXT.os_osData.fs_desktop_catalyst_lnk_content, TEXT.os_osData.fs_desktop_catalyst_lnk_content_2),
    })
  }

  const catalystReadme = L(
    [
      TEXT.os_osData.catalystReadme,
      '',
      TEXT.os_osData.catalystReadme_2,
      TEXT.os_osData.catalystReadme_3,
      '',
      TEXT.os_osData.catalystReadme_4,
      TEXT.os_osData.catalystReadme_5,
    ].join('\n'),
    [
      TEXT.os_osData.catalystReadme,
      '',
      TEXT.os_osData.catalystReadme_6,
      TEXT.os_osData.catalystReadme_7,
      '',
      TEXT.os_osData.catalystReadme_8,
      TEXT.os_osData.catalystReadme_9,
    ].join('\n'),
  )

  const downloadChildren: FsNode[] = ideInstalled
    ? [
        {
          id: 'fs-downloads-catalyst',
          name: L(TEXT.os_osData.fs_downloads_catalyst_name, TEXT.os_osData.fs_downloads_catalyst_name),
          kind: 'folder',
          children: [
            {
              id: 'fs-catalyst-exe',
              name: L(TEXT.os_osData.fs_catalyst_exe_name, TEXT.os_osData.fs_catalyst_exe_name),
              kind: 'app',
              appId: 'catalyst',
              meta: L(TEXT.os_osData.fs_catalyst_exe_meta, TEXT.os_osData.fs_catalyst_exe_meta_2),
              content: L(
                TEXT.os_osData.fs_catalyst_exe_content,
                TEXT.os_osData.fs_catalyst_exe_content_2,
              ),
            },
            {
              id: 'fs-catalyst-readme',
              name: L(TEXT.os_osData.fs_catalyst_readme_name, TEXT.os_osData.fs_catalyst_readme_name_2),
              kind: 'text',
              content: catalystReadme,
              meta: L(TEXT.os_osData.fs_catalyst_readme_meta, TEXT.os_osData.fs_catalyst_readme_meta_2),
            },
          ],
        },
      ]
    : []

  const drive: FsNode = {
    id: 'fs-c',
    name: L(TEXT.os_osData.fs_c_name, TEXT.os_osData.fs_c_name_2),
    kind: 'drive',
    meta: L(TEXT.os_osData.fs_c_meta, TEXT.os_osData.fs_c_meta_2),
    children: [
      {
        id: 'fs-desktop',
        name: L(TEXT.ui["桌面"].zh, TEXT.os_osData.fs_desktop_name),
        kind: 'folder',
        children: desktopChildren,
      },
      {
        id: 'fs-documents',
        name: L(TEXT.os_osData.fs_documents_name, TEXT.os_osData.fs_documents_name_2),
        kind: 'folder',
        children: [
          {
            id: 'fs-docs-odw',
            name: L(TEXT.os_osData.fs_docs_odw_name, TEXT.os_osData.fs_docs_odw_name_2),
            kind: 'folder',
            children: buildDocumentNodes(entries),
          },
        ],
      },
      {
        id: 'fs-pictures',
        name: L(TEXT.ui["图片"].zh, TEXT.os_osData.fs_pictures_name),
        kind: 'folder',
        children: [
          {
            id: 'fs-pics-odw',
            name: L(TEXT.os_osData.fs_pics_odw_name, TEXT.os_osData.fs_pics_odw_name_2),
            kind: 'folder',
            children: buildImageNodes(entries, locale),
          },
        ],
      },
      {
        id: 'fs-downloads',
        name: L(TEXT.os_osData.fs_downloads_name, TEXT.os_osData.fs_downloads_name_2),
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
