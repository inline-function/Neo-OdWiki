import { TEXT } from '../texts/text'
import { useEffect, useState, type CSSProperties } from 'react'
import { t } from './i18n'
import {
  NEW_YEAR_MOMENT,
  countdownParts,
  formatCountdown,
  getNewYearPhase,
  useNewYearTheme,
} from './newYear'

type CSSVars = CSSProperties & Record<`--${string}`, string | number>

interface Burst {
  x: string
  y: string
  color: string
  delay: number
  duration: number
  spread: number
  size: number
}

const HERO_BURSTS: Burst[] = [
  { x: '62%', y: '28%', color: '#c62828', delay: 0, duration: 2.8, spread: 44, size: 5 },
  { x: '86%', y: '64%', color: '#c9971c', delay: 0.9, duration: 2.6, spread: 34, size: 4 },
  { x: '47%', y: '70%', color: '#a8241c', delay: 1.7, duration: 3.0, spread: 26, size: 4 },
]

const BAR_BURSTS: Burst[] = [
  { x: '82%', y: '55%', color: '#ffe28a', delay: 0, duration: 3.0, spread: 17, size: 3 },
  { x: '94%', y: '40%', color: '#ffd166', delay: 1.3, duration: 3.4, spread: 13, size: 3 },
]

function particlesFor(burst: Burst) {
  const outer = 16
  const inner = 8
  const list: { dx: number; dy: number; size: number; delay: number }[] = []
  for (let i = 0; i < outer; i++) {
    const angle = (i / outer) * Math.PI * 2
    list.push({
      dx: Math.cos(angle) * burst.spread,
      dy: Math.sin(angle) * burst.spread,
      size: burst.size,
      delay: burst.delay + (i % 3) * 0.03,
    })
  }
  for (let i = 0; i < inner; i++) {
    const angle = ((i + 0.5) / inner) * Math.PI * 2
    list.push({
      dx: Math.cos(angle) * burst.spread * 0.52,
      dy: Math.sin(angle) * burst.spread * 0.52,
      size: Math.max(2, burst.size - 1),
      delay: burst.delay + 0.08 + (i % 2) * 0.03,
    })
  }
  return list
}

function Fireworks({ variant }: { variant: 'hero' | 'bar' }) {
  const bursts = variant === 'hero' ? HERO_BURSTS : BAR_BURSTS
  return (
    <div className={`ny-fireworks ny-fireworks-${variant}`} aria-hidden="true">
      {bursts.map((burst, bi) => (
        <span
          key={bi}
          className="ny-burst"
          style={{ '--x': burst.x, '--y': burst.y, color: burst.color } as CSSVars}
        >
          {particlesFor(burst).map((p, pi) => (
            <i
              key={pi}
              className="ny-particle"
              style={
                {
                  '--dx': `${p.dx.toFixed(1)}px`,
                  '--dy': `${p.dy.toFixed(1)}px`,
                  '--size': `${p.size}px`,
                  '--dur': `${burst.duration}s`,
                  '--delay': `${p.delay.toFixed(2)}s`,
                } as CSSVars
              }
            />
          ))}
        </span>
      ))}
    </div>
  )
}

export function NewYearHeroFireworks() {
  const active = useNewYearTheme()
  if (!active) return null
  return <Fireworks variant="hero" />
}

function seeded(n: number) {
  const x = Math.sin(n * 12.9898 + 78.233) * 43758.5453
  return x - Math.floor(x)
}

const SNOWFLAKES = Array.from({ length: 26 }, (_, i) => {
  const r1 = seeded(i + 1)
  const r2 = seeded(i + 101)
  const r3 = seeded(i + 211)
  const r4 = seeded(i + 307)
  return {
    left: `${(r1 * 100).toFixed(2)}%`,
    size: r2 < 0.25 ? 3 : r2 < 0.7 ? 4 : 6,
    duration: `${(9 + r3 * 10).toFixed(1)}s`,
    delay: `${(-r4 * 18).toFixed(1)}s`,
    drift: `${Math.round((r2 - 0.5) * 120)}px`,
    opacity: (0.35 + r3 * 0.5).toFixed(2),
    color: i % 7 === 0 ? '#f2c94c' : i % 5 === 0 ? '#f3c1b8' : '#fff6e0',
  }
})

export function NewYearSnow() {
  return (
    <div className="ny-snow" aria-hidden="true">
      {SNOWFLAKES.map((flake, i) => (
        <span
          key={i}
          className="ny-flake"
          style={
            {
              '--x': flake.left,
              '--size': `${flake.size}px`,
              '--dur': flake.duration,
              '--delay': flake.delay,
              '--drift': flake.drift,
              '--opacity': flake.opacity,
              '--color': flake.color,
            } as CSSVars
          }
        />
      ))}
    </div>
  )
}

export function NewYearBar() {
  const [now, setNow] = useState(() => Date.now())
  const phase = getNewYearPhase(now)

  useEffect(() => {
    if (phase !== 'countdown') return
    const timer = window.setInterval(() => setNow(Date.now()), 1000)
    return () => window.clearInterval(timer)
  }, [phase])

  const remaining = Math.max(0, NEW_YEAR_MOMENT - now)
  const parts = countdownParts(remaining)

  return (
    <div className="ny-bar" data-phase={phase}>
      <div className="ny-bar-fx" aria-hidden="true">
        <Fireworks variant="bar" />
      </div>
      <div className="ny-bar-inner">
        <span className="ny-bar-left">
          <span className="ny-bar-spark" aria-hidden="true">
            {TEXT.NewYearTheme.NewYearBar}
          </span>
          {phase === 'countdown' ? (
            <>
              <span className="ny-bar-title">{t('2027 新年倒计时')}</span>
              <span className="ny-bar-digits" aria-hidden="true">
                {parts.days > 0 && (
                  <>
                    <span className="ny-num">{parts.days}</span>
                    <span className="ny-unit">{t('天')}</span>
                  </>
                )}
                <span className="ny-num">{parts.hours}</span>
                <span className="ny-sep">{TEXT.NewYearTheme.NewYearBar_2}</span>
                <span className="ny-num">{parts.minutes}</span>
                <span className="ny-sep">{TEXT.NewYearTheme.NewYearBar_2}</span>
                <span className="ny-num">{parts.seconds}</span>
              </span>
              <span className="ny-sr">
                {t('距离 2027 年还有 {time}', { time: formatCountdown(remaining) })}
              </span>
            </>
          ) : (
            <>
              <span className="ny-bar-title">{t('2027 新年快乐')}</span>
              <span className="ny-bar-greet">{t('愿新的一年平安顺遂')}</span>
            </>
          )}
        </span>
        <span className="ny-bar-right" aria-hidden="true">
          {TEXT.NewYearTheme.NewYearBar_3}
        </span>
      </div>
    </div>
  )
}
