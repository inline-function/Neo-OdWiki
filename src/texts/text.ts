import gameText from './game-text.json'

/** 玩家可见文本的唯一资源入口。文案请在 game-text.json 中维护。 */
export const TEXT = gameText

/** 数字占位符用于原模板字符串；命名占位符仍由 i18n.t 处理。 */
export function formatGameText(template: string, values: readonly unknown[]): string {
  return template.replace(/\{(\d+)\}/g, (placeholder, index: string) => {
    const i = Number(index)
    return i < values.length ? String(values[i]) : placeholder
  })
}
