import fs from 'node:fs'
import path from 'node:path'
import ts from 'typescript'
import { createHash } from 'node:crypto'

const hasWords = (text) => /[\p{L}\p{N}]/u.test(text)
const hasChinese = (text) => /\p{Script=Han}/u.test(text)
const propertyName = (node) => node && (ts.isIdentifier(node) || ts.isStringLiteral(node)) ? node.text : ''
const own = (object, key) => Object.hasOwn(object, key)
const technical = new Set(['id', 'src', 'url', 'path', 'type', 'kind', 'key'])
const display = new Set(['textContent', 'innerHTML', 'title', 'label', 'description', 'objective', 'goal', 'message'])

function scriptEdits(source, copy, collect) {
  const ast = ts.createSourceFile('springwind.js', source, ts.ScriptTarget.Latest, true, ts.ScriptKind.JS)
  const edits = []
  function selected(node, value) {
    const p = node.parent
    if (!hasWords(value) || /^(?:\.?\.?\/|https?:\/\/|data:)/.test(value)) return false
    if (ts.isPropertyAssignment(p) && (p.name === node || technical.has(propertyName(p.name)))) return false
    if (ts.isImportDeclaration(p) || ts.isExportDeclaration(p)) return false
    if (hasChinese(value)) return true
    if (ts.isPropertyAssignment(p) && display.has(propertyName(p.name))) return true
    if (ts.isBinaryExpression(p) && p.right === node && ts.isPropertyAccessExpression(p.left) && display.has(propertyName(p.left.name))) return true
    if (ts.isCallExpression(p) && ts.isPropertyAccessExpression(p.expression) && propertyName(p.expression.name) === 'setAttribute' && p.arguments[1] === node) {
      return ['title', 'aria-label', 'placeholder', 'alt'].includes(p.arguments[0]?.text)
    }
    return false
  }
  function visit(node) {
    if (ts.isTemplateExpression(node)) {
      const key = node.head.text + node.templateSpans.map((span, i) => `{${i}}${span.literal.text}`).join('')
      if (selected(node, key) || own(copy.templates, key)) {
        if (collect) {
          copy.templates[key] ??= key
          for (const span of node.templateSpans) scriptEdits(source.slice(span.expression.getStart(ast), span.expression.end), copy, true)
        }
        if (own(copy.templates, key)) {
          const parts = copy.templates[key].split(/\{(\d+)\}/g)
          // A function evaluates all original expressions exactly once and in their original order.
          const args = node.templateSpans.map((span) => transformScript(source.slice(span.expression.getStart(ast), span.expression.end), copy))
          const body = parts.map((part, i) => i % 2 ? `String(_odw[${Number(part)}])` : JSON.stringify(part)).join('+')
          edits.push({ start: node.getStart(ast), end: node.end, value: `((_odw)=>${body})([${args.join(',')}])` })
          return
        }
      }
    }
    if (ts.isStringLiteralLike(node) && (selected(node, node.text) || own(copy.literals, node.text))) {
      if (collect) copy.literals[node.text] ??= node.text
      if (own(copy.literals, node.text)) edits.push({ start: node.getStart(ast), end: node.end, value: JSON.stringify(copy.literals[node.text]) })
      return
    }
    ts.forEachChild(node, visit)
  }
  visit(ast)
  return edits
}

function applyEdits(source, edits) {
  for (const edit of edits.sort((a, b) => b.start - a.start)) source = source.slice(0, edit.start) + edit.value + source.slice(edit.end)
  return source
}

export function transformScript(source, copy) {
  return applyEdits(source, scriptEdits(source, copy, false))
}

const escapeHtml = (value) => value.replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;').replaceAll('"', '&quot;')
const decodeHtml = (value) => value.replace(/&(?:amp|lt|gt|quot|apos|#\d+|#x[a-f\d]+);/gi, (entity) => {
  const named = { '&amp;': '&', '&lt;': '<', '&gt;': '>', '&quot;': '"', '&apos;': "'" }
  return named[entity] ?? String.fromCodePoint(entity[2].toLowerCase() === 'x' ? parseInt(entity.slice(3), 16) : parseInt(entity.slice(2), 10))
})

