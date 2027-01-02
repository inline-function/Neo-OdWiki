import { TEXT } from '../texts/text'
import { AccessBadge, AccessBlocked } from './accessUi'
import { canAccess, NOTICE_ACCESS } from './access'
import { t } from './i18n'
import { useProgress } from './store'

export interface NoticeCopy {
  crumb: string
  kicker: string
  title: string
  subtitle: string
  stamp: string
  dateLabel: string
  dateValue: string
  issuerLabel: string
  issuerValue: string
  relayLabel: string
  relayValue: string
  body: string[]
  decisions: string[]
  closing: string
  sign: [string, string]
}

export type NoticeKey = 'emergency' | 'statement' | 'treaty'

const NOTICE_PATHS: Record<NoticeKey, string> = {
  emergency: '2026-04',
  treaty: 'treaty',
  statement: 'statement',
}

const NOTICES: Record<NoticeKey, Record<'zh' | 'en', NoticeCopy>> = {
  emergency: {
    zh: {
      crumb: TEXT.NoticePage.NOTICES_emergency_zh_crumb,
      kicker: TEXT.NoticePage.NOTICES_emergency_zh_kicker,
      title: TEXT.ui["紧急委员会处置公告"].zh,
      subtitle: TEXT.NoticePage.NOTICES_emergency_zh_subtitle,
      stamp: TEXT.NoticePage.NOTICES_emergency_zh_stamp,
      dateLabel: TEXT.ui["日期"].zh,
      dateValue: TEXT.NoticePage.NOTICES_emergency_zh_dateValue,
      issuerLabel: TEXT.NoticePage.NOTICES_emergency_zh_issuerLabel,
      issuerValue: TEXT.NoticePage.NOTICES_emergency_zh_issuerValue,
      relayLabel: TEXT.NoticePage.NOTICES_emergency_zh_relayLabel,
      relayValue: TEXT.NoticePage.NOTICES_emergency_zh_relayValue,
      body: [
        TEXT.NoticePage.NOTICES_emergency_zh_body,
        TEXT.NoticePage.NOTICES_emergency_zh_body_2,
        TEXT.NoticePage.NOTICES_emergency_zh_body_3,
      ],
      decisions: [
        TEXT.NoticePage.NOTICES_emergency_zh_decisions,
        TEXT.NoticePage.NOTICES_emergency_zh_decisions_2,
        TEXT.NoticePage.NOTICES_emergency_zh_decisions_3,
        TEXT.NoticePage.NOTICES_emergency_zh_decisions_4,
      ],
      closing: TEXT.NoticePage.NOTICES_emergency_zh_closing,
      sign: [TEXT.NoticePage.NOTICES_emergency_zh_sign, TEXT.NoticePage.NOTICES_emergency_zh_sign_2],
    },
    en: {
      crumb: TEXT.NoticePage.NOTICES_emergency_en_crumb,
      kicker: TEXT.NoticePage.NOTICES_emergency_en_kicker,
      title: TEXT.NoticePage.NOTICES_emergency_en_title,
      subtitle: TEXT.NoticePage.NOTICES_emergency_en_subtitle,
      stamp: TEXT.NoticePage.NOTICES_emergency_en_stamp,
      dateLabel: TEXT.NoticePage.NOTICES_emergency_en_dateLabel,
      dateValue: TEXT.NoticePage.NOTICES_emergency_en_dateValue,
      issuerLabel: TEXT.NoticePage.NOTICES_emergency_en_issuerLabel,
      issuerValue: TEXT.NoticePage.NOTICES_emergency_en_issuerValue,
      relayLabel: TEXT.NoticePage.NOTICES_emergency_en_relayLabel,
      relayValue: TEXT.NoticePage.NOTICES_emergency_en_relayValue,
      body: [
        TEXT.NoticePage.NOTICES_emergency_en_body,
        TEXT.NoticePage.NOTICES_emergency_en_body_2,
        TEXT.NoticePage.NOTICES_emergency_en_body_3,
      ],
      decisions: [
        TEXT.NoticePage.NOTICES_emergency_en_decisions,
        TEXT.NoticePage.NOTICES_emergency_en_decisions_2,
        TEXT.NoticePage.NOTICES_emergency_en_decisions_3,
        TEXT.NoticePage.NOTICES_emergency_en_decisions_4,
      ],
      closing:
        TEXT.NoticePage.NOTICES_emergency_en_closing,
      sign: [TEXT.NoticePage.NOTICES_emergency_en_sign, TEXT.NoticePage.NOTICES_emergency_en_sign_2],
    },
  },
  treaty: {
    zh: {
      crumb: TEXT.NoticePage.NOTICES_treaty_zh_crumb,
      kicker: TEXT.NoticePage.NOTICES_treaty_zh_kicker,
      title: TEXT.ui["OD 不扩散条约"].zh,
      subtitle: TEXT.NoticePage.NOTICES_treaty_zh_subtitle,
      stamp: TEXT.NoticePage.NOTICES_treaty_zh_stamp,
      dateLabel: TEXT.NoticePage.NOTICES_treaty_zh_dateLabel,
      dateValue: TEXT.NoticePage.NOTICES_treaty_zh_dateValue,
      issuerLabel: TEXT.NoticePage.NOTICES_treaty_zh_issuerLabel,
      issuerValue: TEXT.ui["后藤"].zh,
      relayLabel: TEXT.NoticePage.NOTICES_treaty_zh_relayLabel,
      relayValue: TEXT.NoticePage.NOTICES_treaty_zh_relayValue,
      body: [
        TEXT.NoticePage.NOTICES_treaty_zh_body,
      ],
      decisions: [
        TEXT.NoticePage.NOTICES_treaty_zh_decisions,
        TEXT.NoticePage.NOTICES_treaty_zh_decisions_2,
        TEXT.NoticePage.NOTICES_treaty_zh_decisions_3,
        TEXT.NoticePage.NOTICES_treaty_zh_decisions_4,
        TEXT.NoticePage.NOTICES_treaty_zh_decisions_5,
        TEXT.NoticePage.NOTICES_treaty_zh_decisions_6,
      ],
      closing: TEXT.NoticePage.NOTICES_treaty_zh_closing,
      sign: [TEXT.NoticePage.NOTICES_treaty_zh_sign, TEXT.NoticePage.NOTICES_treaty_zh_sign_2],
    },
    en: {
      crumb: TEXT.NoticePage.NOTICES_treaty_en_crumb,
      kicker: TEXT.NoticePage.NOTICES_treaty_en_kicker,
      title: TEXT.NoticePage.NOTICES_treaty_en_title,
      subtitle: TEXT.NoticePage.NOTICES_treaty_en_subtitle,
      stamp: TEXT.NoticePage.NOTICES_treaty_en_stamp,
      dateLabel: TEXT.NoticePage.NOTICES_treaty_en_dateLabel,
      dateValue: TEXT.NoticePage.NOTICES_treaty_en_dateValue,
      issuerLabel: TEXT.NoticePage.NOTICES_treaty_en_issuerLabel,
      issuerValue: TEXT.NoticePage.NOTICES_treaty_en_issuerValue,
      relayLabel: TEXT.NoticePage.NOTICES_treaty_en_relayLabel,
      relayValue: TEXT.NoticePage.NOTICES_treaty_en_relayValue,
      body: [
        TEXT.NoticePage.NOTICES_treaty_en_body,
      ],
      decisions: [
        TEXT.NoticePage.NOTICES_treaty_en_decisions,
        TEXT.NoticePage.NOTICES_treaty_en_decisions_2,
        TEXT.NoticePage.NOTICES_treaty_en_decisions_3,
        TEXT.NoticePage.NOTICES_treaty_en_decisions_4,
        TEXT.NoticePage.NOTICES_treaty_en_decisions_5,
        TEXT.NoticePage.NOTICES_treaty_en_decisions_6,
      ],
      closing:
        TEXT.NoticePage.NOTICES_treaty_en_closing,
      sign: [TEXT.NoticePage.NOTICES_treaty_en_sign, TEXT.NoticePage.NOTICES_treaty_en_sign_2],
    },
  },
  statement: {
    zh: {
      crumb: TEXT.NoticePage.NOTICES_statement_zh_crumb,
      kicker: TEXT.ui["站点声明"].zh,
      title: TEXT.NoticePage.NOTICES_statement_zh_title,
      subtitle: TEXT.NoticePage.NOTICES_statement_zh_subtitle,
      stamp: TEXT.NoticePage.NOTICES_statement_zh_stamp,
      dateLabel: TEXT.ui["日期"].zh,
      dateValue: TEXT.NoticePage.NOTICES_statement_zh_dateValue,
      issuerLabel: TEXT.NoticePage.NOTICES_statement_zh_issuerLabel,
      issuerValue: TEXT.NoticePage.NOTICES_statement_zh_issuerValue,
      relayLabel: TEXT.ui["执行"].zh,
      relayValue: TEXT.NoticePage.NOTICES_statement_zh_relayValue,
      body: [
        TEXT.NoticePage.NOTICES_statement_zh_body,
        TEXT.NoticePage.NOTICES_statement_zh_body_2,
        TEXT.NoticePage.NOTICES_statement_zh_body_3,
        TEXT.NoticePage.NOTICES_statement_zh_body_4,
      ],
      decisions: [
        TEXT.NoticePage.NOTICES_statement_zh_decisions,
        TEXT.NoticePage.NOTICES_statement_zh_decisions_2,
        TEXT.NoticePage.NOTICES_statement_zh_decisions_3,
        TEXT.NoticePage.NOTICES_statement_zh_decisions_4,
      ],
      closing: TEXT.NoticePage.NOTICES_statement_zh_closing,
      sign: [TEXT.NoticePage.NOTICES_statement_zh_sign, TEXT.NoticePage.NOTICES_statement_zh_sign_2],
    },
    en: {
      crumb: TEXT.NoticePage.NOTICES_statement_en_crumb,
      kicker: TEXT.NoticePage.NOTICES_statement_en_kicker,
      title: TEXT.NoticePage.NOTICES_statement_en_title,
      subtitle: TEXT.NoticePage.NOTICES_statement_en_subtitle,
      stamp: TEXT.NoticePage.NOTICES_statement_en_stamp,
      dateLabel: TEXT.NoticePage.NOTICES_statement_en_dateLabel,
      dateValue: TEXT.NoticePage.NOTICES_statement_en_dateValue,
      issuerLabel: TEXT.NoticePage.NOTICES_statement_en_issuerLabel,
      issuerValue: TEXT.NoticePage.NOTICES_statement_en_issuerValue,
      relayLabel: TEXT.NoticePage.NOTICES_statement_en_relayLabel,
      relayValue: TEXT.NoticePage.NOTICES_statement_en_relayValue,
      body: [
        TEXT.NoticePage.NOTICES_statement_en_body,
        TEXT.NoticePage.NOTICES_statement_en_body_2,
        TEXT.NoticePage.NOTICES_statement_en_body_3,
        TEXT.NoticePage.NOTICES_statement_en_body_4,
      ],
      decisions: [
        TEXT.NoticePage.NOTICES_statement_en_decisions,
        TEXT.NoticePage.NOTICES_statement_en_decisions_2,
        TEXT.NoticePage.NOTICES_statement_en_decisions_3,
        TEXT.NoticePage.NOTICES_statement_en_decisions_4,
      ],
      closing: TEXT.NoticePage.NOTICES_statement_en_closing,
      sign: [TEXT.NoticePage.NOTICES_statement_en_sign, TEXT.NoticePage.NOTICES_statement_en_sign_2],
    },
  },
}

