import { TEXT } from '../texts/text'
// 界面国际化接口（轻量版）：
// - 中文原文仅作稳定 key（t('中文')），实际中英文都从 game-text.json 读取
// - 改文案不改 key；兼容数据层传入的新版中文文案，支持 {name} 插值
// - 当前语言由 setLocale 同步，App 在每次渲染前按 store.locale 调用

export type Locale = 'zh' | 'en'

export const LOCALES: { value: Locale; label: string }[] = [
  { value: 'zh', label: TEXT.i18n.LOCALES_label },
  { value: 'en', label: TEXT.i18n.LOCALES_label_2 },
]

let currentLocale: Locale = 'zh'

export function setLocale(locale: Locale) {
  currentLocale = locale
  if (typeof document !== 'undefined') {
    document.documentElement.lang = locale === 'en' ? 'en' : 'zh-CN'
  }
}

export function getLocale(): Locale {
  return currentLocale
}


function format(template: string, vars?: Record<string, string | number>): string {
  if (!vars) return template
  return template.replace(/\{(\w+)\}/g, (_, k: string) => String(vars[k] ?? ''))
}

interface UiText {
  zh: string
  en?: string
}

const UI_BY_KEY: Readonly<Record<string, UiText>> = TEXT.ui
const UI_BY_ZH: Readonly<Record<string, UiText>> = Object.fromEntries(
  Object.values(UI_BY_KEY).map((copy) => [copy.zh, copy]),
)

export function t(key: string, vars?: Record<string, string | number>): string {
  const copy = Object.hasOwn(UI_BY_KEY, key)
    ? UI_BY_KEY[key]
    : Object.hasOwn(UI_BY_ZH, key) ? UI_BY_ZH[key] : undefined
  return format(currentLocale === 'en' ? copy?.en ?? copy?.zh ?? key : copy?.zh ?? key, vars)
}

// 保留原接口；文案的唯一维护位置为 src/texts/game-text.json。
export const EN_UI: Record<string, string> = Object.fromEntries(
  Object.entries(UI_BY_KEY).map(([key, copy]) => [key, copy.en ?? copy.zh]),
)
