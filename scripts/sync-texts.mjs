import fs from 'node:fs'
import { fileURLToPath } from 'node:url'
import { collectSpringwind } from './lib/embedded-text.mjs'

const file = fileURLToPath(new URL('../src/texts/game-text.json', import.meta.url))
const catalog = JSON.parse(fs.readFileSync(file, 'utf8'))
catalog.document ??= { title: 'OverdoseWiki', preface: 'PREFACE', newYear: 'HAPPY NEW YEAR 2027' }
catalog.springwind = collectSpringwind(fileURLToPath(new URL('../public/springwind/', import.meta.url)), catalog.springwind)
fs.writeFileSync(file, `${JSON.stringify(catalog, null, 2)}\n`)
console.log(`稍尽春风文案已同步（保留现有修改）：${Object.values(catalog.springwind).reduce((sum, group) => sum + Object.keys(group).length, 0)} 条`)
