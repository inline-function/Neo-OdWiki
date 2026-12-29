import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import { t } from '../i18n'
import { navigate } from '../router'
import { Mail } from './apps/Mail'
import { OsBrowser } from './apps/OsBrowser'
import { RecycleBin } from './apps/RecycleBin'
import { ThisPc } from './apps/ThisPc'
import { OsDesktop } from './OsDesktop'
import { OsWallpaper } from './OsWallpaper'
import { Catalyst } from './apps/Catalyst'
import { InvestigationNote } from './InvestigationNote'
import { OS_APPS, type OsAppId } from './osData'
import { clearOdwWindow, getOdwReturnPath, isOdwMinimized } from './odwWindow'
import { resetOs, toggleOsMusic, useOsState } from './osStore'
import { WindowFrame, type OsWindowState } from './WindowFrame'
import './os.css'

const WINDOW_DEFAULTS: Record<OsAppId, { w: number; h: number }> = {
  thispc: { w: 840, h: 560 },
  recycle: { w: 640, h: 460 },
  browser: { w: 800, h: 560 },
  mail: { w: 780, h: 540 },
  catalyst: { w: 760, h: 540 },
}

function appTitle(id: OsAppId): string {
  if (id === 'catalyst') return 'Catalyst'
  const meta = OS_APPS.find((app) => app.id === id)
  return t(meta?.titleKey ?? id)
}

