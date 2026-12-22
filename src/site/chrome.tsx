import { ENTRIES, getEntry } from './content'
import { t } from './i18n'
import type { Route, RouteName } from './router'
import { patchProgress, useProgress } from './store'
import { IconSearch } from './ui'

export function TopStrip() {
  const progress = useProgress()
  return (
    <div className="top-strip">
      <div className="top-strip-inner">
        <span className="ts-left">
          odw.local <span className="ts-dim">//</span> {t('档案站')} <span className="ts-dim">·</span>{' '}
          {t('访客模式')}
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
          <a className="ts-link" href="#/settings">
            {t('设置')}
          </a>
        </span>
      </div>
    </div>
  )
}

export function SiteHeader({ onSearch }: { onSearch: () => void }) {
  return (
    <header className="site-header">
      <div className="header-inner">
        <a className="brand" href="#/" aria-label={t('OverdoseWiki 首页')}>
          <span className="brand-icon">
            <img src="/favicon-72.png" srcSet="/favicon-72.png 1x, /favicon-144.png 2x" width={72} height={72} alt="" />
          </span>
          <span className="brand-text">
            <span className="brand-name" data-text="OverdoseWiki">
              OverdoseWiki
            </span>
            <span className="brand-sub">{t('研究、减害、恢复')}</span>
          </span>
        </a>
        <button type="button" className="wiki-search" onClick={onSearch} aria-label={t('搜索档案')}>
          <span className="ws-placeholder">{t('搜索碎片、词条、人物…')}</span>
          <span className="ws-key">/</span>
          <span className="ws-btn">
            <IconSearch size={13} /> {t('搜索')}
          </span>
        </button>
      </div>
    </header>
  )
}

const TABS: { to: string; label: string; match: RouteName[] }[] = [
  { to: '/', label: '首页', match: ['home'] },
  { to: '/fragments', label: '碎片', match: ['fragments', 'fragment'] },
  { to: '/entries', label: '词条', match: ['entries', 'entry'] },
  { to: '/people', label: '人物', match: ['people', 'person'] },
  { to: '/settings', label: '设置', match: ['settings'] },
]

export function WikiTabs({ route }: { route: Route }) {
  return (
    <nav className="wiki-tabs" aria-label={t('站点导航')}>
      <div className="wiki-tabs-inner">
        <div className="tabs-left">
          {TABS.map((tab) => {
            const active = tab.match.includes(route.name)
            return (
              <a
                key={tab.to}
                href={'#' + tab.to}
                className={active ? 'wiki-tab active' : 'wiki-tab'}
                aria-current={active ? 'page' : undefined}
              >
                <span className="wt-cn">{t(tab.label)}</span>
              </a>
            )
          })}
        </div>
        <span className="tabs-path">odw.local{route.path === '/' ? '/' + t('首页') : decodeURIComponent(route.path)}</span>
      </div>
    </nav>
  )
}

const REF_CATS = ['药品', '主观效应', '术语', '文章'] as const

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
            <a className={route.name === 'home' ? 'side-link active' : 'side-link'} href="#/">
              {t('主页')}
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
                <kbd>{ENTRIES.filter((e) => e.category === cat).length}</kbd>
              </a>
            </li>
          ))}
          <li>
            <a
              className={activeCat === '学科引论' ? 'side-link active' : 'side-link'}
              href={`#/entries?cat=${encodeURIComponent('学科引论')}`}
            >
              {t('学科引论')}
              <kbd>{ENTRIES.filter((e) => e.category === '学科引论').length}</kbd>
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
  return (
    <footer className="site-footer">
      <div className="footer-inner">
        <div className="footer-brand">
          <img className="footer-icon" src="/favicon-36.png" srcSet="/favicon-36.png 1x, /favicon-72.png 2x" width={36} height={36} alt="" />
          <div>
            <div className="footer-name">
              OverdoseWiki <span>· {t('药物档案站')}</span>
            </div>
          </div>
        </div>
        <div className="footer-right">
          <div className="footer-links">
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
