import { useEffect, useState } from 'react'

// 2027 新年主题窗口（统一按北京时间 UTC+8 计算）：
// 2026-12-31 00:00 开始，到 1 月 3 日 24:00（即 1 月 4 日 00:00）结束。
// 下一年要复用时，只改这里的三个时间点即可。
export const NEW_YEAR_THEME_START = Date.parse('2026-12-31T00:00:00+08:00')
export const NEW_YEAR_MOMENT = Date.parse('2027-01-01T00:00:00+08:00')
export const NEW_YEAR_THEME_END = Date.parse('2027-01-04T00:00:00+08:00')

export type NewYearPhase = 'countdown' | 'greeting'

export function isNewYearThemeActive(now: number = Date.now()): boolean {
  return now >= NEW_YEAR_THEME_START && now < NEW_YEAR_THEME_END
}

export function getNewYearPhase(now: number = Date.now()): NewYearPhase {
  return now < NEW_YEAR_MOMENT ? 'countdown' : 'greeting'
}

export interface CountdownParts {
  days: number
  hours: string
  minutes: string
  seconds: string
}

export function countdownParts(remainingMs: number): CountdownParts {
  const total = Math.max(0, Math.floor(remainingMs / 1000))
  const pad = (n: number) => String(n).padStart(2, '0')
  return {
    days: Math.floor(total / 86400),
    hours: pad(Math.floor((total % 86400) / 3600)),
    minutes: pad(Math.floor((total % 3600) / 60)),
    seconds: pad(total % 60),
  }
}

export function formatCountdown(remainingMs: number): string {
  const p = countdownParts(remainingMs)
  const clock = `${p.hours}:${p.minutes}:${p.seconds}`
  return p.days > 0 ? `${p.days}d ${clock}` : clock
}

const MAX_TIMEOUT = 2147483000

// 只在主题开始 / 结束的时间点触发重渲染，不每秒刷新整个 App。
export function useNewYearTheme(): boolean {
  const [active, setActive] = useState(() => isNewYearThemeActive())

  useEffect(() => {
    let timer = 0
    const tick = () => {
      const now = Date.now()
      setActive(isNewYearThemeActive(now))
      const next =
        now < NEW_YEAR_THEME_START
          ? NEW_YEAR_THEME_START
          : now < NEW_YEAR_THEME_END
            ? NEW_YEAR_THEME_END
            : null
      if (next !== null) {
        timer = window.setTimeout(tick, Math.min(Math.max(next - now + 50, 250), MAX_TIMEOUT))
      }
    }
    tick()
    return () => window.clearTimeout(timer)
  }, [])

  return active
}
