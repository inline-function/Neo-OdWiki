import { TEXT } from '../../texts/text'
import { useRef, type PointerEvent as ReactPointerEvent, type ReactNode } from 'react'
import { t } from '../i18n'
import { AppIcon } from './icons'
import type { OsAppId } from './osData'

export interface OsWindowState {
  id: OsAppId
  x: number
  y: number
  w: number
  h: number
  z: number
  minimized: boolean
  maximized: boolean
  path?: string
  pathTick?: number
}

interface Props {
  win: OsWindowState
  active: boolean
  title: string
  onFocus: (id: OsAppId) => void
  onClose: (id: OsAppId) => void
  onMinimize: (id: OsAppId) => void
  onToggleMaximize: (id: OsAppId) => void
  onMove: (id: OsAppId, x: number, y: number) => void
  children: ReactNode
}

export function WindowFrame({
  win,
  active,
  title,
  onFocus,
  onClose,
  onMinimize,
  onToggleMaximize,
  onMove,
  children,
}: Props) {
  const drag = useRef<{ px: number; py: number; x: number; y: number } | null>(null)

  const onHeadPointerDown = (e: ReactPointerEvent<HTMLDivElement>) => {
    if (e.pointerType === 'mouse' && e.button !== 0) return
    if (win.maximized) return
    if (typeof window !== 'undefined' && window.innerWidth <= 760) return
    const target = e.target as HTMLElement | null
    if (target?.closest('button')) return
    drag.current = { px: e.clientX, py: e.clientY, x: win.x, y: win.y }
    e.currentTarget.setPointerCapture(e.pointerId)
    onFocus(win.id)
  }

  const onHeadPointerMove = (e: ReactPointerEvent<HTMLDivElement>) => {
    const d = drag.current
    if (!d) return
    onMove(win.id, d.x + (e.clientX - d.px), d.y + (e.clientY - d.py))
  }

  const endDrag = (e: ReactPointerEvent<HTMLDivElement>) => {
    if (!drag.current) return
    drag.current = null
    try {
      e.currentTarget.releasePointerCapture(e.pointerId)
    } catch {
      // 指针捕获可能已被浏览器释放
    }
  }

  const style = win.maximized
    ? { zIndex: win.z }
    : { left: win.x, top: win.y, width: win.w, height: win.h, zIndex: win.z }

  return (
    <section
      className={`os-window${active ? ' active' : ''}${win.maximized ? ' maximized' : ''}`}
      style={style}
      role="dialog"
      aria-label={title}
      onPointerDown={() => onFocus(win.id)}
    >
      <header
        className="os-win-head"
        onPointerDown={onHeadPointerDown}
        onPointerMove={onHeadPointerMove}
        onPointerUp={endDrag}
        onPointerCancel={endDrag}
        onDoubleClick={() => onToggleMaximize(win.id)}
      >
        <span className="os-win-title">
          <AppIcon id={win.id} size={16} />
          <span>{title}</span>
        </span>
        <span className="os-win-btns">
          <button
            type="button"
            aria-label={t('最小化窗口')}
            title={t('最小化')}
            onClick={(e) => {
              e.stopPropagation()
              onMinimize(win.id)
            }}
          >
            {TEXT.os_WindowFrame.WindowFrame}
          </button>
          <button
            type="button"
            aria-label={win.maximized ? t('还原窗口') : t('最大化窗口')}
            title={win.maximized ? t('还原') : t('最大化')}
            onClick={(e) => {
              e.stopPropagation()
              onToggleMaximize(win.id)
            }}
          >
            {win.maximized ? TEXT.os_WindowFrame.WindowFrame_2 : TEXT.os_WindowFrame.WindowFrame_3}
          </button>
          <button
            type="button"
            className="os-win-close"
            aria-label={t('关闭窗口')}
            title={t('关闭')}
            onClick={(e) => {
              e.stopPropagation()
              onClose(win.id)
            }}
          >
            {TEXT.os_WindowFrame.WindowFrame_4}
          </button>
        </span>
      </header>
      <div className="os-win-body">{children}</div>
    </section>
  )
}