export function OsRoute() {
  const [windows, setWindows] = useState<OsWindowState[]>([])
  const [startOpen, setStartOpen] = useState(false)
  const [toast, setToast] = useState<{ key: number; text: string } | null>(null)
  const zCounter = useRef(10)
  const navCounter = useRef(0)
  const os = useOsState()

  const notify = useCallback((text: string) => {
    setToast((prev) => ({ key: (prev?.key ?? 0) + 1, text }))
  }, [])

  useEffect(() => {
    if (!toast) return
    const timer = window.setTimeout(() => setToast(null), 2600)
    return () => window.clearTimeout(timer)
  }, [toast])

  const focusApp = useCallback((id: OsAppId) => {
    setWindows((current) => {
      if (!current.some((win) => win.id === id)) return current
      const z = ++zCounter.current
      return current.map((win) => (win.id === id ? { ...win, minimized: false, z } : win))
    })
  }, [])

  const openApp = useCallback((id: OsAppId, path?: string[]) => {
    setStartOpen(false)
    setWindows((current) => {
      const existing = current.find((win) => win.id === id)
      const z = ++zCounter.current
      const pathPatch = path
        ? { path: path.join('/'), pathTick: ++navCounter.current }
        : {}
      if (existing) {
        return current.map((win) =>
          win.id === id ? { ...win, minimized: false, z, ...pathPatch } : win,
        )
      }
      const def = WINDOW_DEFAULTS[id]
      const vw = typeof window !== 'undefined' ? window.innerWidth : 1280
      const vh = typeof window !== 'undefined' ? window.innerHeight : 800
      const w = Math.min(def.w, vw - 16)
      const h = Math.min(def.h, vh - 46 - 16)
      const offset = (current.length % 5) * 24
      const maxX = Math.max(8, vw - w - 8)
      const maxY = Math.max(8, vh - 46 - h - 8)
      const x = Math.max(8, Math.min(Math.round((vw - w) / 2) + offset - 24, maxX))
      const y = Math.max(8, Math.min(Math.round((vh - 46 - h) / 2) + offset - 24, maxY))
      return [
        ...current,
        { id, x, y, w, h, z, minimized: false, maximized: false, ...pathPatch },
      ]
    })
  }, [])

  const closeApp = useCallback((id: OsAppId) => {
    setWindows((current) => current.filter((win) => win.id !== id))
  }, [])

  const minimizeApp = useCallback((id: OsAppId) => {
    setWindows((current) =>
      current.map((win) => (win.id === id ? { ...win, minimized: true } : win)),
    )
  }, [])

  const toggleMaximize = useCallback((id: OsAppId) => {
    setWindows((current) => {
      const z = ++zCounter.current
      return current.map((win) =>
        win.id === id ? { ...win, maximized: !win.maximized, minimized: false, z } : win,
      )
    })
  }, [])

  const moveApp = useCallback((id: OsAppId, x: number, y: number) => {
    setWindows((current) =>
      current.map((win) => {
        if (win.id !== id) return win
        const vw = typeof window !== 'undefined' ? window.innerWidth : 1280
        const vh = typeof window !== 'undefined' ? window.innerHeight : 800
        const nx = Math.max(-win.w + 160, Math.min(x, vw - 160))
        const ny = Math.max(0, Math.min(y, vh - 80))
        return { ...win, x: nx, y: ny }
      }),
    )
  }, [])

  const handleReset = useCallback(() => {
    resetOs()
    setWindows([])
    notify(t('桌面已重置'))
  }, [notify])

  const restoreOdw = useCallback(() => {
    const path = getOdwReturnPath()
    clearOdwWindow()
    navigate(path)
  }, [])

  useEffect(() => {
    const onResize = () => {
      if (window.innerWidth <= 760) return
      setWindows((current) => {
        let changed = false
        const next = current.map((win) => {
          const w = Math.min(win.w, window.innerWidth - 16)
          const h = Math.min(win.h, window.innerHeight - 46 - 16)
          const x = Math.max(8, Math.min(win.x, window.innerWidth - w - 8))
          const y = Math.max(8, Math.min(win.y, window.innerHeight - 46 - h - 8))
          if (w === win.w && h === win.h && x === win.x && y === win.y) return win
          changed = true
          return { ...win, x, y, w, h }
        })
        return changed ? next : current
      })
    }
    window.addEventListener('resize', onResize)
    return () => window.removeEventListener('resize', onResize)
  }, [])

  const visibleWindows = useMemo(() => windows.filter((win) => !win.minimized), [windows])
  const activeWindow = useMemo(
    () =>
      visibleWindows.reduce<OsWindowState | null>(
        (top, win) => (!top || win.z > top.z ? win : top),
        null,
      ),
    [visibleWindows],
  )
  const activeId = activeWindow?.id ?? null

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== 'Escape') return
      const target = e.target as HTMLElement | null
      if (
        target &&
        (target.tagName === 'INPUT' || target.tagName === 'TEXTAREA' || target.isContentEditable)
      ) {
        return
      }
      if (startOpen) {
        setStartOpen(false)
        return
      }
      if (activeId) closeApp(activeId)
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [startOpen, activeId, closeApp])

  const renderApp = (win: OsWindowState) => {
    switch (win.id) {
      case 'thispc':
        return (
          <ThisPc
            initialPath={win.path}
            pathTick={win.pathTick}
            onOpenApp={(id) => openApp(id)}
          />
        )
      case 'recycle':
        return <RecycleBin />
      case 'browser':
        return <OsBrowser />
      case 'mail':
        return <Mail />
      case 'catalyst':
        return <Catalyst />
    }
  }

  return (
    <div className="os-root">
      <div className="os-desktop-area">
        <OsWallpaper />
        <OsDesktop
          windows={windows}
          activeId={activeId}
          startOpen={startOpen}
          odwMinimized={isOdwMinimized()}
          onToggleStart={() => setStartOpen((open) => !open)}
          onCloseStart={() => setStartOpen(false)}
          music={os.music}
          onToggleMusic={toggleOsMusic}
          onOpenApp={openApp}
          onRestoreOdw={restoreOdw}
          onReset={handleReset}
        />
        <div className="os-windows">
          {visibleWindows.map((win) => (
            <WindowFrame
              key={win.id}
              win={win}
              active={activeId === win.id}
              title={appTitle(win.id)}
              onFocus={focusApp}
              onClose={closeApp}
              onMinimize={minimizeApp}
              onToggleMaximize={toggleMaximize}
              onMove={moveApp}
            >
              {renderApp(win)}
            </WindowFrame>
          ))}
        </div>
        {toast && (
          <div key={toast.key} className="os-toast" role="status" aria-live="polite">
            {toast.text}
          </div>
        )}
        <InvestigationNote onOpenApp={openApp} />
      </div>
    </div>
  )
}
