export const ACCESS_LEVELS = ['Alpha', 'Beta', 'Gamma', 'Delta', 'Epsilon'] as const

export type AccessLevel = (typeof ACCESS_LEVELS)[number]

export const DEFAULT_ACCESS_LEVEL: AccessLevel = 'Alpha'

export const ACCESS_LABELS: Record<AccessLevel, string> = {
  Alpha: '访客可见',
  Beta: '居民可见',
  Gamma: '站务可见',
  Delta: '核心人员可见',
  Epsilon: '紧急委员会可见',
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

// 页面等级划定（2026-12-29）：
// - 学科引论与 E-15 od / E-16 指路人：Alpha
// - 文章、主观效应、药品：Beta
// - 单条显式 access 优先于分类默认（如 Gamma 文章）
// - 术语 E-01 / E-06 / E-07 / E-08、全部碎片与人物：废弃不划级
export function entryAccessLevel(entry: { id: string; category: string; access?: AccessLevel }): AccessLevel | undefined {
  if (entry.access) return entry.access
  if (entry.category === '学科引论' || entry.id === 'e-od' || entry.id === 'e-zhiluren') return 'Alpha'
  if (entry.category === '文章' || entry.category === '主观效应' || entry.category === '药品') return 'Beta'
  return undefined
}

export const DEPARTMENT_ACCESS: AccessLevel = 'Beta'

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
