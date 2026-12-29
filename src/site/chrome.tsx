import { ACCESS_LABELS, nextAccessLevel } from './access'
import { asset } from './asset'
import { getEntry } from './content'
import { showToast, useToast } from './toast'
import { t } from './i18n'
import type { Route } from './router'
import { patchProgress, useProgress } from './store'
import { IconSearch } from './ui'

export function TopStrip({
  fullscreen,
  onMinimize,
  onToggleMaximize,
  onClose,
  onLogin,
}: {
  fullscreen: boolean
  onMinimize: () => void
  onToggleMaximize: () => void
  onClose: () => void
  onLogin: () => void
}) {
  const progress = useProgress()
  return (
    <div className="top-strip">
      <div className="top-strip-inner">
        <span className="ts-left">
          odw.local <span className="ts-dim">//</span> {t('档案站')} <span className="ts-dim">·</span>{' '}
          {progress.login
            ? progress.login.level === 'Gamma'
              ? t('站务模式')
              : t('居民模式')
            : t('访客模式')}
          <span className="ts-dim">/</span>
          <button type="button" className="ts-link" onClick={onLogin}>
            {progress.login ? t('账户') : t('登录')}
          </button>
        </span>
        <span className="ts-right">
          <button
            type="button"
            className="ts-link"
            onClick={() => patchProgress({ locale: progress.locale === 'zh' ? 'en' : 'zh' })}
            aria-label="Switch language"
          >
            {progress.locale === 'zh' ? 'EN' : '中文'}
          </button>
          <span className="ts-dim">/</span>
          <button
            type="button"
            className="ts-link ts-link-music"
            aria-pressed={progress.storyMusic}
            onClick={() => patchProgress({ storyMusic: !progress.storyMusic })}
          >
            {t('音乐')}
          </button>
          <span className="ts-dim">/</span>
          <a className="ts-link" href="#/settings">
            {t('设置')}
          </a>
          <span className="ts-window-btns" role="group" aria-label={t('窗口控制')}>
            <button
              type="button"
              className="ts-win-btn"
              onClick={onMinimize}
              aria-label={t('最小化窗口')}
              title={t('最小化窗口')}
            >
              _
            </button>
            <button
              type="button"
              className="ts-win-btn"
              onClick={onToggleMaximize}
              aria-label={fullscreen ? t('还原窗口') : t('最大化窗口')}
              title={fullscreen ? t('还原窗口') : t('最大化窗口')}
            >
              {fullscreen ? '❐' : '□'}
            </button>
            <button
              type="button"
              className="ts-win-btn ts-win-close"
              onClick={onClose}
              aria-label={t('关闭窗口')}
              title={t('关闭窗口')}
            >
              ×
            </button>
          </span>
        </span>
      </div>
    </div>
  )
}

export function SiteHeader({ onSearch }: { onSearch: () => void }) {
  return (
    <header className="site-header">
      <div className="header-inner">
        <a className="brand" href="#/home" aria-label={t('OverdoseWiki 首页')}>
          <span className="brand-icon">
            <img
              src={asset('/favicon-72.png')}
              srcSet={`${asset('/favicon-72.png')} 1x, ${asset('/favicon-144.png')} 2x`}
              width={72}
              height={72}
              alt=""
            />
          </span>
          <span className="brand-text">
            <span className="brand-name" data-text="OverdoseWiki">
              OverdoseWiki
            </span>
            <span className="brand-sub">{t('研究、减害、恢复')}</span>
          </span>
        </a>
        <button type="button" className="wiki-search" onClick={onSearch} aria-label={t('搜索档案')}>
          <span className="ws-placeholder">{t('搜索公告、新闻、部门…')}</span>
          <span className="ws-key">/</span>
          <span className="ws-btn">
            <IconSearch size={13} /> {t('搜索')}
          </span>
        </button>
      </div>
    </header>
  )
}

const REF_CATS = ['药品', '主观效应', '文章'] as const

const PRIMERS: { id: string; label: string }[] = [
  { id: 'e-psychopathology', label: '精神病理学' },
  { id: 'e-pharmacokinetics', label: '药代动力学' },
  { id: 'e-pharmacodynamics', label: '药效动力学' },
  { id: 'e-medicinal-chem', label: '药物化学' },
  { id: 'e-cbt', label: '认知行为疗法' },
  { id: 'e-psychodynamics', label: '精神动力学' },
]

