import type { ReactNode } from 'react'
import type { Medium } from './content'
import { mediumLabel } from './i18n'

export function IconSearch({ size = 14 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true">
      <circle cx="6.8" cy="6.8" r="4.2" />
      <path d="M10 10 L14 14" strokeLinecap="square" />
    </svg>
  )
}

export function IconClose({ size = 14 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true">
      <path d="M3 3 L13 13 M13 3 L3 13" strokeLinecap="square" />
    </svg>
  )
}

export function IconLock({ size = 12 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
      <rect x="3" y="7" width="10" height="7" />
      <path d="M5 7 V5 a3 3 0 0 1 6 0 V7" />
      <rect x="7" y="9.6" width="2" height="2.2" fill="currentColor" stroke="none" />
    </svg>
  )
}

export function IconGear({ size = 14 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
      <circle cx="8" cy="8" r="2.2" />
      <path d="M8 1.6 V3.4 M8 12.6 V14.4 M1.6 8 H3.4 M12.6 8 H14.4 M3.5 3.5 L4.7 4.7 M11.3 11.3 L12.5 12.5 M12.5 3.5 L11.3 4.7 M4.7 11.3 L3.5 12.5" strokeLinecap="square" />
    </svg>
  )
}

export function IconRefresh({ size = 13 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true">
      <path d="M13 8 a5 5 0 1 1 -1.6 -3.7" strokeLinecap="square" />
      <path d="M13 2.5 V5.2 H10.3" strokeLinecap="square" />
    </svg>
  )
}

export function MediumBadge({ medium }: { medium: Medium }) {
  return (
    <span className="badge" data-medium={medium}>
      <i aria-hidden="true" />
      {mediumLabel(medium)}
    </span>
  )
}

export function Stamp({
  children,
  tone = 'lime',
}: {
  children: ReactNode
  tone?: 'lime' | 'red' | 'cyan' | 'dim'
}) {
  return (
    <span className="stamp" data-tone={tone}>
      {children}
    </span>
  )
}

export function SectionHead({
  kicker,
  title,
  desc,
  right,
}: {
  kicker: string
  title: string
  desc?: string
  right?: ReactNode
}) {
  return (
    <div className="section-head">
      <div>
        <span className="section-kicker">{kicker}</span>
        <h2 className="section-title">{title}</h2>
        {desc && <p className="section-desc">{desc}</p>}
      </div>
      {right && <div className="section-right">{right}</div>}
    </div>
  )
}

export function PageHead({
  kicker,
  title,
  desc,
  right,
}: {
  kicker: string
  title: string
  desc?: string
  right?: ReactNode
}) {
  return (
    <header className="page-head">
      <div>
        <span className="eyebrow">{kicker}</span>
        <h1 className="page-title">{title}</h1>
        {desc && <p className="page-desc">{desc}</p>}
      </div>
      {right && <div className="page-head-right">{right}</div>}
    </header>
  )
}