export function transformHtml(source, copy, collect = false) {
  let rawTag = ''
  return source.replace(/<!--[\s\S]*?-->|<(?:"[^"]*"|'[^']*'|[^'">])*>|[^<]+/g, (token) => {
    if (token.startsWith('<!--')) return token
    if (token.startsWith('<')) {
      if (/^<\/(script|style)\b/i.test(token)) rawTag = ''
      else if (/^<(script|style)\b/i.test(token)) rawTag = /^<(\w+)/.exec(token)[1].toLowerCase()
      return token.replace(/\b(title|aria-label|placeholder|alt)=("([^"]*)"|'([^']*)')/g, (attribute, name, _quoted, double, single) => {
        const key = decodeHtml(double ?? single)
        if (!hasWords(key)) return attribute
        if (collect) copy.html[key] ??= key
        return own(copy.html, key) ? `${name}="${escapeHtml(copy.html[key])}"` : attribute
      })
    }
    if (rawTag) return token
    const key = decodeHtml(token.trim())
    if (!hasWords(key)) return token
    if (collect) copy.html[key] ??= key
    return own(copy.html, key) ? token.replace(token.trim(), escapeHtml(copy.html[key])) : token
  })
}

export function collectSpringwind(directory, copy = { html: {}, literals: {}, templates: {} }) {
  transformHtml(fs.readFileSync(path.join(directory, 'index.html'), 'utf8'), copy, true)
  for (const file of fs.readdirSync(path.join(directory, 'assets'))) {
    if (file.endsWith('.js')) scriptEdits(fs.readFileSync(path.join(directory, 'assets', file), 'utf8'), copy, true)
  }
  return copy
}

/** public/springwind 是独立构建产物，不直接改写；开发服务和发布产物均应用同一份文案。 */
export function gameTextPlugin() {
  let root
  let outDir
  const cache = new Map()
  const catalogPath = () => path.join(root, 'src/texts/game-text.json')
  const readCatalog = () => JSON.parse(fs.readFileSync(catalogPath(), 'utf8'))
  const transformFile = (file) => {
    const key = `${file}:${fs.statSync(file).mtimeMs}:${fs.statSync(catalogPath()).mtimeMs}`
    if (cache.has(key)) return cache.get(key)
    const source = fs.readFileSync(file, 'utf8')
    const copy = readCatalog().springwind
    const result = file.endsWith('.html') ? transformHtml(source, copy) : transformScript(source, copy)
    cache.clear()
    cache.set(key, result)
    return result
  }
  return {
    name: 'odw-game-text',
    configResolved(config) {
      root = config.root
      outDir = path.resolve(root, config.build.outDir)
    },
    transformIndexHtml(html) {
      return html.replace('%GAME_TITLE%', escapeHtml(readCatalog().document.title))
    },
    configureServer(server) {
      server.watcher.on('change', (file) => {
        if (path.resolve(file) === catalogPath()) {
          cache.clear()
          server.ws.send({ type: 'full-reload' })
        }
      })
      server.middlewares.use((req, res, next) => {
        const url = req.url?.split('?')[0]
        const relative = url === '/springwind/' || url === '/springwind' ? '/springwind/index.html' : url
        if (!relative || !/^\/springwind\/(?:index\.html|assets\/[\w.-]+\.js)$/.test(relative)) return next()
        const file = path.join(root, 'public', relative)
        if (!fs.existsSync(file)) return next()
        try {
          res.setHeader('Content-Type', relative.endsWith('.html') ? 'text/html; charset=utf-8' : 'text/javascript; charset=utf-8')
          res.setHeader('Cache-Control', 'no-cache')
          res.end(transformFile(file))
        } catch (error) { next(error) }
      })
    },
    writeBundle() {
      const directory = path.join(outDir, 'springwind')
      if (!fs.existsSync(directory)) return
      const files = fs.readdirSync(path.join(directory, 'assets')).filter((file) => file.endsWith('.js')).map((file) => `assets/${file}`)
      let html = transformFile(path.join(directory, 'index.html'))
      for (const file of files) {
        const target = path.join(directory, file)
        const output = transformFile(target)
        // Public bundles have pre-existing hashed names. Refresh the hash after text edits
        // so deployed browsers do not reuse a cached copy of an older script.
        const hash = createHash('sha256').update(output).digest('hex').slice(0, 12)
        const next = file.replace(/\.js$/, `-text-${hash}.js`)
        fs.writeFileSync(path.join(directory, next), output)
        html = html.replaceAll(`./${file}`, `./${next}`)
        fs.unlinkSync(target)
      }
      fs.writeFileSync(path.join(directory, 'index.html'), html)
    },
  }
}
