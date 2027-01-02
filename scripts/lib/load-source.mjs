import fs from 'node:fs'
import path from 'node:path'
import { createRequire } from 'node:module'
import ts from 'typescript'

const require = createRequire(import.meta.url)

/** Test-only TS/TSX loader. Never writes transpiled output into the project. */
export function createSourceLoader(root, { catalog, sourceRoot = root } = {}) {
  const modules = new Map()
  function load(file) {
    file = path.resolve(root, file)
    if (!fs.existsSync(file)) file = ['.ts', '.tsx', '.json'].map((extension) => file + extension).find(fs.existsSync) ?? file
    if (modules.has(file)) return modules.get(file).exports
    if (file.endsWith('game-text.json') && catalog) return catalog
    if (file.endsWith('.json')) return JSON.parse(fs.readFileSync(file, 'utf8'))
    if (!/\.tsx?$/.test(file)) return file
    const module = { exports: {} }
    modules.set(file, module)
    const baselineFile = path.join(sourceRoot, path.relative(root, file))
    const input = fs.readFileSync(fs.existsSync(baselineFile) ? baselineFile : file, 'utf8').replaceAll('import.meta.env.BASE_URL', "'/'")
    const code = ts.transpileModule(input, {
      fileName: file,
      compilerOptions: { module: ts.ModuleKind.CommonJS, jsx: ts.JsxEmit.ReactJSX, target: ts.ScriptTarget.ES2022, esModuleInterop: true, resolveJsonModule: true },
    }).outputText
    const localRequire = (specifier) => specifier.startsWith('.') ? load(path.resolve(path.dirname(file), specifier)) : require(specifier)
    new Function('require', 'module', 'exports', code)(localRequire, module, module.exports)
    return module.exports
  }
  return load
}
