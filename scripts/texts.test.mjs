import test from 'node:test'
import assert from 'node:assert/strict'
import fs from 'node:fs'
import path from 'node:path'
import os from 'node:os'
import { fileURLToPath } from 'node:url'
import { createElement } from 'react'
import { renderToStaticMarkup } from 'react-dom/server'
import { createSourceLoader } from './lib/load-source.mjs'
import { transformHtml, transformScript, collectSpringwind, gameTextPlugin } from './lib/embedded-text.mjs'
import { build, createServer } from 'vite'

const root = fileURLToPath(new URL('../', import.meta.url))
const catalog = JSON.parse(fs.readFileSync(path.join(root, 'src/texts/game-text.json'), 'utf8'))
const load = createSourceLoader(root)
const clone = () => structuredClone(catalog)

test('界面按稳定 key 读取中英文，修改中文不破坏英文与分类 key', () => {
  const copy = clone()
  copy.ui['设置'].zh = '偏好设置'
  copy.ui['文章'].zh = '研究文章'
  const source = createSourceLoader(root, { catalog: copy })
  const { t, setLocale } = source('src/site/i18n.ts')
  setLocale('zh')
  assert.equal(t('设置'), '偏好设置')
  assert.equal(t('文章'), '研究文章')
  setLocale('en')
  assert.equal(t('设置'), copy.ui['设置'].en)
  assert.equal(t('偏好设置'), copy.ui['设置'].en)
  assert.equal(t('研究文章'), copy.ui['文章'].en)
})

test('界面缺译回退中文，未知 key 原样显示，命名占位符继续插值', () => {
  const copy = clone()
  delete copy.ui['设置'].en
  copy.ui['设置'].zh = '偏好设置'
  const { t, setLocale } = createSourceLoader(root, { catalog: copy })('src/site/i18n.ts')
  setLocale('en')
  assert.equal(t('设置'), '偏好设置')
  assert.equal(t('没有收录的文字'), '没有收录的文字')
  assert.equal(t('constructor'), 'constructor')
  assert.equal(t('__proto__'), '__proto__')
  const key = Object.keys(copy.ui).find((key) => key.includes('{time}'))
  assert.ok(t(key, { time: '00:01' }).includes('00:01'))
})

test('数字占位符可重排、重复，不递归替换插入的字符串', () => {
  const { formatGameText } = load('src/texts/text.ts')
  assert.equal(formatGameText('{1} / {0} / {1}', ['A', 'B']), 'B / A / B')
  assert.equal(formatGameText('{0}', ['{1}']), '{1}')
  assert.equal(formatGameText('{0} {1} {2}', [0, false, null]), '0 false null')
  assert.equal(formatGameText('{5}', []), '{5}')
})

test('修改剧情台词不改变章节、场景、台词和存档 ID', () => {
  const before = load('src/site/story/engine.ts').STORY_CHAPTERS
  const copy = clone()
  copy.story_chapters_prologue.p01_text = '一段用于验证文案维护的新旁白。'
  const after = createSourceLoader(root, { catalog: copy })('src/site/story/engine.ts').STORY_CHAPTERS
  const ids = (chapters) => chapters.map((chapter) => [chapter.id, chapter.scenes.map((scene) => [scene.id, scene.beats.map((beat) => beat.id)])])
  assert.deepEqual(ids(before), ids(after))
  assert.equal(after[0].scenes[0].beats[0].text, copy.story_chapters_prologue.p01_text)
  assert.deepEqual(after.map((chapter) => chapter.id), ['higan', 'ayaka', 'goto'])
})

test('修改档案和邮件正文会直接反映到运行时数据', () => {
  const copy = clone()
  copy.content.e_yuhui_summary = '新的档案摘要'
  copy.os_osData.m_account_body = '新的邮件正文'
  const source = createSourceLoader(root, { catalog: copy })
  assert.equal(source('src/site/content.ts').getEntry('e-yuhui').summary, '新的档案摘要')
  assert.equal(source('src/site/os/osData.ts').ACCOUNT_MAIL.body.zh, '新的邮件正文')
})

test('内嵌 HTML 文案转义，不破坏标签、属性和脚本', () => {
  const copy = { html: { '标题': '新标题 < & "', '开始': '启动' }, literals: {}, templates: {} }
  const input = '<button id="start" title="标题">开始</button><script>const x = "开始"</script>'
  assert.equal(transformHtml(input, copy), '<button id="start" title="新标题 &lt; &amp; &quot;">启动</button><script>const x = "开始"</script>')
})

