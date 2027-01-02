import { TEXT, formatGameText } from '../../texts/text'
import { useEffect, useState } from 'react'
import { asset } from '../asset'
import { t } from '../i18n'
import { useProgress } from '../store'
import { AppIcon } from './icons'
import { getMails, getOsApps, type OsAppId } from './osData'
import { useOsState } from './osStore'
import type { OsWindowState } from './WindowFrame'

interface Props {
  windows: OsWindowState[]
  activeId: OsAppId | null
  startOpen: boolean
  odwMinimized: boolean
  onToggleStart: () => void
  onCloseStart: () => void
  music: boolean
  onToggleMusic: () => void
  onOpenApp: (id: OsAppId) => void
  onRestoreOdw: () => void
  onReset: () => void
}

function pad2(value: number): string {
  return String(value).padStart(2, '0')
}

function FullscreenGlyph({ active }: { active: boolean }) {
  return (
    <svg viewBox="0 0 16 16" width="20" height="20" shapeRendering="crispEdges" aria-hidden="true" focusable="false">
      {active ? (
        <>
          <rect x="2" y="2" width="5" height="2" fill="currentColor" />
          <rect x="2" y="2" width="2" height="5" fill="currentColor" />
          <rect x="9" y="2" width="5" height="2" fill="currentColor" />
          <rect x="12" y="2" width="2" height="5" fill="currentColor" />
          <rect x="2" y="12" width="5" height="2" fill="currentColor" />
          <rect x="2" y="9" width="2" height="5" fill="currentColor" />
          <rect x="9" y="12" width="5" height="2" fill="currentColor" />
          <rect x="12" y="9" width="2" height="5" fill="currentColor" />
        </>
      ) : (
        <>
          <rect x="1" y="1" width="6" height="2" fill="currentColor" />
          <rect x="1" y="1" width="2" height="6" fill="currentColor" />
          <rect x="9" y="1" width="6" height="2" fill="currentColor" />
          <rect x="13" y="1" width="2" height="6" fill="currentColor" />
          <rect x="1" y="13" width="6" height="2" fill="currentColor" />
          <rect x="1" y="9" width="2" height="6" fill="currentColor" />
          <rect x="9" y="13" width="6" height="2" fill="currentColor" />
          <rect x="13" y="9" width="2" height="6" fill="currentColor" />
        </>
      )}
    </svg>
  )
}

function useRealtimeClock() {
  const [now, setNow] = useState(() => new Date())
  useEffect(() => {
    const timer = window.setInterval(() => setNow(new Date()), 1000)
    return () => window.clearInterval(timer)
  }, [])
  return now
}