export function Sidebar({ route }: { route: Route }) {
  const progress = useProgress()
  const currentEntry = route.name === 'entry' ? getEntry(route.id) : undefined
  const activeCat = route.name === 'entries' ? route.query.cat : currentEntry?.category
  return (
    <aside className="wiki-sidebar" aria-label={t('站点导航')}>
      <section className="side-box">
        <h2 className="side-title">{t('语言')}</h2>
        <ul className="side-list">
          <li>
            <button
              type="button"
              className={progress.locale === 'zh' ? 'side-link side-btn active' : 'side-link side-btn'}
              aria-pressed={progress.locale === 'zh'}
              onClick={() => patchProgress({ locale: 'zh' })}
            >
              中文
            </button>
          </li>
          <li>
            <button
              type="button"
              className={progress.locale === 'en' ? 'side-link side-btn active' : 'side-link side-btn'}
              aria-pressed={progress.locale === 'en'}
              onClick={() => patchProgress({ locale: 'en' })}
            >
              English
            </button>
          </li>
        </ul>
      </section>

      <section className="side-box">
        <h2 className="side-title">{t('站点导航')}</h2>
        <ul className="side-list">
          <li>
            <a className={route.name === 'home' ? 'side-link active' : 'side-link'} href="#/home">
              {t('主页')}
            </a>
          </li>
          <li>
            <a className={route.name === 'intro' ? 'side-link active' : 'side-link'} href="#/intro">
              {t('简介')}
            </a>
          </li>
          <li>
            <a className={route.name === 'departments' || route.name === 'department' ? 'side-link active' : 'side-link'} href="#/departments">
              {t('部门')}
            </a>
          </li>
          <li>
            <a className={route.name === 'settings' ? 'side-link active' : 'side-link'} href="#/settings">
              {t('设置')}
            </a>
          </li>
        </ul>
      </section>

      <section className="side-box">
        <h2 className="side-title">{t('资料库')}</h2>
        <ul className="side-list">
          {REF_CATS.map((cat) => (
            <li key={cat}>
              <a
                className={activeCat === cat ? 'side-link active' : 'side-link'}
                href={`#/entries?cat=${encodeURIComponent(cat)}`}
              >
                {t(cat)}
              </a>
            </li>
          ))}
          <li>
            <a
              className={activeCat === '学科引论' ? 'side-link active' : 'side-link'}
              href={`#/entries?cat=${encodeURIComponent('学科引论')}`}
            >
              {t('学科引论')}
            </a>
            <ul className="side-sub">
              {PRIMERS.map((d) => (
                <li key={d.id}>
                  <a
                    className={route.name === 'entry' && route.id === d.id ? 'side-sub-link active' : 'side-sub-link'}
                    href={`#/entry/${d.id}`}
                  >
                    {t(d.label)}
                  </a>
                </li>
              ))}
            </ul>
          </li>
        </ul>
      </section>

    </aside>
  )
}

export function Footer() {
  const progress = useProgress()
  const cycleAccessLevel = () => {
    const next = nextAccessLevel(progress.accessLevel)
    patchProgress({ accessLevel: next })
    showToast(`${t('访问等级')} ${next} · ${t(ACCESS_LABELS[next])}`)
  }

  return (
    <footer className="site-footer">
      <div className="footer-inner">
        <div className="footer-brand">
          <img
            className="footer-icon"
            src={asset('/favicon-36.png')}
            srcSet={`${asset('/favicon-36.png')} 1x, ${asset('/favicon-72.png')} 2x`}
            width={36}
            height={36}
            alt=""
          />
          <div>
            <div className="footer-name">
              <button
                type="button"
                className="footer-brand-btn"
                onClick={cycleAccessLevel}
                title={t('点击切换访问等级')}
                aria-label={`${t('切换访问等级')}: ${t('访问等级')} ${progress.accessLevel} · ${t(ACCESS_LABELS[progress.accessLevel])}`}
              >
                OverdoseWiki
              </button>{' '}
              <span>· {t('药物档案站')}</span>
            </div>
            <div className="footer-access" aria-live="polite">
              {t('访问等级')} <strong>{progress.accessLevel}</strong> · {t(ACCESS_LABELS[progress.accessLevel])}
            </div>
          </div>
        </div>
        <div className="footer-right">
          <div className="footer-links">
            <a className="footer-link" href="#/os">
              {t('桌面')}
            </a>
            <a className="footer-link" href="#/settings">
              {t('设置')}
            </a>
            <button type="button" className="footer-link" onClick={() => window.scrollTo({ top: 0 })}>
              {t('回到顶部 ↑')}
            </button>
          </div>
          <div className="footer-meta">{t('odw.local · v0.3.1 像素重构 · Unifont 16 / Fusion Pixel 12')}</div>
        </div>
      </div>
    </footer>
  )
}

export function Toast() {
  const toast = useToast()
  if (!toast.message) return null
  return (
    <div key={toast.key} className="odw-toast" role="status" aria-live="polite">
      {toast.message}
    </div>
  )
}
