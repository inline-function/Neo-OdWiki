import { TEXT } from '../texts/text'
import { AccessBadge, AccessBlocked } from './accessUi'
import { canAccess, NEWS_ACCESS } from './access'
import { t } from './i18n'
import { useProgress } from './store'

export interface NewsCopy {
  date: string
  title: string
  lead: string
  body: string[]
}

export type NewsKey = 'video' | 'vote' | 'scheduling'

const NEWS_PATHS: Record<NewsKey, string> = {
  video: '2026-04-10',
  vote: '2026-12-20',
  scheduling: '2024-05-07',
}

const NEWS: Record<NewsKey, Record<'zh' | 'en', NewsCopy>> = {
  video: {
    zh: {
      date: TEXT.NewsPage.NEWS_video_zh_date,
      title: TEXT.ui["禁毒视频点名「境外 OD 教程网」"].zh,
      lead: TEXT.NewsPage.NEWS_video_zh_lead,
      body: [
        TEXT.NewsPage.NEWS_video_zh_body,
        TEXT.NewsPage.NEWS_video_zh_body_2,
        TEXT.NewsPage.NEWS_video_zh_body_3,
        TEXT.NewsPage.NEWS_video_zh_body_4,
        TEXT.NewsPage.NEWS_video_zh_body_5,
        TEXT.NewsPage.NEWS_video_zh_body_6,
        TEXT.NewsPage.NEWS_video_zh_body_7,
        TEXT.NewsPage.NEWS_video_zh_body_8,
        TEXT.NewsPage.NEWS_video_zh_body_9,
        TEXT.NewsPage.NEWS_video_zh_body_10,
        TEXT.NewsPage.NEWS_video_zh_body_11,
      ],
    },
    en: {
      date: TEXT.NewsPage.NEWS_video_en_date,
      title: TEXT.NewsPage.NEWS_video_en_title,
      lead: TEXT.NewsPage.NEWS_video_en_lead,
      body: [
        TEXT.NewsPage.NEWS_video_en_body,
        TEXT.NewsPage.NEWS_video_en_body_2,
        TEXT.NewsPage.NEWS_video_en_body_3,
        TEXT.NewsPage.NEWS_video_en_body_4,
        TEXT.NewsPage.NEWS_video_en_body_5,
        TEXT.NewsPage.NEWS_video_en_body_6,
        TEXT.NewsPage.NEWS_video_en_body_7,
        TEXT.NewsPage.NEWS_video_en_body_8,
        TEXT.NewsPage.NEWS_video_en_body_9,
        TEXT.NewsPage.NEWS_video_en_body_10,
        TEXT.NewsPage.NEWS_video_en_body_11,
      ],
    },
  },
  vote: {
    zh: {
      date: TEXT.NewsPage.NEWS_vote_zh_date,
      title: TEXT.ui["高原投票：逐出"].zh,
      lead: TEXT.NewsPage.NEWS_vote_zh_lead,
      body: [
        TEXT.NewsPage.NEWS_vote_zh_body,
        TEXT.NewsPage.NEWS_vote_zh_body_2,
        TEXT.NewsPage.NEWS_vote_zh_body_3,
        TEXT.NewsPage.NEWS_vote_zh_body_4,
        TEXT.NewsPage.NEWS_vote_zh_body_5,
        TEXT.NewsPage.NEWS_vote_zh_body_6,
        TEXT.NewsPage.NEWS_vote_zh_body_7,
        TEXT.NewsPage.NEWS_vote_zh_body_8,
        TEXT.NewsPage.NEWS_vote_zh_body_9,
        TEXT.NewsPage.NEWS_vote_zh_body_10,
        TEXT.NewsPage.NEWS_vote_zh_body_11,
        TEXT.NewsPage.NEWS_vote_zh_body_12,
        TEXT.NewsPage.NEWS_vote_zh_body_13,
      ],
    },
    en: {
      date: TEXT.NewsPage.NEWS_vote_en_date,
      title: TEXT.NewsPage.NEWS_vote_en_title,
      lead: TEXT.NewsPage.NEWS_vote_en_lead,
      body: [
        TEXT.NewsPage.NEWS_vote_en_body,
        TEXT.NewsPage.NEWS_vote_en_body_2,
        TEXT.NewsPage.NEWS_vote_en_body_3,
        TEXT.NewsPage.NEWS_vote_en_body_4,
        TEXT.NewsPage.NEWS_vote_en_body_5,
        TEXT.NewsPage.NEWS_vote_en_body_6,
        TEXT.NewsPage.NEWS_vote_en_body_7,
        TEXT.NewsPage.NEWS_vote_en_body_8,
        TEXT.NewsPage.NEWS_vote_en_body_9,
        TEXT.NewsPage.NEWS_vote_en_body_10,
        TEXT.NewsPage.NEWS_vote_en_body_11,
        TEXT.NewsPage.NEWS_vote_en_body_12,
        TEXT.NewsPage.NEWS_vote_en_body_13,
      ],
    },
  },
  scheduling: {
    zh: {
      date: TEXT.NewsPage.NEWS_scheduling_zh_date,
      title: TEXT.ui["右美沙芬列管"].zh,
      lead: TEXT.NewsPage.NEWS_scheduling_zh_lead,
      body: [
        TEXT.NewsPage.NEWS_scheduling_zh_body,
        TEXT.NewsPage.NEWS_scheduling_zh_body_2,
        TEXT.NewsPage.NEWS_scheduling_zh_body_3,
        TEXT.NewsPage.NEWS_scheduling_zh_body_4,
        TEXT.NewsPage.NEWS_scheduling_zh_body_5,
        TEXT.NewsPage.NEWS_scheduling_zh_body_6,
        TEXT.NewsPage.NEWS_scheduling_zh_body_7,
        TEXT.NewsPage.NEWS_scheduling_zh_body_8,
        TEXT.NewsPage.NEWS_scheduling_zh_body_9,
        TEXT.NewsPage.NEWS_scheduling_zh_body_10,
      ],
    },
    en: {
      date: TEXT.NewsPage.NEWS_scheduling_en_date,
      title: TEXT.NewsPage.NEWS_scheduling_en_title,
      lead: TEXT.NewsPage.NEWS_scheduling_en_lead,
      body: [
        TEXT.NewsPage.NEWS_scheduling_en_body,
        TEXT.NewsPage.NEWS_scheduling_en_body_2,
        TEXT.NewsPage.NEWS_scheduling_en_body_3,
        TEXT.NewsPage.NEWS_scheduling_en_body_4,
        TEXT.NewsPage.NEWS_scheduling_en_body_5,
        TEXT.NewsPage.NEWS_scheduling_en_body_6,
        TEXT.NewsPage.NEWS_scheduling_en_body_7,
        TEXT.NewsPage.NEWS_scheduling_en_body_8,
        TEXT.NewsPage.NEWS_scheduling_en_body_9,
        TEXT.NewsPage.NEWS_scheduling_en_body_10,
      ],
    },
  },
}