export function OsDesktop({
  windows,
  activeId,
  startOpen,
  odwMinimized,
  onToggleStart,
  onCloseStart,
  music,
  onToggleMusic,
  onOpenApp,
  onRestoreOdw,
  onReset,
}: Props) {
  const openIds = new Set(windows.map((w) => w.id))
  const os = useOsState()
  const progress = useProgress()
  const apps = getOsApps(progress.ideInstalled)
  const unreadMail = getMails(
    progress.mailStatus !== 'idle',
    progress.deepMailStatus !== 'locked',
    progress.d04.step === 'stopped',
  ).filter((mail) => !os.readMail.includes(mail.id)).length
  const [fullscreen, setFullscreen] = useState(false)
  const now = useRealtimeClock()
  const timeText = `${pad2(now.getHours())}:${pad2(now.getMinutes())}`
  const dateText = `${now.getFullYear()}/${pad2(now.getMonth() + 1)}/${pad2(now.getDate())}`

  useEffect(() => {
    const onFullscreenChange = () => setFullscreen(!!document.fullscreenElement)
    document.addEventListener('fullscreenchange', onFullscreenChange)
    return () => document.removeEventListener('fullscreenchange', onFullscreenChange)
  }, [])

  const toggleFullscreen = async () => {
    try {
      if (document.fullscreenElement) await document.exitFullscreen()
      else await document.documentElement.requestFullscreen()
    } catch {
      // 浏览器或嵌入环境不允许全屏时不改变状态
    }
    onCloseStart()
  }

  return (
    <>
      <nav className="os-icons" aria-label={t('桌面图标')}>
        {apps.map((app) => {
          const title = t(app.titleKey)
          return (
            <button
              key={app.id}
              type="button"
              className="os-desktop-icon"
              onClick={() => onOpenApp(app.id)}
              aria-label={t('打开 {name}', { name: title })}
              title={title}
            >
              <span className="os-desktop-icon-art">
                <AppIcon id={app.id} size={48} />
                {app.id === 'mail' && unreadMail > 0 && (
                  <span className="os-icon-badge" aria-hidden="true">
                    {unreadMail}
                  </span>
                )}
              </span>
              <span className="os-desktop-icon-label">{title}</span>
            </button>
          )
        })}
      </nav>

      {startOpen && (
        <>
          <button
            type="button"
            className="os-start-backdrop"
            aria-label={t('关闭开始菜单')}
            tabIndex={-1}
            onClick={onCloseStart}
          />
          <div className="os-start-menu" role="menu" aria-label={t('开始菜单')}>
            <div className="os-start-head">
              <span className="os-start-avatar" aria-hidden="true">
                {TEXT.os_OsDesktop.OsDesktop}
              </span>
              <span className="os-start-user">
                <strong>{t('用户')}</strong>
              </span>
            </div>
            <div className="os-start-apps">
              {apps.map((app) => (
                <button
                  key={app.id}
                  type="button"
                  className="os-start-app"
                  role="menuitem"
                  onClick={() => onOpenApp(app.id)}
                >
                  <AppIcon id={app.id} size={20} />
                  <span>{t(app.titleKey)}</span>
                </button>
              ))}
              <button
                type="button"
                className={`os-start-app os-start-music${music ? ' playing' : ''}`}
                role="menuitem"
                aria-pressed={music}
                onClick={() => {
                  onToggleMusic()
                  onCloseStart()
                }}
              >
                <span className="os-music-note" aria-hidden="true">
                  {TEXT.os_OsDesktop.OsDesktop_2}
                </span>
                <span>{music ? t('关闭音乐') : t('播放音乐')}</span>
              </button>
              <button
                type="button"
                className="os-start-app"
                role="menuitem"
                onClick={() => void toggleFullscreen()}
              >
                <FullscreenGlyph active={fullscreen} />
                <span>{fullscreen ? t('退出全屏') : t('全屏')}</span>
              </button>
            </div>
            <div className="os-start-foot">
              <button
                type="button"
                className="os-start-link os-start-reset"
                onClick={() => {
                  onReset()
                  onCloseStart()
                }}
              >
                {t('重置桌面')}
              </button>
            </div>
          </div>
        </>
      )}

      <footer className="os-taskbar">
        <button
          type="button"
          className="os-start-btn"
          onClick={onToggleStart}
          aria-expanded={startOpen}
          aria-haspopup="menu"
        >
          <span className="os-start-logo" aria-hidden="true">
            {TEXT.os_OsDesktop.OsDesktop_3}
          </span>
          <span className="os-start-label">{t('开始')}</span>
        </button>

        <div className="os-task-list">
          {odwMinimized && (
            <button
              type="button"
              className="os-task-btn os-task-odw"
              onClick={onRestoreOdw}
              title={TEXT.os_OsDesktop.OsDesktop_title}
              aria-label={TEXT.os_OsDesktop.OsDesktop_aria_label}
            >
              <img className="os-task-icon" src={asset('/favicon-36.png')} alt="" width={16} height={16} />
              <span className="os-task-label">{TEXT.os_OsDesktop.OsDesktop_4}</span>
            </button>
          )}
          {apps.filter((app) => openIds.has(app.id)).map((app) => {
            const win = windows.find((w) => w.id === app.id)
            const isActive = activeId === app.id && !win?.minimized
            return (
              <button
                key={app.id}
                type="button"
                className={`os-task-btn${isActive ? ' active' : ''}${win?.minimized ? ' minimized' : ''}`}
                onClick={() => onOpenApp(app.id)}
                title={t(app.titleKey)}
              >
                <AppIcon id={app.id} size={16} />
                <span className="os-task-label">{t(app.titleKey)}</span>
              </button>
            )
          })}
        </div>

        <div className="os-tray" aria-label={t('系统托盘')}>
          <span className="os-tray-clock" title={formatGameText(TEXT.os_OsDesktop.OsDesktop_title_2, [dateText, timeText])}>
            <span className="os-tray-time">{timeText}</span>
            <span className="os-tray-date">{dateText}</span>
          </span>
        </div>
      </footer>
    </>
  )
}
