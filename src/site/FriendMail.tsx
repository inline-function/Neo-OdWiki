import { TEXT } from '../texts/text'
import { useEffect } from 'react'
import {
  canAccess,
  DEPARTMENT_ACCESS,
  entryAccessLevel,
  NOTICE_ACCESS,
  type AccessLevel,
} from './access'
import { getEntry } from './content'
import { t } from './i18n'
import { useRoute, type Route } from './router'
import { patchProgress, useProgress } from './store'

function betaBlocked(route: Route, current: AccessLevel): boolean {
  let required: AccessLevel | undefined
  switch (route.name) {
    case 'entry': {
      const entry = getEntry(route.id)
      required = entry ? entryAccessLevel(entry) : undefined
      break
    }
    case 'department':
      required = DEPARTMENT_ACCESS
      break
    case 'news':
      required = 'Beta'
      break
    case 'notice': {
      const key = route.id === 'statement' ? 'statement' : route.id === 'treaty' ? 'treaty' : 'emergency'
      required = NOTICE_ACCESS[key]
      break
    }
    default:
      return false
  }
  return required === 'Beta' && !canAccess(required, current)
}

export function FriendMail({ onCloseSite }: { onCloseSite: () => void }) {
  const route = useRoute()
  const progress = useProgress()
  const blocked = betaBlocked(route, progress.accessLevel)

  useEffect(() => {
    if (progress.mailStatus !== 'idle' || progress.login || !blocked) return
    const timer = window.setTimeout(() => patchProgress({ mailStatus: 'notified' }), 700)
    return () => window.clearTimeout(timer)
  }, [progress.mailStatus, progress.login, blocked])

  if (progress.mailStatus !== 'notified' || progress.login) return null
  const dismiss = () => patchProgress({ mailStatus: 'dismissed' })
  const goMail = () => {
    patchProgress({ mailStatus: 'dismissed' })
    onCloseSite()
  }

  return (
    <div className="mail-notify" role="status" aria-live="polite">
      <div className="mail-notify-head">
        <span className="mail-notify-tag">{t('新邮件')}</span>
        <span className="mail-notify-from">{t('朋友')}</span>
        <button type="button" className="mail-notify-close" onClick={dismiss} aria-label={t('关闭通知')}>
          {TEXT.FriendMail.FriendMail}
        </button>
      </div>
      <div className="mail-notify-subject">{t('试试这个账户')}</div>
      <p>{t('朋友给你发了一封新邮件。关闭网站，去桌面邮箱查看。')}</p>
      <button type="button" className="btn btn-ink mail-notify-btn" onClick={goMail}>
        {t('关闭网站，去邮箱查看')}
      </button>
    </div>
  )
}