function noticeKey(id: string | undefined): NoticeKey {
  if (id === 'statement') return 'statement'
  if (id === 'treaty') return 'treaty'
  return 'emergency'
}

export function noticeTitle(id: string | undefined, locale: 'zh' | 'en'): string {
  return NOTICES[noticeKey(id)][locale === 'en' ? 'en' : 'zh'].title
}

export function getNoticeItems(locale: 'zh' | 'en') {
  return (['emergency', 'treaty', 'statement'] as NoticeKey[]).map((id) => ({
    id,
    to: `/notice/${NOTICE_PATHS[id]}`,
    copy: NOTICES[id][locale === 'en' ? 'en' : 'zh'],
  }))
}

export function NoticePage({ id }: { id?: string }) {
  const progress = useProgress()
  const key = noticeKey(id)
  const c = NOTICES[key][progress.locale === 'en' ? 'en' : 'zh']
  const required = NOTICE_ACCESS[key]
  const allowed = canAccess(required, progress.accessLevel)

  return (
    <div className="reader notice-reader" data-kind={key}>
      <nav className="reader-crumb" aria-label={t('面包屑')}>
        <a href="#/home">{t('主页')}</a>
        <span>{TEXT.NoticePage.NoticePage}</span>
        <span>{t('站点公告')}</span>
        <span>{TEXT.NoticePage.NoticePage}</span>
        <span>{c.crumb}</span>
      </nav>

      <div className="reader-layout notice-layout">
        <article className="paper notice-paper">
          <header className="notice-head">
            <span className="notice-kicker">{c.kicker}</span>
            <h1 className="notice-title">{c.title}</h1>
            <p className="notice-subtitle">{c.subtitle}</p>
            <div className="notice-access">
              <AccessBadge level={required} />
            </div>
          </header>
          {allowed && <span className="notice-stamp">{c.stamp}</span>}

          {allowed ? (
            <>
              <dl className="notice-meta">
                <div>
                  <dt>{c.dateLabel}</dt>
                  <dd>{c.dateValue}</dd>
                </div>
                <div>
                  <dt>{c.issuerLabel}</dt>
                  <dd>{c.issuerValue}</dd>
                </div>
                <div>
                  <dt>{c.relayLabel}</dt>
                  <dd>{c.relayValue}</dd>
                </div>
              </dl>

              {c.body.map((p, i) => (
                <p key={i}>{p}</p>
              ))}

              <ul className="notice-decisions">
                {c.decisions.map((item, i) => (
                  <li key={i}>{item}</li>
                ))}
              </ul>

              <p>{c.closing}</p>

              <footer className="notice-sign">
                {c.sign[0]}
                <br />
                {c.sign[1]}
              </footer>
            </>
          ) : (
            <AccessBlocked required={required} />
          )}
        </article>
      </div>
    </div>
  )
}
