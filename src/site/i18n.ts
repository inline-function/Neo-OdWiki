// 界面国际化接口（轻量版）：
// - 中文原文即 key（t('中文')），英文查 EN_UI；缺译回退中文，支持 {name} 插值
// - 当前语言由 setLocale 同步，App 在每次渲染前按 store.locale 调用
// - 档案正文的翻译在 content.en.ts，不在这里

import { MEDIUM_META, THREAD_LABEL, type Medium, type Thread } from './content'
import { EN_MEDIUM, EN_THREAD } from './content.en'

export type Locale = 'zh' | 'en'

export const LOCALES: { value: Locale; label: string }[] = [
  { value: 'zh', label: '中文' },
  { value: 'en', label: 'English' },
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

export function mediumLabel(m: Medium): string {
  return currentLocale === 'en' ? EN_MEDIUM[m].label : MEDIUM_META[m].label
}

export function mediumEnLabel(m: Medium): string {
  return currentLocale === 'en' ? EN_MEDIUM[m].en : MEDIUM_META[m].en
}

export function threadLabel(thread: Thread): string {
  return currentLocale === 'en' ? EN_THREAD[thread] : THREAD_LABEL[thread]
}

function format(template: string, vars?: Record<string, string | number>): string {
  if (!vars) return template
  return template.replace(/\{(\w+)\}/g, (_, k: string) => String(vars[k] ?? ''))
}

export function t(zh: string, vars?: Record<string, string | number>): string {
  if (currentLocale === 'zh') return format(zh, vars)
  return format(EN_UI[zh] ?? zh, vars)
}

// 中文原文 → 英文。覆盖范围：站点外框（顶栏 / 页头 / 标签栏 / 侧栏 / 页脚）、
// 游玩声明（仅首次进入出现一次）、搜索窗、3D 场景 HUD、页面标题与设置页的语言项。
// 页面正文标签与档案正文的翻译是下一批，见 项目资料/翻译策略.md §七。
export const EN_UI: Record<string, string> = {
  // ---- 顶栏 / 页头 / 标签栏 ----
  档案站: 'Archive',
  访客模式: 'Guest Mode',
  设置: 'Settings',
  'OverdoseWiki 首页': 'OverdoseWiki home',
  '研究、减害、恢复': 'Research · Reduction · Recovery',
  '搜索碎片、词条、人物…': 'Search shards, entries, people…',
  搜索: 'Search',
  走入高原: 'Enter the Plateau',
  稍尽春风: 'A Brief Spring Breeze',
  敬请期待: 'Coming Soon',
  'DLC 筹备中': 'DLC in development',
  已读: 'Read',
  未读: 'Unread',
  首页: 'Home',
  主页: 'Home',
  部门: 'Departments',
  简介: 'Introduction',
  '简介 · OverdoseWiki': 'Introduction · OverdoseWiki',
  关于本站: 'About This Site',
  站内导航: 'On This Site',
  'OverdoseWiki 是一份关于 od 圈层、药物档案与减害的档案式站点。别人说过的话、留下的字，还有后来补上的资料，被收进碎片、词条和人物档案里。':
    'OverdoseWiki is an archival site about OD circles, drug files, and harm reduction. Words people said, pages they left behind, and material added later are gathered into shards, entries, and people files.',
  '档案之外，站点里还有一批虚构部门、一个互动剧情游戏，以及一间可以走动的柳岸 3D 房间。':
    'Beyond the archive, the site also has a set of fictional departments, an interactive story game, and a walkable 3D Willow Shore room.',
  '不知道从哪里开始的话，先随便翻一片碎片，或者直接走进剧情。':
    'Not sure where to start? Open any shard, or step straight into the story.',
  翻翻碎片: 'Browse shards',
  '部门 · OverdoseWiki': 'Departments · OverdoseWiki',
  站点部门: 'Site Departments',
  部门目录: 'Department directory',
  概述: 'Overview',
  职能: 'Functions',
  现行告示: 'Standing Notices',
  部门信息: 'Department File',
  权限: 'Clearance',
  值守: 'Duty Roster',
  关联档案: 'Related Files',
  进入档案: 'Open file',
  返回部门目录: 'Back to departments',
  没有这个部门: 'No such department',
  碎片: 'Shards',
  词条: 'Entries',
  人物: 'People',
  药物档案站: 'Drug Archive',

  // ---- 侧栏 ----
  语言: 'Language',
  站点导航: 'Site Navigation',
  碎片索引: 'Shard Index',
  人物档案: 'People',
  '随机一片 ↗': 'Random shard ↗',
  资料库: 'Reference',
  药品: 'Substances',
  主观效应: 'Subjective effects',
  术语: 'Terms',
  文章: 'Articles',
  学科引论: 'Discipline primers',
  精神病理学: 'Psychopathology',
  药代动力学: 'Pharmacokinetics',
  药效动力学: 'Pharmacodynamics',
  药物化学: 'Medicinal chemistry',
  认知行为疗法: 'Cognitive behavioral therapy',
  精神动力学: 'Psychodynamics',
  '碎片 · 介质': 'Shards · Format',
  '网站 · WEB': 'Web · WEB',
  '3D 场景': '3D scene',
  '2D 房间': '2D room',
  阅读状态: 'Reading Status',
  已归档: 'Archived',
  最近修订: 'Recent Changes',
  '碎片 {f} · 词条 {e} · 人物 {p}': '{f} shards · {e} entries · {p} people',
  工具: 'Tools',
  搜索档案: 'Search the archive',

  // ---- 页脚 ----
  '回到顶部 ↑': 'Back to top ↑',

  // ---- 游玩声明（仅首次进入时出现一次） ----
  'ODW // 游玩声明 v1 — odw.local/start': 'ODW // Before You Play v1 — odw.local/start',
  '先读后入 · 仅此一次': 'READ FIRST · ONCE ONLY',
  'ODW // 游玩声明 v1 · 仅首次进入时出现': 'ODW // Before You Play v1 · Shown on first entry only',
  在被记录之前: 'Before You Are Recorded',
  '进去之前，三件事先看完。这份说明只在第一次进入时出现，之后站内不再提醒。':
    'Three things to read before you go in. This notice appears only on first entry and will not be shown again.',
  虚构与改编: 'Fiction & adaptation',
  '本作根据真实文本与故事改编，但和现实不完全一样。人物、对话、情节做过故事化处理，有些药理设定是虚构的。这些话只说一次，之后不再提醒。':
    'This work is adapted from real texts and real stories, but it is not the same as reality. People, dialogue and events have been dramatized, and some pharmacology is invented. We say this once and will not remind you again.',
  心理与内容警告: 'Content & mental-health warning',
  '本作包含精神痛苦、自杀、自残、血腥、药物滥用和死亡的描写，也可能有强暗示、会触发不适的段落。如果你现在状态不太好，先想清楚要不要继续；难受的话，找身边信得过的人说一声。':
    'This work depicts mental anguish, suicide, self-harm, blood, drug abuse and death, and some passages may be strongly suggestive or triggering. If you are not in a good place right now, think carefully before going on. If it gets to be too much, tell someone you trust.',
  隐私与边界: 'Privacy & limits',
  '这里没有服务器，没有账号，不收集也不上传你输入的东西；进度和设置只留在本机浏览器，清除浏览器数据后会丢。页面上的药名、数字和做法都只是故事，不是让你照着做的指南；这里也不提供获取渠道。':
    'No server, no accounts, nothing you type is collected or uploaded. Progress and settings stay in your local browser and are lost if you clear browser data. Drug names, numbers and routines on this site are part of the story, not instructions to follow, and no sourcing channels are provided.',
  '我已知情 · 进入档案 →': 'I understand · Enter the archive →',
  '仅首次进入时出现 · 清除本地存档后会再出现一次 · 进度只留在本机':
    'Shown on first entry only · appears once more after clearing the local save · progress stays on this device',

  // ---- 搜索窗 ----
  '搜索 — odw.local': 'Search — odw.local',
  '搜索碎片、词条、人物……': 'Search shards, entries, people…',
  从这些碎片开始: 'Start with these shards',
  '没找到和「{q}」有关的档案。': 'No records match "{q}".',
  '试试：余晖 / 不扩散 / 后藤 / 柳岸': 'Try: Afterglow / Overdose Non-proliferation / Goto / West Lake',
  未解封: 'Sealed',
  选择: 'select',
  打开: 'open',
  关闭: 'close',
  '关闭搜索': 'Close search',

  // ---- 3D 场景 HUD ----
  '← 返回档案': '← Back to archive',
  '3D 碎片 · F-08': '3D shard · F-08',
  柳岸: 'West Lake',
  点击画面进入: 'Click to enter',
  'WASD 移动 · 鼠标环视（点击锁定或按住拖拽）· Shift 快走 · Esc 释放':
    'WASD to move · mouse to look (click to lock, or hold and drag) · Shift to run · Esc to release',
  '公众线 · 场景 00 · 西湖夏日的记忆': 'Public thread · Scene 00 · A West Lake summer, remembered',

  // ---- 页面标题 ----
  'OverdoseWiki · 档案站': 'OverdoseWiki',
  '碎片 · OverdoseWiki': 'Shards · OverdoseWiki',
  '词条 · OverdoseWiki': 'Entries · OverdoseWiki',
  '人物 · OverdoseWiki': 'People · OverdoseWiki',
  '设置 · OverdoseWiki': 'Settings · OverdoseWiki',
  '柳岸 · 3D 场景 · OverdoseWiki': 'West Lake · 3D Scene · OverdoseWiki',
  '404 · OverdoseWiki': '404 · OverdoseWiki',

  // ---- 设置页 · 语言项 ----
  界面语言: 'Interface language',
  '界面文字与标签；档案、剧情与人物正文随界面语言切换':
    'Interface text and labels. Archive, story and people text switch with the interface language.',

  // ---- 首页 · 前言 / 三卡片 ----
  '你推开了一扇虚掩着的门，': 'You pushed open a door left ajar,',
  '而你的心智，就是这扇门的钥匙。': 'and your mind is the key.',
  '这里只不过是一场': 'This is nothing but a ',
  海市蜃楼: 'mirage',
  '。': '.',
  '继续上次 · {code} {title}': 'Continue · {code} {title}',
  '从头开始 · F-00': 'Start from the beginning · F-00',
  站点公告: 'Site Notice',
  '《三章合读》已上线：三条线交错编入主线，共 18 节、26 片碎片。':
    'The Braided Edition is live: three threads interleaved into the main line, 18 sections and 26 shards.',
  查看: 'View',
  'OD 不扩散条约': 'Overdose Non-proliferation',
  '2024 年 1 月立下，现行有效。它被架空过，却始终没有失效；2026 年 4 月，紧急委员会裁定它继续有效。':
    'Established January 2024 and still in force. It was sidelined, never repealed; in April 2026 the Emergency Committee ruled that it remains in force.',
  站点声明: 'Site Statement',
  '本站点从来不卖药，也不与任何药商合作。凡以本站名义卖药、招揽合作或代购的，均与本站无关。':
    'This site has never sold drugs and does not work with any drug seller. Anyone selling drugs, soliciting partnerships, or running a proxy under the site’s name has nothing to do with us.',
  '紧急委员会 · 处置公告': 'Emergency Committee · Disposal Notice',
  紧急委员会处置公告: 'Emergency Committee Disposal Notice',
  '禁毒视频点名「境外 OD 教程网」': 'Anti-Drug Video Names an "Overseas OD Tutorial Site"',
  '视频点名“境外 OD 教程网”，圈里恐慌互责；模因部当日介入降噪。':
    'A video naming an "overseas OD tutorial site" sparked panic and mutual blame. Memetics steps in to cut the noise.',
  '原编辑组成员 Sakura 被除名并逐出高原，紧急委员会随后闭会。':
    'Sakura, a founding member of the Editorial Group, was struck from the rolls and expelled from the Plateau. The Emergency Committee then adjourned.',
  第一条: 'Article 1',
  第二条: 'Article 2',
  第三条: 'Article 3',
  'od 的信息不往外传，别让路人看到。': 'Keep od information inside. Do not let passers-by see it.',
  '圈子里的事，圈子里自己消化、自己减害。': 'Circle matters stay in the circle: handle them, and reduce harm, among yourselves.',
  '劝路人别碰的不算扩散。保护路人，不是保护用药。': 'Telling passers-by not to touch it is not "spreading". Protecting passers-by is not protecting the trade.',
  '2024 年 1 月立下的一份公约：od 的信息不往外传。它只撑了不到两年，到 2025 年夏天已经没人当回事。':
    'A pact made in January 2024: keep od information inside. It lasted less than two years; by the summer of 2025 nobody took it seriously.',
  '2024.01 订立': 'Established 2024.01',
  已失效: 'Void',
  '词条 · od 不扩散 →': 'Entry · Overdose Non-proliferation →',
  高原新闻: 'Plateau News',
  右美沙芬列管: 'Dextromethorphan Scheduled',
  '右美沙芬列入管制，墙内缺药，墙外转向更危险的东西。':
    'Dextromethorphan is scheduled. Inside the wall, medicine runs short; outside, some turn to something more dangerous.',
  文章发布: 'New Pages',
  编号: 'Code',
  '篇目 / 标题': 'Series / Title',
  日期: 'Date',
  栏目: 'Section',
  '全部碎片 →': 'All shards →',
  '全部文章 →': 'All articles →',
  '你曾经来过这里……': 'You were here once…',
  '— 档案整理原则': '— Archive editorial principle',

  // ---- 合读 / 碎片索引 / 篇名 ----
  主线: 'Main line',
  同一主线: 'Along the main line',
  散落在旁边的碎片: 'Shards nearby',
  合读: 'Braid',
  按时间: 'By time',
  随机: 'Random',
  换一批: 'Reshuffle',
  '主线只有一条。按「合读」是几条线交错着往下走；也可以按时间排，或者换一批随机看。每片用什么形式讲，看它自己。':
    'There is only one main line. "Braid" walks several threads interleaved; you can also sort by time, or reshuffle. Each shard tells it in its own form.',
  全部介质: 'All formats',
  网站: 'Web',
  全部状态: 'All statuses',
  '共 {n} 片': '{n} shards',
  档案标题: 'Archive title',
  '档案标题 / 摘要': 'Archive title / summary',
  '介质 · 状态': 'Format · Status',
  '没有符合条件的碎片。换一个筛选看看。': 'No shards match these filters. Try another.',
  药品名称: 'Drug name',
  管理等级: 'Control schedule',
  药品描述: 'Description',
  像素插画: 'Pixel illustration',
  糖浆剂: 'Syrup',
  片剂: 'Tablet',
  注射液: 'Injection',
  胶囊剂: 'Capsule',
  含片: 'Lozenge',

  第二类精神药品: 'Class II psychotropic',
  麻醉药品: 'Narcotic',
  处方药: 'Prescription only',
  非处方药: 'Over-the-counter',
  主观标签: 'Subjective tags',
  效果标签: 'Effect tags',
  结构标签: 'Structure tags',
  催眠剂: 'Hypnotic',
  镇静剂: 'Sedative',
  麻醉剂: 'Anesthetic',
  解离剂: 'Dissociative',
  谵妄剂: 'Deliriant',
  抗胆碱能剂: 'Anticholinergic',
  GABA能剂: 'GABAergic',
  NMDA受体拮抗剂: 'NMDA antagonist',
  阿片能剂: 'Opioidergic',
  苯二氮卓类: 'Benzodiazepine',
  阿片类: 'Opioid',
  吗啡烷类: 'Morphinan',
  芳基环己胺类: 'Arylcyclohexylamine',
  金刚烷类: 'Adamantane',
  托烷类生物碱: 'Tropane alkaloid',
  乙醇胺类: 'Ethanolamine',
  哌啶类: 'Piperidine',
  虚数根: 'Imaginary Root',
  苦涩的颜料: 'Bitter Pigment',
  万物于我之中: 'All Things Within Me',

  // ---- 剧情游戏 · 序章 ----
  '剧情 · OverdoseWiki': 'Story · OverdoseWiki',
  剧情: 'Story',
  剧情档案: 'Story Archive',
  旁白: 'Narration',
  场景: 'Scene',
  请选择: 'Choose one',
  立绘预览: 'Portrait Preview',
  选择角色: 'Choose a character',
  选择表情: 'Choose an expression',
  选择角色查看立绘: 'Choose a character to preview',
  剧情目录: 'Story Index',
  返回标题: 'Title screen',
  重读: 'Re-read',
  确认重读: 'Confirm re-read',
  取消: 'Cancel',
  '重读会清空当前全部进度，从序章第一句重新开始。':
    'Re-reading clears all current progress and starts again from the first line of the prologue.',
  '从序章开始，一句一句往下读。': 'Start from the prologue, one line at a time.',
  音乐: 'Music',
  自动: 'Auto',
  快进: 'Skip',
  下一章: 'Next chapter',
  重看本章: 'Replay chapter',
  全书完: 'The End',
  阅读中: 'Reading',
  四段式: 'Four-part canon',
  选项: 'Choice',
  默认: 'Default',
  温和: 'Gentle',
  执拗: 'Fixated',
  疲惫: 'Tired',
  难过: 'Sad',
  害怕: 'Scared',
  空洞: 'Blank',
  '从序章到尾声，共 {n} 章。一句一句往下读。':
    'From prologue to epilogue, {n} chapters. One line at a time.',
  右仔: 'Dex',
  小郁: 'Xiaoyu',
  序章: 'Prologue',
  彩加之死: "Ayaka's Death",
  终: 'End',
  返回档案: 'Back to archive',
  菜单: 'Menu',
  继续: 'Continue',
  继续阅读: 'Continue reading',
  开始阅读: 'Start reading',
  回顾: 'Backlog',
  字号: 'Text size',
  小: 'Small',
  中: 'Medium',
  大: 'Large',
  减少动态效果: 'Reduce motion',
  开: 'On',
  关: 'Off',
  站点设置: 'Site settings',
  点击或按空格继续: 'Click or press Space to continue',
  '一句一句往下读。点击、空格或回车继续。': 'One line at a time. Click, press Space or Enter to continue.',
  本章尚未开放: 'This chapter is not open yet',
  重看序章: 'Replay prologue',
  '第一幕 · 制作中': 'Act I · In progress',
  你点开了那张图片: 'You opened the picture',
  你没有点开: "You didn't open it",
  图片: 'Picture',
  一张图片: 'A picture',
  '1 张图片': '1 picture',
  已折叠: 'folded',
  '图片点开了。雾蒙蒙的一块，看不清里面有什么。':
    'The picture opens. A fogged, grey-blue blur; nothing in it can be made out.',
  关上: 'Close it',
  '要现在点开吗？': 'Open it now?',
  不点开: "Don't open it",
  点开: 'Open it',
  凌晨: 'Early hours',
  '03:00 — 05:00': '03:00 — 05:00',
  群消息: 'Group chat',
  '06:49': '06:49',
  刑警与姐姐: 'Detective & the Sister',
  当天: 'The same day',
  天亮: 'Daybreak',
  清晨: 'Early morning',
  晚上: 'Night',
  那天晚上: 'That evening',
  后藤: 'Goto',
  彼岸境: 'Gin',
  彩加: 'Ayaka',
  彩加姐姐: 'the Sister',
  姐姐: 'the Sister',
  刑警: 'Detective',

  // ---- 页面级静态文本（pages.tsx / chrome.tsx / SceneRoute.tsx） ----
  留在高原: 'Stay on the Plateau',
  脚注: 'Footnotes',
  散落的时间轴: 'Timeline',
  '关联碎片 × {n}': 'Related shards × {n}',
  高原线: 'Plateau thread',
  角落线: 'Corner thread',
  公众线: 'Public thread',
  '这扇门暂时还关着。': 'This door is still shut.',
  按介质筛选: 'Filter by format',
  按状态筛选: 'Filter by status',
  排序: 'Sort',
  没有这片碎片: 'No such shard',
  页面操作: 'Page actions',
  '- 取消归档': '- Unarchive',
  '+ 归档页面': '+ Archive page',
  '→ 随机下一片': '→ Random shard',
  '← 全部碎片': '← All shards',
  面包屑: 'Breadcrumb',
  '原属 · {thread}': 'Originally · {thread}',
  档案: 'Archive',
  这页还没有被打开: 'This page has not been opened',
  '它属于角落线，一间 2D 的房间。门后有人在等，还没到开门的时候。':
    'It belongs to the Corner thread, a 2D room. Someone is waiting behind the door; it is not time to open it yet.',
  内容索引: 'Contents',
  正文: 'Text',
  两种读法: 'Two readings',
  场景入口: 'Scene entrance',
  相关碎片: 'Related shards',
  选择读法: 'Choose a reading',
  '两种读法都保留在档案里。': 'Both readings stay on file.',
  '3D · 公众线 · 场景 00': '3D · Public thread · Scene 00',
  走进柳岸: 'Walk into West Lake',
  '第一人称，可自由走动 · WASD + 鼠标': 'First person, free to walk · WASD + mouse',
  '进入场景 →': 'Enter scene →',
  '页面标签：': 'Page tags:',
  '最后修订：2026.12.21 · {code} · {format}介质': 'Last revised: 2026.12.21 · {code} · {format}',
  介质: 'Format',
  原属: 'Originally',
  状态: 'Status',
  没有这个词条: 'No such entry',
  分类: 'Category',
  编码: 'Code',
  出现于: 'Appears in',
  '{n} 片碎片': 'In {n} shards',
  被记录的人: 'People on Record',
  '靠证词、聊天记录和旁人的回忆拼出来的人。':
    "People pieced together from testimonies, chat logs and other people's memories.",
  没有这个人: 'No such person',
  档案未解封: 'Record sealed',
  '这个人物属于角落线。等 2D 的那间房间准备好，档案会出现在主线里。':
    'This person belongs to the Corner thread. When the 2D room is ready, the record will appear on the main line.',
  身份: 'Role',
  别称: 'Also known as',
  '像素风 3D 柳岸场景': 'Pixel-art 3D West Lake scene',
  'odw.local · v0.3.1 像素重构 · Unifont 16 / Fusion Pixel 12':
    'odw.local · v0.3.1 pixel rebuild · Unifont 16 / Fusion Pixel 12',

  // ---- 设置页 ----
  '字号、语言与本地进度。': 'Text size, language, and local progress.',
  阅读: 'Reading',
  '只影响纸面正文的字号：小＝12px 紧凑，中＝16px 标准，大＝32px 大字。界面其余部分不变。':
    'Changes the paper body text only: S = 12px compact, M = 16px standard, L = 32px large. The rest of the interface stays the same.',
  正文字号: 'Body text size',
  '当前：{size}': 'Current: {size}',
  关闭过渡动画与滚动平滑: 'Turns off transitions and smooth scrolling',
  本地进度: 'Local progress',
  '阅读与归档状态。': 'Reading and archive status.',
  '已读 / 已归档': 'Read / Archived',
  '{r} 片已读 · {a} 片已归档': '{r} shards read · {a} shards archived',
  清除本地进度: 'Clear local progress',
  '重置已读、归档、剧情进度与上次阅读位置；清除后回到首次进入状态':
    'Resets read and archive state, story progress and your last position. Afterwards the site behaves as on first entry.',
  再点一次确认清除: 'Click again to confirm',
  清除进度: 'Clear progress',
  键盘: 'Keyboard',
  '界面快捷键。': 'Interface shortcuts.',
  打开搜索: 'Open search',
  选择搜索结果: 'Select a search result',
  打开选中的档案: 'Open the selected record',
  '关闭搜索 / 释放 3D 场景鼠标': 'Close search / release the mouse in the 3D scene',
  关于: 'About',
  'OverdoseWiki · 千禧像素重构版 v0.3。': 'OverdoseWiki · Millennium pixel rebuild v0.3.',
  档案规模: 'Archive size',
  '{f} 片碎片 · {e} 个词条 · {p} 位人物': '{f} shards · {e} entries · {p} people',
  字体: 'Fonts',
  'GNU Unifont 16px 子集（正文/界面）· Fusion Pixel 12（小标签）':
    'GNU Unifont 16px subset (body / interface) · Fusion Pixel 12 (small labels)',

  // ---- 404 ----
  '404 · 空白页': '404 · Blank page',
  这页档案不存在: 'This record does not exist',
  '也许它被撕掉了，或者本来就没在这条线上。':
    'Maybe it was torn out, or maybe it was never on this line.',
  '回到首页 →': 'Back to home →',

  // ---- 立绘预览台词 ----
  '来得及。总是来得及的。': "There's still time. There's always still time.",
  '今天怎么样？吃了没？明天继续。': "How's today? Eaten yet? Tomorrow we keep going.",
  '老师，你还好吗？今天都没回我……': "Teacher, are you okay? You haven't replied all day…",
  '好舒服……像夏天舒爽的微风轻轻抚过身体。': 'Feels so good… Like a cool summer breeze brushing over my body.',
  '老师，如果我死了，你会难过多久？': 'Teacher, if I died, how long would you be sad?',
  '老师……我撑不住了。这次不用来找我了。': "Teacher… I can't hold on. Don't come looking for me this time.",
  '大大！你居然就是群里的后藤老师！（崇拜ing）': "Big bro! You're actually Teacher Goto from the group! (starstruck)",
  '对不起……我不配。': "I'm sorry… I don't deserve it.",
  '波奇，我房间里好多虫子……全是碎玻璃。': 'Bocchi, there are so many bugs in my room… All broken glass.',
  '我是疯子。（结论）': "I'm crazy. (Conclusion)",
}