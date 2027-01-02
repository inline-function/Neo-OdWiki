# 游戏文本维护

## 只修改这一个文件

**[`game-text.json`](./game-text.json)** 是游戏程序文本的集中维护文件，主站直接读取它，内嵌「稍尽春风」在开发服务和构建时应用它。不需要再把修改手工复制回组件或剧情脚本。

覆盖：界面按钮、提示与无障碍标签、旁白与对白、选项、章节和场景标题、剧情插入物文字、Wiki 档案、部门介绍、公告、新闻、桌面邮件与文档、终端输出、内嵌游戏菜单和运行中提示。

图片、模型或视频中已经绘制进去的文字不属于程序字符串，需要修改对应素材。资源路径、路由、存档 ID、内部分类值、指令识别词等仍留在代码中，不作为文案修改。

## 分组索引

| 分组 | 内容 |
| --- | --- |
| `ui` | 通用中英文界面文案、按钮、提示、姓名、分类显示名 |
| `content` / `content_en` | 中文 / 英文 Wiki 档案正文、标题、摘要 |
| `departments` / `departments_en` | 部门介绍 |
| `IntroPage`、`NewsPage`、`NoticePage` | 简介、新闻、公告的双语正文 |
| `os_osData` | 桌面邮件、文件名、文档、文件信息 |
| `os_apps_Catalyst` | 模拟编辑器默认脚本、输出和界面文字 |
| `rationalityScript`、`RationalityTerminal` | D-04 对白、选项、终端输出 |
| `story_chapters_prologue` | 序章 |
| `story_chapters_act1` / `story_chapters_act2` | 第一幕 / 第二幕 |
| `story_chapters_finale` / `story_chapters_arcs` | 终章与尾声 / 合并章节标题 |
| `story_content_en` | 英文剧情台词与插入物 |
| `story_*`、`chrome`、`pages` 等 | 对应模块的界面文案 |
| `document` | 初始页面标题与 CSS 装饰文字 |
| `springwind.html` | 「稍尽春风」菜单与说明 |
| `springwind.literals` / `springwind.templates` | 内嵌游戏静态 / 动态文字（包括场景标牌） |

最快的定位方法是直接搜索游戏里看到的原句。剧情 key 通常包含原有 beat ID，例如 `a100_s1_01_text`，方便与剧情结构对照。部分重复的标题、姓名和标签共用 `ui`，在那里修改会影响所有引用位置。

## 修改规则

### 通用界面

```json
"设置": {
  "zh": "偏好设置",
  "en": "Preferences"
}
```

左边的 `"设置"` 是稳定 key，**不要改名**；只改右边的 `zh` / `en`。代码里的 `t('设置')` 是定位 key，不再是实际显示文案。英文缺省时回退到当前中文。

### 剧情和正文

```json
"a100_s1_01_text": "在这里维护新的旁白。"
```

只改右边的字符串，不改 key。中文剧情在 `story_chapters_*`，对应译文在 `story_content_en`；修改中文不会自动翻译英文。

### 换行与占位符

- 段内换行写成 `\n`，双引号写成 `\"`；JSON 不支持注释或末尾多余的逗号。
- `{name}`、`{time}` 等为命名占位符；`{0}`、`{1}` 等为数字占位符。**保留占位符名称和数量**，可以调整它们在句中的顺序。
- `springwind.templates` 的部分字符串含 HTML 标签，应保留标签结构，只编辑文字。
- `springwind` 的左侧原句同样是稳定 key。只改右侧；不要直接改 `public/springwind/assets` 下的压缩脚本。
- 空格和标点也可能是共享资源；避免批量去掉字符串首尾空格。

## 检查与预览

```sh
npm run texts:check
npm run dev
npm run build
```

`texts:check` 检查重复 key、缺失引用、占位符和内嵌文案同步状态，并运行文案读取测试。`build` 会先检查文案再构建。开发时保存 JSON 即可刷新查看；发布后需要部署新的构建产物。

更新内嵌游戏时，`npm run sync:springwind` 会自动补充新文案。若手工更新了 `public/springwind`，另运行：

```sh
npm run texts:sync
```

同步只补新 key，保留已经修改的文字；不自动删除旧 key，避免误丢维护成果。

## 新增文案（开发者）

- 通用双语界面：在 `ui` 中新增稳定 key 和 `zh` / `en`，再使用 `t('稳定 key')`。
- 剧情、正文、专属界面：在合适分组中新增字符串，通过 `TEXT.分组.key` 引用。动态文本用 `formatGameText(TEXT.分组.key, [参数0, 参数1])`。
- 新增剧情节点、选项、档案或交互仍需要在原结构文件中配置；本文件负责文案，不负责游戏逻辑。
