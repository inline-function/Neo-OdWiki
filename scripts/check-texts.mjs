import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import assert from 'node:assert/strict'
import ts from 'typescript'
import { collectSpringwind } from './lib/embedded-text.mjs'

const root = fileURLToPath(new URL('../', import.meta.url))
const file = path.join(root, 'src/texts/game-text.json')
const source = fs.readFileSync(file, 'utf8')
const catalog = JSON.parse(source)
const errors = []
const placeholders = (value) => [...new Set(value.match(/\{\w+\}/g) ?? [])].sort()
const checkPlaceholders = (first, second, key) => {
  try { assert.deepEqual(placeholders(first), placeholders(second)) }
  catch { errors.push(`${key}: 占位符不一致（${placeholders(first)} / ${placeholders(second)}）`) }
}

// JSON.parse normally ignores duplicate keys. Catch accidental copy/paste overwrites too.
const json = ts.parseJsonText(file, source)
function checkKeys(node, prefix = '') {
  if (ts.isObjectLiteralExpression(node)) {
    const seen = new Set()
    for (const property of node.properties) {
      if (!ts.isPropertyAssignment(property)) continue
      const key = property.name.text
      if (seen.has(key)) errors.push(`${prefix}.${key}: 重复的 JSON key`)
      seen.add(key)
      checkKeys(property.initializer, `${prefix}.${key}`)
    }
  } else if (ts.isArrayLiteralExpression(node)) node.elements.forEach((element, index) => checkKeys(element, `${prefix}[${index}]`))
  else if (!ts.isStringLiteral(node)) errors.push(`${prefix}: 文本值必须是字符串`)
}
checkKeys(json.statements[0].expression)

for (const [key, value] of Object.entries(catalog.ui)) {
  if (typeof value.zh !== 'string' || value.en !== undefined && typeof value.en !== 'string') errors.push(`ui.${key}: 需要 zh / 可选 en 字符串`)
  else {
    checkPlaceholders(key, value.zh, `ui.${key}.zh`)
    if (value.en !== undefined) checkPlaceholders(value.zh, value.en, `ui.${key}.en`)
  }
}
for (const [key, value] of Object.entries(catalog.springwind.templates)) checkPlaceholders(key, value, `springwind.templates.${key}`)

function reference(node) {
  if (ts.isIdentifier(node) && node.text === 'TEXT') return []
  if (ts.isPropertyAccessExpression(node)) {
    const parts = reference(node.expression)
    return parts ? [...parts, node.name.text] : null
  }
  if (ts.isElementAccessExpression(node) && ts.isStringLiteralLike(node.argumentExpression)) {
    const parts = reference(node.expression)
    return parts ? [...parts, node.argumentExpression.text] : null
  }
  return null
}
function lookup(parts) {
  let value = catalog
  for (const key of parts) {
    if (!value || typeof value !== 'object' || !Object.hasOwn(value, key)) return undefined
    value = value[key]
  }
  return value
}
let references = 0
for (const name of fs.readdirSync(path.join(root, 'src'), { recursive: true }).filter((name) => /\.tsx?$/.test(name))) {
  const fullPath = path.join(root, 'src', name)
  const ast = ts.createSourceFile(fullPath, fs.readFileSync(fullPath, 'utf8'), ts.ScriptTarget.Latest, true, name.endsWith('.tsx') ? ts.ScriptKind.TSX : ts.ScriptKind.TS)
  function visit(node) {
    const parts = reference(node)
    if (parts?.length && !(ts.isPropertyAccessExpression(node.parent) && node.parent.expression === node || ts.isElementAccessExpression(node.parent) && node.parent.expression === node)) {
      references++
      if (lookup(parts) === undefined) errors.push(`${name}: 找不到 TEXT.${parts.join('.')}`)
    }
    if (ts.isCallExpression(node)) {
      if (ts.isIdentifier(node.expression) && node.expression.text === 't' && node.arguments[0] && ts.isStringLiteralLike(node.arguments[0])) {
        const key = node.arguments[0].text
        if (!Object.hasOwn(catalog.ui, key)) errors.push(`${name}: ui 缺少稳定 key ${key}`)
      }
      if (ts.isIdentifier(node.expression) && node.expression.text === 'formatGameText') {
        const ref = reference(node.arguments[0])
        const template = ref && lookup(ref)
        const values = node.arguments[1]
        if (typeof template === 'string' && values && ts.isArrayLiteralExpression(values)) {
          const expected = Array.from({ length: values.elements.length }, (_, i) => `{${i}}`).sort()
          const actual = [...new Set(template.match(/\{\d+\}/g) ?? [])].sort()
          try { assert.deepEqual(actual, expected) }
          catch { errors.push(`${name}: ${ref.join('.')} 需要占位符 ${expected}，实际 ${actual}`) }
        }
      }
    }
    ts.forEachChild(node, visit)
  }
  visit(ast)
}

const embedded = collectSpringwind(path.join(root, 'public/springwind'))
for (const [group, values] of Object.entries(embedded)) {
  for (const key of Object.keys(values)) if (!Object.hasOwn(catalog.springwind[group], key)) errors.push(`springwind.${group}: 新增文案未同步，请运行 npm run texts:sync（${key.slice(0, 50)}）`)
}
if (errors.length) {
  console.error(errors.join('\n'))
  process.exitCode = 1
} else console.log(`文案检查通过：${Object.keys(catalog.ui).length} 条界面文案，${references} 处资源引用，JSON key / 占位符 / 内嵌文案完整。`)
