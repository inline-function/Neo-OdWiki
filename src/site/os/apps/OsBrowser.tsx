import { TEXT } from '../../../texts/text'
import { useEffect, useState, type FormEvent } from 'react'
import { t } from '../../i18n'
import { patchProgress, useProgress } from '../../store'
import { IconRefresh } from '../../ui'
import { AppIcon, PixelArrow } from '../icons'

const START_URL = 'browser://start'
const ODW_URL = 'neo-od.wiki'
const CATALYST_URL = 'oldweb.soft/catalyst'

function normalizeUrl(raw: string): string {
  return raw
    .trim()
    .replace(/^https?:\/\//i, '')
    .replace(/\/+$/, '')
    .toLowerCase()
}

function HomeGlyph() {
  return (
    <svg viewBox="0 0 16 16" width="14" height="14" shapeRendering="crispEdges" aria-hidden="true" focusable="false">
      <rect x="7" y="1" width="2" height="1" fill="currentColor" />
      <rect x="6" y="2" width="4" height="1" fill="currentColor" />
      <rect x="5" y="3" width="6" height="1" fill="currentColor" />
      <rect x="4" y="4" width="8" height="1" fill="currentColor" />
      <rect x="3" y="5" width="10" height="1" fill="currentColor" />
      <rect x="2" y="6" width="12" height="1" fill="currentColor" />
      <rect x="3" y="7" width="2" height="7" fill="currentColor" />
      <rect x="11" y="7" width="2" height="7" fill="currentColor" />
      <rect x="3" y="13" width="10" height="1" fill="currentColor" />
      <rect x="7" y="9" width="2" height="5" fill="currentColor" />
    </svg>
  )
}

function LockGlyph() {
  return (
    <svg viewBox="0 0 12 12" width="12" height="12" shapeRendering="crispEdges" aria-hidden="true" focusable="false">
      <rect x="4" y="1" width="4" height="1" fill="currentColor" />
      <rect x="3" y="2" width="1" height="4" fill="currentColor" />
      <rect x="8" y="2" width="1" height="4" fill="currentColor" />
      <rect x="2" y="5" width="8" height="6" fill="currentColor" />
      <rect x="5" y="7" width="2" height="2" fill="var(--paper3)" />
    </svg>
  )
}

export function OsBrowser() {
  const progress = useProgress()
  const [history, setHistory] = useState<string[]>([START_URL])
  const [index, setIndex] = useState(0)
  const currentUrl = history[index] ?? START_URL
  const [address, setAddress] = useState('')
  const [query, setQuery] = useState('')
  const [submitted, setSubmitted] = useState('')
  const [reloadKey, setReloadKey] = useState(0)
  const [downloading, setDownloading] = useState(false)

  useEffect(() => {
    setAddress(currentUrl === START_URL ? '' : currentUrl)
  }, [currentUrl])

  const navigate = (raw: string) => {
    const url = normalizeUrl(raw)
    if (!url) return

    // ODW 的网页链接是 neo-od.wiki；进入真正的档案站窗口
    if (url === ODW_URL || url === `www.${ODW_URL}` || url === 'odw.local') {
      window.location.hash = '/home'
      return
    }
    if (url.startsWith(`${ODW_URL}/`) || url.startsWith(`www.${ODW_URL}/`)) {
      const rest = url.replace(/^(?:www\.)?neo-od\.wiki\/?/, '')
      window.location.hash = `/${rest}`
      return
    }

    if (url === currentUrl) {
      setAddress(currentUrl === START_URL ? '' : currentUrl)
      return
    }
    const next = [...history.slice(0, index + 1), url]
    setHistory(next)
    setIndex(next.length - 1)
  }

  const onSubmitAddress = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    navigate(address)
  }

  const onSearch = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    setSubmitted(query.trim())
  }

  const downloadCatalyst = () => {
    if (downloading || progress.ideInstalled) return
    setDownloading(true)
    window.setTimeout(() => {
      patchProgress({ ideInstalled: true })
      setDownloading(false)
    }, 900)
  }

  const isCatalystSearch = /catalyst|ide|kotlin/i.test(submitted)
  const tabTitle = currentUrl === START_URL ? t('新标签页') : currentUrl

  return (
    <div className="os-app os-browser">
      <div className="os-browser-tabs" role="tablist" aria-label={t('标签页')}>
        <div className="os-browser-tab active" role="tab" aria-selected="true">
          <span className="os-browser-tab-icon">
            <AppIcon id="browser" size={14} />
          </span>
          <span className="os-browser-tab-title">{tabTitle}</span>
          <button
            type="button"
            className="os-browser-tab-close"
            onClick={() => navigate(START_URL)}
            aria-label={t('关闭标签页')}
            title={t('关闭标签页')}
          >
            {TEXT.os_apps_OsBrowser.OsBrowser}
          </button>
        </div>
        <button
          type="button"
          className="os-browser-newtab"
          onClick={() => navigate(START_URL)}
          aria-label={t('新标签页')}
          title={t('新标签页')}
        >
          {TEXT.os_apps_OsBrowser.OsBrowser_2}
        </button>
      </div>

      <div className="os-browser-toolbar">
        <button
          type="button"
          className="os-nav-btn"
          disabled={index <= 0}
          onClick={() => setIndex((value) => Math.max(0, value - 1))}
          aria-label={t('后退')}
          title={t('后退')}
        >
          <PixelArrow dir="left" />
        </button>
        <button
          type="button"
          className="os-nav-btn"
          disabled={index >= history.length - 1}
          onClick={() => setIndex((value) => Math.min(history.length - 1, value + 1))}
          aria-label={t('前进')}
          title={t('前进')}
        >
          <PixelArrow dir="right" />
        </button>
        <button
          type="button"
          className="os-nav-btn"
          onClick={() => setReloadKey((key) => key + 1)}
          aria-label={t('刷新')}
          title={t('刷新')}
        >
          <IconRefresh size={13} />
        </button>
        <button
          type="button"
          className="os-nav-btn"
          onClick={() => navigate(START_URL)}
          aria-label={t('主页')}
          title={t('主页')}
        >
          <HomeGlyph />
        </button>

        <form className="os-address-form" onSubmit={onSubmitAddress}>
          <span className="os-address-lock" aria-hidden="true">
            <LockGlyph />
          </span>
          <input
            className="os-input os-address-input"
            value={address}
            onChange={(e) => setAddress(e.target.value)}
            placeholder={t('搜索或输入网址')}
            aria-label={t('地址栏')}
            spellCheck={false}
            autoComplete="off"
          />
          <button type="submit" className="os-address-go" aria-label={t('前往')} title={t('前往')}>
            <PixelArrow dir="right" />
          </button>
        </form>
      </div>

      <div className="os-browser-view" key={reloadKey}>
        {currentUrl === START_URL && (
          <div className="os-newtab">
            <form className="os-searchbox" onSubmit={onSearch}>
              <input
                className="os-input os-searchbox-input"
                value={query}
                onChange={(e) => {
                  setQuery(e.target.value)
                  setSubmitted('')
                }}
                placeholder={t('搜索')}
                aria-label={t('搜索')}
              />
              <button type="submit" className="os-btn">
                {t('搜索')}
              </button>
            </form>
            {submitted &&
              (isCatalystSearch ? (
                <div className="os-search-results">
                  <button
                    type="button"
                    className="os-search-result"
                    onClick={() => navigate(CATALYST_URL)}
                  >
                    <span className="os-search-result-title">{TEXT.os_apps_OsBrowser.OsBrowser_3}{t('旧网软件站')}</span>
                    <span className="os-search-result-url">{CATALYST_URL}</span>
                    <span className="os-search-result-desc">
                      {t('一个适合旧系统的 Kotlin 脚本编辑器。')}
                    </span>
                  </button>
                </div>
              ) : (
                <p className="os-muted os-search-empty">{t('没有找到相关结果。')}</p>
              ))}
          </div>
        )}

        {currentUrl === CATALYST_URL && (
          <div className="os-browser-page os-soft-page">
            <div className="os-page-url">{currentUrl}</div>
            <div className="os-soft-card">
              <span className="os-soft-kicker">{t('旧网软件站')}{TEXT.os_apps_OsBrowser.OsBrowser_4}{t('开发工具')}</span>
              <h2>{TEXT.os_apps_OsBrowser.OsBrowser_5}</h2>
              <p className="os-page-lead">{t('一个适合旧系统的 Kotlin 脚本编辑器。')}</p>
              <p className="os-soft-meta">{TEXT.os_apps_OsBrowser.OsBrowser_6}</p>
              {progress.ideInstalled ? (
                <div className="os-soft-installed">{t('已安装 Catalyst · 桌面已生成图标')}</div>
              ) : (
                <>
                  <button
                    type="button"
                    className="os-btn os-btn-primary"
                    disabled={downloading}
                    onClick={downloadCatalyst}
                  >
                    {downloading ? t('下载中…') : t('下载 Catalyst')}
                  </button>
                  {downloading && (
                    <div className="os-download-bar" aria-hidden="true">
                      <span />
                    </div>
                  )}
                </>
              )}
            </div>
          </div>
        )}

        {currentUrl !== START_URL && currentUrl !== CATALYST_URL && (
          <div className="os-browser-page">
            <div className="os-page-url">{currentUrl}</div>
            <h2>{t('无法访问此页面')}</h2>
            <div className="os-notice">
              <p>{t('无法打开该地址：{url}', { url: currentUrl })}</p>
              <button type="button" className="os-btn os-btn-sm" onClick={() => navigate(START_URL)}>
                {t('返回主页')}
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