test('内嵌动态文案保持表达式求值顺序、只求值一次，并支持占位符重排', () => {
  const copy = { html: {}, literals: { '旁白': '提示' }, templates: { '用时 {0}:{1}': '时间 {1} / {0} / {1}' } }
  const input = 'let count=0; const label="旁白"; return [label, `用时 ${++count}:${++count}`, count]'
  assert.deepEqual(new Function(transformScript(input, copy))(), ['提示', '时间 2 / 1 / 2', 2])
})

test('同步内嵌资源只补新 key，不覆盖已维护的文字', () => {
  const copy = clone().springwind
  copy.html['开始突围'] = '开始游戏'
  const result = collectSpringwind(path.join(root, 'public/springwind'), copy)
  assert.equal(result.html['开始突围'], '开始游戏')
  assert.ok(Object.keys(result.literals).length > 50)
})

test('内嵌文案在开发服务与发布构建中生效，并更新缓存文件名', async () => {
  const temp = process.env.LOCALAPPDATA ? path.join(process.env.LOCALAPPDATA, 'Temp/opencode') : os.tmpdir()
  const fixture = fs.mkdtempSync(path.join(temp, 'odw-text-test-'))
  let server
  try {
    fs.mkdirSync(path.join(fixture, 'src/texts'), { recursive: true })
    fs.mkdirSync(path.join(fixture, 'public/springwind/assets'), { recursive: true })
    const copy = { document: { title: '集中维护的标题' }, springwind: { html: { '开始': '启动游戏' }, literals: { '开始': '准备就绪' }, templates: {} } }
    fs.writeFileSync(path.join(fixture, 'src/texts/game-text.json'), JSON.stringify(copy))
    fs.writeFileSync(path.join(fixture, 'index.html'), '<!doctype html><title>%GAME_TITLE%</title><div>fixture</div>')
    fs.writeFileSync(path.join(fixture, 'public/springwind/index.html'), '<!doctype html><button>开始</button><script type="module" src="./assets/game.js"></script>')
    fs.writeFileSync(path.join(fixture, 'public/springwind/assets/game.js'), 'globalThis.label="开始";')
    server = await createServer({ root: fixture, configFile: false, plugins: [gameTextPlugin()], server: { host: '127.0.0.1', port: 0 }, logLevel: 'silent' })
    await server.listen()
    const port = server.httpServer.address().port
    const base = `http://127.0.0.1:${port}`
    assert.ok((await (await fetch(`${base}/springwind/`)).text()).includes('启动游戏'))
    assert.ok((await (await fetch(`${base}/springwind/assets/game.js`)).text()).includes('准备就绪'))
    assert.ok((await (await fetch(base)).text()).includes('集中维护的标题'))
    await server.close()
    server = undefined
    const options = { root: fixture, configFile: false, plugins: [gameTextPlugin()], logLevel: 'silent' }
    await build(options)
    const html = fs.readFileSync(path.join(fixture, 'dist/springwind/index.html'), 'utf8')
    assert.ok(html.includes('启动游戏'))
    const script = /src="\.\/(assets\/[^"]+\.js)"/.exec(html)[1]
    assert.match(script, /-text-[a-f\d]{12}\.js$/)
    assert.ok(fs.readFileSync(path.join(fixture, 'dist/springwind', script), 'utf8').includes('准备就绪'))
    assert.ok(fs.readFileSync(path.join(fixture, 'dist/index.html'), 'utf8').includes('集中维护的标题'))
    copy.springwind.literals['开始'] = '另一个版本'
    fs.writeFileSync(path.join(fixture, 'src/texts/game-text.json'), JSON.stringify(copy))
    await build({ ...options, plugins: [gameTextPlugin()] })
    const next = fs.readFileSync(path.join(fixture, 'dist/springwind/index.html'), 'utf8')
    assert.ok(!next.includes(script), '文本修改后应使用新的资源文件名')
  } finally {
    await server?.close()
    fs.rmSync(fixture, { recursive: true, force: true })
  }
})

