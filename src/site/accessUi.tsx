import { TEXT } from '../texts/text'
import { ACCESS_LABELS, type AccessLevel } from './access'
import { t } from './i18n'
import { useProgress } from './store'
import { IconLock } from './ui'

export function AccessBadge({ level }: { level: AccessLevel }) {
  return (
    <span className={`access-chip access-${level.toLowerCase()}`}>
      {t('访问等级')} <strong>{level}</strong>{TEXT.accessUi.AccessBadge}{t(ACCESS_LABELS[level])}
    </span>
  )
}

export function AccessBlocked({ required }: { required: AccessLevel }) {
  const progress = useProgress()
  const current = progress.accessLevel
  return (
    <div className="locked-body access-blocked">
      <span className="locked-glyph">
        <IconLock size={22} />
      </span>
      <h2>{t('访问等级不足')}</h2>
      <p>
        {t('本页需要访问等级 {required} · {requiredLabel}；当前为 {current} · {currentLabel}。', {
          required,
          requiredLabel: t(ACCESS_LABELS[required]),
          current,
          currentLabel: t(ACCESS_LABELS[current]),
        })}
      </p>
    </div>
  )
}
