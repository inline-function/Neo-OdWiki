import { t } from '../../i18n'

export function RecycleBin() {
  return (
    <div className="os-app os-bin os-bin-clean">
      <div className="os-bin-preview">
        <div className="os-empty">
          <p>{t('回收站是空的。')}</p>
        </div>
      </div>
      <div className="os-status os-bin-status">
        <span>{t('回收站')}</span>
        <span>{t('{n} 项', { n: 0 })}</span>
      </div>
    </div>
  )
}
