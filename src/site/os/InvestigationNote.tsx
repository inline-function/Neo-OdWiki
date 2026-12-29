import { t } from '../i18n'
import { useProgress } from '../store'
import type { OsAppId } from './osData'
import { useOsState } from './osStore'

export function InvestigationNote({ onOpenApp }: { onOpenApp: (id: OsAppId) => void }) {
  const progress = useProgress()
  const os = useOsState()
  if (!os.readMail.includes('m-deeper')) return null

  const gamma = progress.login?.level === 'Gamma'
  const installed = progress.ideInstalled

  return (
    <aside className="investigation-note" aria-live="polite">
      <div className="investigation-head">
        <span>{t('调查笔记')}</span>
        {gamma && <span className="investigation-tag">Gamma</span>}
      </div>
      {gamma ? (
        <>
          <p>{t('Gamma 权限已获取。现在可以回档案站看那些之前看不到的文章了。')}</p>
          <a className="btn btn-ink investigation-btn" href="#/home">
            {t('返回档案站')}
          </a>
        </>
      ) : (
        <>
          <p>{t('居民账户只到 Beta。要拿 Gamma，得从站点后台走。')}</p>
          <ol className="investigation-steps">
            <li className={installed ? 'done' : 'active'}>
              <span className="investigation-step-no">{installed ? '✓' : '1'}</span>
              <div>
                <strong>{t('打开浏览器，搜索并下载 Catalyst')}</strong>
                {!installed && (
                  <button
                    type="button"
                    className="investigation-link"
                    onClick={() => onOpenApp('browser')}
                  >
                    {t('打开浏览器')}
                  </button>
                )}
              </div>
            </li>
            <li className={!installed ? 'pending' : 'active'}>
              <span className="investigation-step-no">2</span>
              <div>
                <strong>{t('打开 Catalyst，编写并运行入侵脚本')}</strong>
                {installed && (
                  <button
                    type="button"
                    className="investigation-link"
                    onClick={() => onOpenApp('catalyst')}
                  >
                    {t('打开 Catalyst')}
                  </button>
                )}
              </div>
            </li>
            <li className="pending">
              <span className="investigation-step-no">3</span>
              <div>
                <strong>{t('返回档案站，查看 Gamma 级文章')}</strong>
              </div>
            </li>
          </ol>
        </>
      )}
    </aside>
  )
}
