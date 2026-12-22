import { useEffect, useRef, useState } from 'react'
import { GameEngine } from '../game/engine'
import { t } from './i18n'

export function SceneRoute() {
  const wrapRef = useRef<HTMLDivElement>(null)
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const [locked, setLocked] = useState(false)

  useEffect(() => {
    const wrap = wrapRef.current
    const canvas = canvasRef.current
    if (!wrap || !canvas) return
    const engine = new GameEngine(wrap, canvas, { onLockChange: setLocked })
    return () => engine.dispose()
  }, [])

  return (
    <div className="scene-route">
      <div className="scene-viewport" ref={wrapRef}>
        <canvas ref={canvasRef} aria-label={t('像素风 3D 柳岸场景')} />
      </div>
      <div className="scene-hud">
        <div className="scene-top">
          <a className="scene-back" href="#/fragment/f08">
            {t('← 返回档案')}
          </a>
          <div className="scene-chip">
            <span className="scene-chip-kicker">{t('3D 碎片 · F-08')}</span>
            <span className="scene-chip-title">{t('柳岸')}</span>
          </div>
        </div>
        {!locked && (
          <div className="scene-enter">
            <div className="se-main">{t('点击画面进入')}</div>
            <div className="se-sub">
              {t('WASD 移动 · 鼠标环视（点击锁定或按住拖拽）· Shift 快走 · Esc 释放')}
            </div>
          </div>
        )}
        <div className="scene-note">{t('公众线 · 场景 00 · 西湖夏日的记忆')}</div>
      </div>
    </div>
  )
}
