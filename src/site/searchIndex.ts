import { TEXT } from '../texts/text'
import {
  DEPARTMENT_ACCESS,
  INTRO_ACCESS,
  NEWS_ACCESS,
  NOTICE_ACCESS,
  entryAccessLevel,
  type AccessLevel,
} from './access'
import { ENTRIES, type Block } from './content'
import { DEPARTMENTS } from './departments'
import { localizeDepartments } from './departments.en'
import { getIntroCopy } from './IntroPage'
import { getNewsItems } from './NewsPage'
import { getNoticeItems } from './NoticePage'
import { getLocale, t } from './i18n'

export interface PageSearchHit {
  id: string
  kindLabel: string
  title: string
  meta: string
  haystack: string
  to: string
  requiredLevel: AccessLevel
  suggested: boolean
}

function blockText(block: Block): string[] {
  switch (block.type) {
    case 'choice':
      return block.options
    case 'chat':
      return [block.speaker, block.text]
    case 'quote':
      return [block.text, block.cite ?? '']
    case 'field':
      return [block.label, block.text]
    default:
      return [block.text]
  }
}

// 搜索索引收录当前保留的页面：首页、简介、部门、词条、公告、新闻与设置。
export function buildPageSearchIndex(): PageSearchHit[] {
  const locale = getLocale()
  const labels =
    locale === 'en'
      ? { page: 'Page', intro: TEXT.searchIndex.labels_intro, dept: 'Dept.', entry: 'Entry', notice: 'Notice', news: 'News' }
      : { page: TEXT.searchIndex.labels_page, intro: TEXT.ui["简介"].zh, dept: TEXT.ui["部门"].zh, entry: TEXT.ui["词条"].zh, notice: TEXT.searchIndex.labels_notice, news: TEXT.searchIndex.labels_news }

  const make = (
    id: string,
    kindLabel: string,
    title: string,
    meta: string,
    to: string,
    parts: (string | undefined | null)[],
    requiredLevel: AccessLevel,
    suggested = false,
  ): PageSearchHit => ({
    id,
    kindLabel,
    title,
    meta,
    to,
    haystack: [title, meta, ...parts.filter(Boolean)].join(' ').toLowerCase(),
    requiredLevel,
    suggested,
  })

  const noticeItems = getNoticeItems(locale)
  const newsItems = getNewsItems(locale)
  const intro = getIntroCopy(locale)
  const departments = localizeDepartments(DEPARTMENTS, locale)

  const hits: PageSearchHit[] = [
    make(
      'page-home',
      labels.page,
      t('主页'),
      `OverdoseWiki · ${t('档案站')}`,
      '/home',
      [
        t('主页'),
        t('简介'),
        t('部门'),
        t('设置'),
        t('站点公告'),
        ...noticeItems.map((item) => item.copy.title),
        t('高原新闻'),
        ...newsItems.map((item) => item.copy.title),
        t('文章发布'),
        t('走入高原'),
        t('你推开了一扇虚掩着的门，'),
        t('而你的心智，就是这扇门的钥匙。'),
        t('这里只不过是一场'),
        t('海市蜃楼'),
      ],
      'Alpha',
      true,
    ),
    make(
      'page-intro',
      labels.intro,
      t('关于本站'),
      t('简介'),
      '/intro',
      [
        intro.lead,
        ...intro.blocks.map((block) =>
          block.kind === 'quote' && block.cite ? `${block.text} ${block.cite}` : block.text,
        ),
      ],
      INTRO_ACCESS,
      true,
    ),
    make(
      'page-departments',
      labels.dept,
      t('站点部门'),
      t('部门'),
      '/departments',
      departments.flatMap((dept) => [dept.name, dept.tagline, dept.summary]),
      'Alpha',
      true,
    ),
    ...departments.map((dept) =>
      make(
        `page-department-${dept.id}`,
        labels.dept,
        dept.name,
        `${dept.code} · ${t('部门')}`,
        `/department/${dept.code}`,
        [
          dept.tagline,
          dept.summary,
          dept.clearance,
          dept.status,
          dept.office,
          ...dept.overview,
          ...dept.duties,
          ...dept.notices.map((notice) => `${notice.code} ${notice.text}`),
          ...dept.related.map((related) => related.label),
        ],
        DEPARTMENT_ACCESS,
      ),
    ),
    ...ENTRIES.flatMap((entry) => {
      const required = entryAccessLevel(entry)
      if (!required) return []
      return [
        make(
          `entry-${entry.id}`,
          labels.entry,
          entry.title,
          `${entry.code} · ${t(entry.category)}`,
          `/entry/${entry.id}`,
          [entry.summary, ...entry.body.flatMap(blockText), ...(entry.drugTags?.subjective ?? []), ...(entry.drugTags?.effect ?? [])],
          required,
        ),
      ]
    }),
    ...noticeItems.map((item) =>
      make(
        `page-notice-${item.id}`,
        labels.notice,
        item.copy.title,
        `${t('站点公告')} · ${item.copy.dateValue}`,
        item.to,
        [
          item.copy.kicker,
          item.copy.subtitle,
          item.copy.stamp,
          item.copy.dateValue,
          item.copy.issuerValue,
          item.copy.relayValue,
          ...item.copy.body,
          ...item.copy.decisions,
          item.copy.closing,
          ...item.copy.sign,
        ],
        NOTICE_ACCESS[item.id],
        item.id === 'treaty' || item.id === 'statement',
      ),
    ),
    ...newsItems.map((item) =>
      make(
        `page-news-${item.id}`,
        labels.news,
        item.copy.title,
        `${t('高原新闻')} · ${item.copy.date}`,
        item.to,
        [item.copy.lead, ...item.copy.body],
        NEWS_ACCESS[item.id],
      ),
    ),
    make(
      'page-settings',
      labels.page,
      t('设置'),
      t('站点设置'),
      '/settings',
      [
        t('字号、语言与本地进度。'),
        t('界面语言'),
        t('正文字号'),
        t('减少动态效果'),
        t('本地进度'),
        t('清除本地进度'),
        t('键盘'),
        t('关于'),
      ],
      'Alpha',
    ),
  ]

  return hits
}
