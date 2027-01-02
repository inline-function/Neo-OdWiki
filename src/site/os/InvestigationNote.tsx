import { TEXT } from '../../texts/text'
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
        {gamma && <span className="investigation-tag">{TEXT.os_InvestigationNote.InvestigationNote}</span>}
      </div>
      {gamma ? (
        <>
          <p>{t('Gamma 权限已获取。现在可以回档案站看 Gamma 级文章了。')}</p>
          <p>
            {t('还有一件事：部门名录里有 D-01、D-02、D-03、D-05……唯独没有 D-04。D-04 为什么不见了？')}
          </p>
          <p className="investigation-clue">
            {t('旧告示：编号 D-04 已停用。停用事由：[已封存]。')}
          </p>
          <p className="investigation-clue">
            {t('部门页地址是 #/department/D-01 这种格式，也许只能自己写进去。')}
          </p>
          <a className="btn btn-ink investigation-btn" href="#/home">
            {t('返回档案站')}
          </a>
        </>
      ) : (
        <>
          <p>{t('居民账户只到 Beta。要拿 Gamma，得从站点后台走。')}</p>
          <ol className="investigation-steps">
            <li className={installed ? 'done' : 'active'}>
              <span className="investigation-step-no">{installed ? TEXT.os_InvestigationNote.InvestigationNote_2 : TEXT.os_InvestigationNote.InvestigationNote_3}</span>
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
              <span className="investigation-step-no">{TEXT.os_InvestigationNote.InvestigationNote_4}</span>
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
              <span className="investigation-step-no">{TEXT.os_InvestigationNote.InvestigationNote_5}</span>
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