function newsKey(id: string | undefined): NewsKey {
  if (id === '2026-12-20' || id === '2026-12-23') return 'vote'
  if (id === '2024-05-07') return 'scheduling'
  return 'video'
}

export function newsTitle(id: string | undefined, locale: 'zh' | 'en'): string {
  return NEWS[newsKey(id)][locale === 'en' ? 'en' : 'zh'].title
}

export function getNewsItems(locale: 'zh' | 'en') {
  return (['video', 'vote', 'scheduling'] as NewsKey[]).map((id) => ({
    id,
    to: `/news/${NEWS_PATHS[id]}`,
    copy: NEWS[id][locale === 'en' ? 'en' : 'zh'],
  }))
}

export function NewsPage({ id }: { id?: string }) {
  const progress = useProgress()
  const key = newsKey(id)
  const c = NEWS[key][progress.locale === 'en' ? 'en' : 'zh']
  const required = NEWS_ACCESS[key]
  const allowed = canAccess(required, progress.accessLevel)

  return (
    <div className="reader">
      <div className="reader-head">
        <nav className="reader-crumb" aria-label={t('面包屑')}>
          <a href="#/home">{t('主页')}</a>
          <span>{TEXT.NewsPage.NewsPage}</span>
          <span>{t('高原新闻')}</span>
          <span>{TEXT.NewsPage.NewsPage}</span>
          <span className="mono">{c.date}</span>
        </nav>
        <div className="reader-tags">
          <span className="chip">{t('高原新闻')}</span>
          <span className="chip mono">{c.date}</span>
          <AccessBadge level={required} />
        </div>
        <h1 className="reader-title">{c.title}</h1>
        {allowed && <p className="reader-lead">{c.lead}</p>}
      </div>
      <div className="reader-layout entry-reader-layout">
        <article className="paper">
          <span className="paper-stamp">{t('高原新闻')}</span>
          {allowed ? (
            c.body.map((p, i) => <p key={i}>{p}</p>)
          ) : (
            <AccessBlocked required={required} />
          )}
        </article>
      </div>
    </div>
  )
}