const baseline = process.env.ODW_TEXT_BASELINE
test('提取前后：双语档案、部门、剧情、邮件、终端、页面渲染一致', { skip: !baseline }, () => {
  const old = createSourceLoader(root, { sourceRoot: baseline })
  for (const locale of ['zh', 'en']) {
    old('src/site/i18n.ts').setLocale(locale)
    load('src/site/i18n.ts').setLocale(locale)
    for (const loader of [old, load]) loader('src/site/store.ts').patchProgress({ locale, consent: true, accessLevel: 'Delta', reduceMotion: true })
    for (const file of ['content', 'departments', 'departments.en', 'story/engine', 'story/content.en', 'os/osData']) {
      const a = old(`src/site/${file}.ts`)
      const b = load(`src/site/${file}.ts`)
      if (file === 'content') { a.setContentLocale(locale); b.setContentLocale(locale) }
      for (const [key, value] of Object.entries(a)) if (typeof value !== 'function') assert.deepEqual(b[key], value, `${locale}: ${file}.${key}`)
    }
    for (const file of ['IntroPage', 'NewsPage', 'NoticePage']) {
      const fn = file === 'IntroPage' ? 'getIntroCopy' : file === 'NewsPage' ? 'getNewsItems' : 'getNoticeItems'
      assert.deepEqual(load(`src/site/${file}.tsx`)[fn](locale), old(`src/site/${file}.tsx`)[fn](locale), `${locale}: ${fn}`)
    }
    for (const installed of [false, true]) {
      const ids = old('src/site/content.ts').ENTRIES.map((entry) => entry.id)
      assert.deepEqual(load('src/site/os/osData.ts').getFsRoots(ids, installed, locale), old('src/site/os/osData.ts').getFsRoots(ids, installed, locale))
    }
    const terminal = old('src/site/rationalityScript.ts')
    const nextTerminal = load('src/site/rationalityScript.ts')
    for (const fn of ['talkIntro', 'finalSequence', 'finalPrompt', 'finalWait', 'finalUnknown', 'shutdownFinalLines']) assert.deepEqual(nextTerminal[fn](locale), terminal[fn](locale), `${locale}: ${fn}`)
    for (const answer of ['yes', 'no', 'unsure']) {
      assert.deepEqual(nextTerminal.answerFirst(answer, locale), terminal.answerFirst(answer, locale))
      for (const first of ['yes', 'no', 'unsure']) assert.deepEqual(nextTerminal.answerSecond(answer, first, locale), terminal.answerSecond(answer, first, locale))
    }
    for (const proof of ['pain', 'memory', 'cannot']) assert.deepEqual(nextTerminal.answerProof(proof, locale), terminal.answerProof(proof, locale))
    for (const step of ['idle', 'question1', 'proof', 'question2', 'awaiting-read', 'final', 'stopped']) {
      for (const fn of ['bootLines', 'resumeQuestion']) assert.deepEqual(nextTerminal[fn](step, locale), terminal[fn](step, locale), `${locale}: ${fn}.${step}`)
    }
    for (const file of ['IntroPage', 'NewsPage', 'NoticePage', 'DepartmentsPage', 'DepartmentPage', 'pages', 'chrome', 'overlays', 'LoginDialog', 'RationalityTerminal', 'os/apps/OsBrowser', 'os/apps/Catalyst', 'story/StoryGate']) {
      const components = {
        IntroPage: [['IntroPage', {}]], NewsPage: [['NewsPage', { id: '2026-12-20' }]], NoticePage: [['NoticePage', { id: 'treaty' }]],
        DepartmentsPage: [['DepartmentsPage', {}]], DepartmentPage: [['DepartmentPage', { id: 'editorial' }]],
        pages: [['EntryReader', { id: 'e-yuhui' }], ['SettingsPage', {}]],
        chrome: [['SiteHeader', { onSearch() {} }], ['Footer', {}], ['Sidebar', { route: { name: 'home', query: {} } }]],
        overlays: [['ConsentModal', {}], ['SearchOverlay', { onClose() {}, accessLevel: 'Delta' }]],
        LoginDialog: [['LoginDialog', { prefill: {}, onClose() {} }]],
        RationalityTerminal: [['RationalityTerminal', {}]],
        'os/apps/OsBrowser': [['OsBrowser', {}]], 'os/apps/Catalyst': [['Catalyst', {}]], 'story/StoryGate': [['StoryGate', {}]],
      }[file]
      for (const [name, props] of components) {
        const before = renderToStaticMarkup(createElement(old(`src/site/${file}.tsx`)[name], props))
        const after = renderToStaticMarkup(createElement(load(`src/site/${file}.tsx`)[name], props))
        if (after !== before) {
          let index = 0
          while (after[index] === before[index] && index < Math.min(after.length, before.length)) index++
          assert.equal(after.slice(Math.max(0, index - 50), index + 150), before.slice(Math.max(0, index - 50), index + 150), `${locale}: ${file}.${name} at ${index}`)
        }
      }
    }
  }
})
