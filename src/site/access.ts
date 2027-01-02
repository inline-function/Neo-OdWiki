import { TEXT } from '../texts/text'
export const ACCESS_LEVELS = ['Alpha', 'Beta', 'Gamma', 'Delta', 'Epsilon'] as const

export type AccessLevel = (typeof ACCESS_LEVELS)[number]

export const DEFAULT_ACCESS_LEVEL: AccessLevel = 'Alpha'

export const ACCESS_LABELS: Record<AccessLevel, string> = {
  Alpha: TEXT.ui["访客可见"].zh,
  Beta: TEXT.ui["居民可见"].zh,
  Gamma: TEXT.ui["站务可见"].zh,
  Delta: TEXT.ui["核心人员可见"].zh,
  Epsilon: TEXT.ui["紧急委员会可见"].zh,
}

export function nextAccessLevel(level: AccessLevel): AccessLevel {
  const index = ACCESS_LEVELS.indexOf(level)
  return ACCESS_LEVELS[(index + 1) % ACCESS_LEVELS.length]
}

export function canAccess(required: AccessLevel | undefined, current: AccessLevel): boolean {
  if (!required) return true
  return ACCESS_LEVELS.indexOf(current) >= ACCESS_LEVELS.indexOf(required)
}

// Gamma 及以上页面：低等级人员不仅不能阅读，也不能在列表/关联链接中看到。
export function shouldHideFromListing(required: AccessLevel | undefined, current: AccessLevel): boolean {
  if (!required) return false
  return ACCESS_LEVELS.indexOf(required) >= ACCESS_LEVELS.indexOf('Gamma') && !canAccess(required, current)
}

// 词条等级：学科引论 Alpha；文章、报告、主观效应、药品 Beta；单条显式 access 优先。
export function entryAccessLevel(entry: { id: string; category: string; access?: AccessLevel }): AccessLevel | undefined {
  if (entry.access) return entry.access
  if (entry.category === '学科引论') return 'Alpha'
  if (entry.category === '文章' || entry.category === '报告' || entry.category === '主观效应' || entry.category === '药品') return 'Beta'
  return undefined
}

export const DEPARTMENT_ACCESS: AccessLevel = 'Beta'

export function departmentAccessLevel(id: string): AccessLevel {
  return id === 'rationality' || id === 'd-04' ? 'Gamma' : DEPARTMENT_ACCESS
}

export const INTRO_ACCESS: AccessLevel = 'Alpha'

export const NOTICE_ACCESS: Record<'emergency' | 'treaty' | 'statement', AccessLevel> = {
  emergency: 'Beta',
  treaty: 'Beta',
  statement: 'Alpha',
}

export const NEWS_ACCESS: Record<'video' | 'vote' | 'scheduling', AccessLevel> = {
  video: 'Beta',
  vote: 'Beta',
  scheduling: 'Beta',
}
