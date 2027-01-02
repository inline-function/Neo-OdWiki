import { cp } from 'node:fs/promises'
import { join } from 'node:path'
import { fileURLToPath } from 'node:url'
import { build } from 'vite'

// SpringWind 是本地独立仓库。更新游戏后运行 npm run sync:springwind，
// 将 public/springwind 随主站提交，部署时无需访问本地源码。
const root = fileURLToPath(new URL('../非代码文件/SpringWind/', import.meta.url))
const outDir = fileURLToPath(new URL('../public/springwind/', import.meta.url))

await build({
  root,
  configFile: false, // 只构建校园突围 index.html，不引入图鉴和实验室的独立入口。
  base: './',
  build: {
    outDir,
    emptyOutDir: true,
    copyPublicDir: false,
    license: { fileName: 'LICENSE.md' },
  },
  plugins: [{
    name: 'odw-springwind-menu',
    transformIndexHtml(html) {
      const extras = /<nav id="extra-pages">[\s\S]*?<\/nav>/
      if (!extras.test(html)) throw new Error('SpringWind 菜单结构已变化，请检查 ODW 返回入口')
      return html.replace(extras, '<a href="../#/"><span aria-hidden="true">←</span>返回 ODW</a>')
    },
  }],
})

for (const path of [
  'fonts/unifont-16-subset.woff2',
  'fonts/fusion-pixel-12px-proportional-sc-latin-400-normal.woff2',
  'fonts/Pixel-OFL.txt',
  'models/characters/spring-wind.glb',
  'audio/battle-1.mp3',
  'audio/battle-2.mp3',
  'audio/battle-3.mp3',
  'audio/battle-4.mp3',
]) {
  await cp(join(root, 'public', path), join(outDir, path))
}

// 独立游戏更新后，只补充新增文案，不覆盖主站已经维护的文本。
await import('./sync-texts.mjs')
