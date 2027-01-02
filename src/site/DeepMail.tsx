import { TEXT } from '../texts/text'
import { useEffect } from 'react'
import { t } from './i18n'
import { patchProgress, useProgress } from './store'

export const BETA_ARTICLES = ['e-huifushu', 'e-yinlun', 'e-fenlun']

export function DeepMail({ onCloseSite }: { onCloseSite: () => void }) {
  const progress = useProgress()
  const allRead = BETA_ARTICLES.every((id) => progress.readEntries.includes(id))

  useEffect(() => {
    if (
      progress.deepMailStatus !== 'locked' ||
      !progress.login ||
      progress.login.level !== 'Beta' ||
      !allRead
    ) {
      return
    }
    const timer = window.setTimeout(() => patchProgress({ deepMailStatus: 'notified' }), 800)
    return () => window.clearTimeout(timer)
  }, [progress.deepMailStatus, progress.login, allRead])

  if (progress.deepMailStatus !== 'notified') return null
  const dismiss = () => patchProgress({ deepMailStatus: 'dismissed' })
  const goMail = () => {
    patchProgress({ deepMailStatus: 'dismissed' })
    onCloseSite()
  }

  return (
    <div className="mail-notify" role="status" aria-live="polite">
      <div className="mail-notify-head">
        <span className="mail-notify-tag">{t('新邮件')}</span>
        <span className="mail-notify-from">{t('朋友')}</span>
        <button type="button" className="mail-notify-close" onClick={dismiss} aria-label={t('关闭通知')}>
          {TEXT.DeepMail.DeepMail}
        </button>
      </div>
      <div className="mail-notify-subject">{t('更深的东西')}</div>
      <p>{t('朋友给你发了一封新邮件。关闭网站，去桌面邮箱查看。')}</p>
      <button type="button" className="btn btn-ink mail-notify-btn" onClick={goMail}>
        {t('关闭网站，去邮箱查看')}
      </button>
    </div>
  )
}
