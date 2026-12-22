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
  已读: 'Read',
  未读: 'Unread',
  首页: 'Home',
  主页: 'Home',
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
  '试试：余晖 / 不扩散 / 后藤 / 柳岸': 'Try: Afterglow / Non-proliferation / Goto / West Lake',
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
  '界面文字与标签；档案正文的英文翻译还在准备': 'Interface text and labels. English translations of the archive text are still in progress.',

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
  'OD 不扩散条约': 'OD Non-Proliferation Treaty',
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
  '词条 · od 不扩散 →': 'Entry · OD Non-proliferation →',
  高原新闻: 'Plateau News',
  右美沙芬列管: 'Dextromethorphan Scheduled',
  '右美沙芬列入管制。墙内买不到常用药，有人开始乱吃；墙外有人转去碰更危险的东西。南鸢把列管的功过从“三七开”改成了“一九开”。':
    'Dextromethorphan is now scheduled. Inside the wall, common medicines are harder to buy and some start taking the wrong things; outside, some move on to something more dangerous. Kite revised the verdict from "three parts merit, seven parts harm" to "one part merit, nine parts harm".',
  愈美片与普瑞巴林加强管制: 'Yumei Tablets and Pregabalin Under Tighter Control',
  '愈美片、普瑞巴林加强管制。药店货架空了一排；需要它们的人，也跟着买不到了。':
    'Yumei tablets and pregabalin are under tighter control. Another row of pharmacy shelves is empty; the people who actually need them can no longer get them either.',
  文章发布: 'New Pages',
  编号: 'Code',
  '篇目 / 标题': 'Series / Title',
  日期: 'Date',
  栏目: 'Section',
  '全部碎片 →': 'All shards →',
  '全部文章 →': 'All articles →',
  '“我们记下这一切，不裁判谁对谁错。只记下一件事：一个试图减害的站点，如何被它自己想保护的人群撕碎。”':
    '"We record all of this without judging who was right or wrong. We record only one thing: how a site that tried to reduce harm was torn apart by the very people it meant to protect."',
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
  选择角色查看立绘: 'Choose a character to preview',
  剧情目录: 'Story Index',
  下一章: 'Next chapter',
  重看本章: 'Replay chapter',
  全书完: 'The End',
  阅读中: 'Reading',
  四段式: 'Four-part canon',
  选项: 'Choice',
  '从序章到尾声，共 {n} 章。一句一句往下读。':
    'From prologue to epilogue, {n} chapters. One line at a time.',
  右仔: 'Youzai',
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
  刑警与姐姐: 'Detective & Sister',
  当天: 'The same day',
  天亮: 'Daybreak',
  清晨: 'Early morning',
  晚上: 'Night',
  那天晚上: 'That evening',
  后藤: 'Goto',
  彼岸境: 'Gin',
  彩加: 'Ayaka',
  彩加姐姐: "Ayaka's sister",
  姐姐: 'Sister',
  刑警: 'Detective',
}