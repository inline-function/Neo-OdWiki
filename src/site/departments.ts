export interface DepartmentNotice {
  code: string
  text: string
}

export interface DepartmentRelated {
  kind: 'fragment' | 'entry'
  id: string
  label: string
}

export interface Department {
  id: string
  code: string
  name: string
  tagline: string
  summary: string
  icon: string
  tone: 'lime' | 'red' | 'cyan' | 'dim'
  clearance: string
  status: string
  office: string
  overview: string[]
  duties: string[]
  notices: DepartmentNotice[]
  related: DepartmentRelated[]
}

export const DEPARTMENTS: Department[] = [
  {
    id: 'editorial',
    code: 'D-01',
    name: '编辑组',
    tagline: '把口头的话修成能存档的句子。',
    summary: 'Wiki 的核心部门，握着站点数据库的最高权限。体例、删改和版本都归它管。',
    icon: '/media/departments/editorial.png',
    tone: 'red',
    clearance: '站点数据库 · 最高权限',
    status: '运作中 · 常驻',
    office: '轮值主笔三人；终审一人，不署名',
    overview: [
      '编辑组是站点的核心部门。站点数据库的最高权限在它手里，公开条目的体例、删改和版本也由它负责。谁的字能留下、谁的话要换一种说法，最后都过这一道。',
      '他们不写证词，只把证词修到别人能读。录音、截图、手写稿原样封存；公开版由编辑组统一格式、抹掉能认出人的细节。有人说话爱停顿，或者总带同一个口癖，这些一般会留着。删干净之后，句子就不像那个人说的了。',
      '权限越大，留下的痕迹反而越少。组里有个没写进章程的规矩：每次删改都得留一条修订记录，只有本组能看到。记录现在还在不在，没人公开查过。',
    ],
    duties: [
      '维护碎片、词条和人物档案的体例与编号。',
      '接收其他部门交来的修改，决定哪些内容公开、哪些继续封存。',
      '保管站点数据库的最高权限账号，做备份、迁移和版本留痕。',
      '把删掉的句子连同上下文一起留着。删可以，但不能当成没写过。',
    ],
    notices: [
      { code: 'E-01', text: '公开条目至少经两名编辑交叉校对。只有一个人在场，另一个签名由技术部代签。' },
      { code: 'E-02', text: '原始证词不许润色。分段、加标点可以；替说话人把话说完不行。' },
      { code: 'E-03', text: '最高权限不拿来翻居民私人通讯。要调阅，得伦理部和紧急委员会同时在场。' },
    ],
    related: [
      { kind: 'fragment', id: 'f00', label: 'F-00 更早的冬天' },
      { kind: 'fragment', id: 'f27', label: 'F-27 逃离高原' },
      { kind: 'entry', id: 'e-yinlun', label: 'E-23 引论' },
    ],
  },
  {
    id: 'ethics',
    code: 'D-02',
    name: '伦理部',
    tagline: '先问这份档案会伤到谁。',
    summary: '后藤的《恢复术》被批倒之后才设的部门。它核查实验和文章的人道性，也负责拦住越界的行为。',
    icon: '/media/departments/ethics.png',
    tone: 'cyan',
    clearance: '内部 · 可调阅实验记录',
    status: '运作中 · 重组后常驻',
    office: '伦理委员轮值；跟当事实验有关的人要回避',
    overview: [
      '伦理部是《恢复术》事件之后才设立的。在那之前，站点没有谁专门判断一项实验、一篇文章有没有越过人道那一条线。《恢复术》的后果公开以后，这个空缺就留不住了。',
      '它不会拦下所有实验，但要求每项实验、每篇公开文章先回答几个问题：有没有把伤害包装成方法，当事人到底同不同意，痛苦是不是被写成了给人看的东西。',
      '伦理部可以要求删改、暂缓发布或者撤回内容，也能叫停研究部的实验。审查记录常常只有一句“不建议”，原因那栏空着。',
    ],
    duties: [
      '研究部的实验方案、准备公开的文章，先交到伦理部作人道性审查。',
      '受理当事人、家属和读者提出的删除或更正请求。',
      '对美化、猎奇、带诱导性的写法提修改意见，并盯着改完。',
      '再出现《恢复术》这类争议时牵头复核，公开结论；不公开的，要写明为什么不公开。',
    ],
    notices: [
      { code: 'Q-01', text: '实验记录里要引用当事人原话，先核对同意书上的措辞。' },
      { code: 'Q-02', text: '当事人撤回同意，相关段落尽快下架。原始档案留不留，伦理部和编辑组一起定。' },
      { code: 'Q-03', text: '伦理意见只对当次审查有效；实验条件变了，要重新交一遍。' },
    ],
    related: [
      { kind: 'entry', id: 'e-huifushu', label: 'E-05 恢复术' },
      { kind: 'entry', id: 'e-jianhai', label: 'E-07 减害' },
      { kind: 'fragment', id: 'f25', label: 'F-25 来得及' },
    ],
  },
  {
    id: 'memetics',
    code: 'D-03',
    name: '模因部',
    tagline: '盯住那些会自己长脚跑的词。',
    summary: '防止 OD 扩散，也防止 OD 被污名化。主要工作是尽量降低它在公众面前的暴露。',
    icon: '/media/departments/memetics.png',
    tone: 'lime',
    clearance: '内部 · 舆情与语义监测',
    status: '运作中 · 轮值',
    office: '监测席两名；外勤不署名',
    overview: [
      '模因部管两件事：别让 OD 扩散，也别让 OD 变成笑柄或怪物。黑话、梗、截图、缩写，还有看着人畜无害的“经验帖”，都可能带着东西跑。',
      '他们做的事情很杂。拆高风险关键词，改掉容易被截出去单独引用的句子，盯着站外转载，在搜索和推荐里降噪。能上技术手段就上技术手段，尽量少惊动当事人。',
      '污名化这件事，部门里没人觉得是小事。被当成笑话或标本的人只会躲得更深，真风险也就跟着沉下去。两项目标有时候会打架。保人还是保词？内部排过序：先保具体的人，再谈词。',
    ],
    duties: [
      '监测跟 OD 有关的黑话、概念、截图和二次传播。',
      '压缩高风险内容在公众视野里的露面，拦下被掐头去尾的搬运。',
      '处理对 OD 群体的污名化表达，把猎奇叙事改回去。',
      '翻译部那边遇到跨语言的误译和贴标签，模因部一起看。',
    ],
    notices: [
      { code: 'M-01', text: '监测记录只能用于降噪和保护，不能拿来给居民建档。' },
      { code: 'M-02', text: '引用站内内容别截掉上下文。看到搬运，报给模因部登记。' },
      { code: 'M-03', text: '降噪记录每月清理一次；删掉的内容只留编号，不留原文。' },
    ],
    related: [
      { kind: 'entry', id: 'e-od', label: 'E-15 od' },
      { kind: 'entry', id: 'e-bukuosan', label: 'E-06 od 不扩散' },
      { kind: 'entry', id: 'e-gaoyuan', label: 'E-01 高原' },
      { kind: 'entry', id: 'e-yuhui', label: 'E-02 余晖' },
    ],
  },
  {
    id: 'review',
    code: 'D-05',
    name: '审核部',
    tagline: '先审查，再谈能不能留下。',
    summary: '审核居民的申请，确认申请人符合高原的标准。',
    icon: '/media/departments/review.png',
    tone: 'dim',
    clearance: '内部 · 申请与名录',
    status: '运作中 · 常驻',
    office: '审核席轮值；居民申请双人复核',
    overview: [
      '审核部负责审核居民申请。高原不是谁都能进，申请的人得先证明自己明白这里的规矩，也明白看到这些内容之后可能会怎样。',
      '他们只判断申请符不符合标准，不替申请人做“要不要留下”的决定。基本条件、有没有读完站内说明、能不能守住不对外说的部分，都在审查范围内。',
      '申请记录和没通过的原因，只有审核部和申请人本人能看。回执上的拒信通常很短：“不符合当前标准”。至于是哪一条没过，往往不写。',
    ],
    duties: [
      '收申请、登记，核对材料和基本条件。',
      '按现行标准做初审和复核，给出通过、退回或暂缓。',
      '维护居民名录和状态变更，处理资格复核。',
      '碰上牵涉安全或伦理争议的申请，转给伦理部或紧急委员会。',
    ],
    notices: [
      { code: 'A-01', text: '按申请页面当时公布的标准审，不往回追溯。' },
      { code: 'A-02', text: '没通过的，状态更新后可以再申请。材料造假的不再受理。' },
      { code: 'A-03', text: '审核部不解释未公开内容怎么获取，也不处理跟申请无关的私下交涉。' },
    ],
    related: [
      { kind: 'entry', id: 'e-gaoyuan', label: 'E-01 高原' },
      { kind: 'fragment', id: 'f14', label: 'F-14 好友申请' },
    ],
  },
  {
    id: 'tech',
    code: 'D-06',
    name: '技术部',
    tagline: '站点别挂，顺手做点视频和画。',
    summary: '维护站点安全。有空的时候也负责做视频和画画。',
    icon: '/media/departments/tech.png',
    tone: 'cyan',
    clearance: '内部 · 系统与设施',
    status: '运作中 · 随叫随到',
    office: '值班工程师一名；空闲时接美术单',
    overview: [
      '技术部维护站点安全：服务器、访问权限、备份、漏洞修复、页面渲染、故障恢复，都归他们。站点半夜打不开，通常只剩技术部的值班灯亮着。',
      '系统之外，他们也做视频和绘画。部门徽记、栏目图、像素插画、把图片里写坏的字修掉，还有别的部门说不清该找谁做的视觉材料，最后常落到技术部桌上。',
      '优先级很朴素：站点先活着，再谈好看。两样同时出问题就先重启；重启不管用，再改图。',
    ],
    duties: [
      '维护站点安全、访问权限、备份和故障恢复。',
      '维护页面渲染、字体和配图，修掉明显的图片错误。',
      '制作站点需要的视频、动效和绘画素材。',
      '其他部门要核查站外转载或镜像站，技术部提供技术支持。',
    ],
    notices: [
      { code: 'T-01', text: '系统变更要留回滚方案。紧急修复来不及写的，事后补说明。' },
      { code: 'T-02', text: '对外发布的图片不得带未授权的个人信息，也不许残留没修掉的乱码字。' },
      { code: 'T-03', text: '居民申请归审核部，译稿归翻译部。技术部不代收。' },
    ],
    related: [
      { kind: 'fragment', id: 'f08', label: 'F-08 柳岸' },
      { kind: 'fragment', id: 'f21', label: 'F-21 虫子' },
    ],
  },
  {
    id: 'translation',
    code: 'D-07',
    name: '翻译部',
    tagline: '把外面的话搬进来，注明从哪搬的。',
    summary: '翻译外部站点的英文文章和报告，统一术语，标明出处。',
    icon: '/media/departments/translation.png',
    tone: 'dim',
    clearance: '公开来源 · 内部校对',
    status: '运作中 · 兼职译审',
    office: '译稿由轮值译审复核，署名可用笔名',
    overview: [
      '翻译部负责把外部站点的英文文章和报告译成中文，内容多与药物、减害、心理健康和网络社群有关。',
      '他们不做逐字搬运。每篇译稿都要写清原文标题、来源和发布时间；哪些是原作者的观点，哪些是站点补的说明，也分开标。术语拿不准、有删节、可能有误译的地方，会留在译稿末尾。',
      '高风险材料要和伦理部、模因部一起过。伦理部看内容会不会美化伤害，模因部看搬进来会不会扩大污名和暴露。译稿末尾会分开列清楚：哪些是原文，哪些是站点补的。',
    ],
    duties: [
      '筛选并翻译外部站点的英文文章、报告和公开声明。',
      '统一药品名、理论术语和黑话的译法，没定下来的译名登记备查。',
      '标原文出处、删节说明和译者注。',
      '高风险或敏感译稿送伦理部、模因部会签。',
    ],
    notices: [
      { code: 'L-01', text: '译文保留原文出处和链接。原链接打不开，要注明最后一次访问的时间。' },
      { code: 'L-02', text: '外部作者的观点不要改写成站点立场。' },
      { code: 'L-03', text: '药品全名和缩写按站内术语表来，不自己造别名。' },
    ],
    related: [
      { kind: 'entry', id: 'e-psychopathology', label: '精神病理学' },
      { kind: 'entry', id: 'e-cbt', label: '认知行为疗法' },
      { kind: 'entry', id: 'e-pharmacokinetics', label: '药代动力学' },
    ],
  },
  {
    id: 'research',
    code: 'D-08',
    name: '研究部',
    tagline: '整理药品、实验和口述。',
    summary: '研究药品，也做实验。涉及人的实验要先过伦理部。',
    icon: '/media/departments/research.png',
    tone: 'lime',
    clearance: '内部 · 实验与资料',
    status: '运作中 · 伦理部核查后运转',
    office: '课题组轮值；实验负责人要在伦理部备案',
    overview: [
      '研究部研究药品，也做实验。药理学、主观效应、口述史这些材料由他们整理，站内词条能查到出处的部分，多半经他们校过。',
      '方法上以观察、访谈、文献核对和小规模实验为主。只要实验涉及人，方案就得先交伦理部，写清目的、参与者、退出方式和数据怎么处理。没过审查，不能挂研究部的名。',
      '研究部看重能核对的说法。结论写得慢，删改也慢，一份实验摘要常在组里转好几轮才公开。没通过审查的方案，通常连编号都拿不到。',
    ],
    duties: [
      '整理药物作用机制、主观效应描述和已有研究资料。',
      '做伦理部批准的实验与访谈，记录样本和局限。',
      '校对药物词条里的事实和术语，拿不准的地方标出来。',
      '把研究结论写成公开摘要，交给编辑组。',
    ],
    notices: [
      { code: 'R-01', text: '实验方案如果只写预期结果，伦理部会直接退回。' },
      { code: 'R-02', text: '口述史和个体体验不能当成普遍规律。引用时保留来源，也保留反例。' },
      { code: 'R-03', text: '标题带“教程”“配方”的稿子，转研究部和伦理部联合复审。' },
    ],
    related: [
      { kind: 'entry', id: 'e-dxm', label: '右美沙芬' },
      { kind: 'entry', id: 'e-amantadine', label: '金刚烷胺' },
      { kind: 'entry', id: 'e-pharmacokinetics', label: '药代动力学' },
      { kind: 'fragment', id: 'f11', label: 'F-11 复刻' },
    ],
  },
  {
    id: 'emergency',
    code: 'D-09',
    name: '紧急委员会',
    tagline: '平时没人，出事才被叫醒。',
    summary: '只在高原紧急时工作：高原乱了，或者站点内部矛盾到了没法调和的地步。',
    icon: '/media/departments/emergency.png',
    tone: 'red',
    clearance: '临时 · 全站处置',
    status: '休眠 / 仅紧急时召集',
    office: '平时无人值守；成员名单不公开',
    overview: [
      '紧急委员会平时不运转。高原陷入混乱、站点内部出现没法调和的矛盾、关键档案或人员受到即时威胁，或者其他部门按常规流程处理不了，才会召集他们。',
      '没有固定办公室，也不管日常申请和投稿。召集要满足条件并留下记录；事情一结束，被叫醒的人就回原部门。',
      '它能做的决定有：临时关站、冻结条目、暂停某个部门的权限、要求几个部门联合处置，以及把解决不了的矛盾先封存。开会时很少有人先开口。记录里往往只剩决定，没有讨论。',
    ],
    duties: [
      '高原混乱或站点内部矛盾不可调和时，响应召集。',
      '决定临时关闭、冻结、暂停权限和跨部门联合处置。',
      '记录处置过程，事后把说明交给编辑组和伦理部。',
      '事情结束就解散这一次的临时机制，不留常设权力。',
    ],
    notices: [
      { code: 'X-01', text: '只在召集条件下运作。日常事务找对应部门。' },
      { code: 'X-02', text: '紧急决定到下一次复核前有效，最长七天，到期自动失效。' },
      { code: 'X-03', text: '成员散会后交回临时权限，不得再以委员会名义发通知。' },
    ],
    related: [
      { kind: 'fragment', id: 'f27', label: 'F-27 逃离高原' },
      { kind: 'entry', id: 'e-bukuosan', label: 'E-06 od 不扩散' },
    ],
  },

]

export function getDepartment(id: string | undefined): Department | undefined {
  if (!id) return undefined
  return DEPARTMENTS.find((d) => d.id === id)
}
