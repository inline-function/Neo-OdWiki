import { useState } from 'react'
import { t } from '../../i18n'
import { useProgress } from '../../store'
import { getMails, pick } from '../osData'
import { markMailRead, useOsState } from '../osStore'

export function Mail() {
  const os = useOsState()
  const progress = useProgress()
  const locale = progress.locale
  const mails = getMails(
    progress.mailStatus !== 'idle',
    progress.deepMailStatus !== 'locked',
    progress.d04.step === 'stopped',
  )
  const [selectedId, setSelectedId] = useState<string | null>(null)
  const selected = mails.find((mail) => mail.id === selectedId) ?? null
  const unread = mails.filter((mail) => !os.readMail.includes(mail.id)).length

  const openMail = (id: string) => {
    setSelectedId(id)
    markMailRead(id)
  }

  return (
    <div className="os-app os-mail">
      <div className="os-mail-side">
        <div className="os-mail-side-head">
          <span>{t('收件箱')}</span>
          <span className="os-mail-count">{t('{n} 封未读', { n: unread })}</span>
        </div>
        <div className="os-mail-list" role="group" aria-label={t('收件箱')}>
          {mails.map((mail) => {
            const isUnread = !os.readMail.includes(mail.id)
            return (
              <button
                key={mail.id}
                type="button"
                className={`os-mail-item${selectedId === mail.id ? ' active' : ''}`}
                onClick={() => openMail(mail.id)}
              >
                <span className="os-mail-item-top">
                  <span className="os-mail-from">
                    {isUnread && <i className="os-mail-unread" aria-hidden="true" />}
                    {pick(mail.from, locale)}
                  </span>
                  <span className="os-mail-item-date">{pick(mail.date, locale)}</span>
                </span>
                <span className="os-mail-item-sub">{pick(mail.subject, locale)}</span>
                <span className="os-mail-item-excerpt">{pick(mail.body, locale).split('\n')[0]}</span>
              </button>
            )
          })}
        </div>
      </div>

      <div className="os-mail-reader">
        {selected ? (
          <>
            <div className="os-mail-head">
              <h3 className="os-mail-subject">{pick(selected.subject, locale)}</h3>
              <dl className="os-mail-meta">
                <dt>{t('发件人')}</dt>
                <dd>{pick(selected.from, locale)}</dd>
                <dt>{t('收件人')}</dt>
                <dd>{pick(selected.to, locale)}</dd>
                <dt>{t('时间')}</dt>
                <dd>{pick(selected.date, locale)}</dd>
              </dl>
            </div>
            <p className="os-mail-body">{pick(selected.body, locale)}</p>
            {selected.link && (
              <a className="os-mail-link" href={selected.link.href}>
                {selected.link.label}
              </a>
            )}
          </>
        ) : (
          <div className="os-empty">
            <p>{t('选择一封邮件')}</p>
          </div>
        )}
      </div>
    </div>
  )
}
