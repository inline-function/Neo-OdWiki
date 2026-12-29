import { AccessBadge } from './accessUi'
import { INTRO_ACCESS } from './access'
import { t } from './i18n'
import { useProgress } from './store'
import { PageHead } from './ui'

export type IntroBlock =
  | { kind: 'p'; text: string }
  | { kind: 'sec'; text: string }
  | { kind: 'quote'; text: string; cite?: string }

export interface IntroCopy {
  lead: string
  blocks: IntroBlock[]
}

const COPY: Record<'zh' | 'en', IntroCopy> = {
  zh: {
    lead: '你到了。',
    blocks: [
      {
        kind: 'p',
        text: '这里是高原的档案站。高原是 od 圈子对自己的叫法，圈里人管自己叫「高原居民」——把危险说成海拔，把硬扛说成呼吸。站里有碎片、词条和人物：碎片按时间记发生过什么，词条解释词和药，人物靠证词、聊天记录和旁人的回忆拼出来。',
      },
      {
        kind: 'p',
        text: '不过这个站真正想弄明白的，是两样东西：精神药理学和精神分析。前者看药进了身体和脑子之后做了什么，后者看人为什么会停在一个症状里，停到连自己都看不出来。这两样东西，差不多就是本站的底子。',
      },
      {
        kind: 'quote',
        text: '患者具有知情权。你们应该知道的都在这里了。',
        cite: '后藤 ·《Overdose 引论》后记',
      },
      { kind: 'sec', text: '精神药理学' },
      {
        kind: 'p',
        text: '很多药吃下去，干活的不一定是它自己。右美沙芬是典型：它本身不主要干活，得先在肝里变成别的东西才起效。药到了脑子里，靠的是神经递质和受体：神经递质是钥匙，受体是锁；激动是把锁打开，拮抗是塞一把不配的钥匙堵住锁眼。主作用和副作用也是人分的，换个场景就换身份——喹硫平的「困」，拿来治躁狂时是副作用，拿来治失眠时就成了主作用。阿托品在手术里是肌松药，过了量就是神经毒药。药还是那颗药，变的是分量、场合和谁在吃它。',
      },
      {
        kind: 'p',
        text: '解离就是一类拮抗。谷氨酸主要激动两个受体，NMDA 和 AMPA；NMDA 负责把「感受到的感知」传到「思考到的认知」。它被堵住以后，感知传不过去，认知跟着减速，这就是解离——感知像肉体，认知像灵魂，两者脱了节。俗称是「灵魂出窍」；重了会走到「自我死亡」，像自己已经死了一样。睡眠据信也是一种高度选择性的解离。常见的解离剂有五样：右美沙芬、金刚烷胺、美金刚、氯胺酮、PCP；右美沙芬是里面最像家常药的那一个。',
      },
      {
        kind: 'p',
        text: '右美沙芬在医院里是止咳药，在别处是解离剂。外面讲它的危害，多半盯着肝肾；专题里把话先说在前面：右美沙芬的生理杀伤力不高，心理杀伤力极高。它先把感知、认知、判断力一起往下拽，再改你看事情的方式——原来觉得「大量吞药不合理」的人，在解离里把这件事重新学了一遍，学成「合理」。有一句话说得很重：「你觉得没有问题，那是因为你的认知已经被重塑过了。」更麻烦的是，它让人连「这里有问题」都感觉不到。专题里还有一组排比：危害是损害服药者，更危害的是让服药者认知不到自己正在被损害，最危害的是让服药者误以为危害才是正常的。成瘾也是这套：控制服药者，更成瘾的是让他认知不到自己正被控制，最成瘾的是让他误以为控制才是正常的。于是成了一个死循环——因为 od 而认知不到危害，因为认知不到危害而继续 od，因为继续 od 而……',
      },
      {
        kind: 'p',
        text: '所以「右美不成瘾」是一句太轻的话。成瘾不是开关，是一张要分开打分的表：停了之后身体会不会出事（躯体依赖）、同样的量会不会越来越不够（耐受性）、有多想要（强化效价）、戒了之后还会不会回来（复吸率）。法律按名单办事，列进目录就当它是成瘾性物质；药理学不这么打——致幻蘑菇的耐受快得几乎没法连着吃，却和海洛因在同一个管制级别上。右美沙芬在躯体依赖那一格得分不高，可在想要、回来、认知被改写这几格上得分极高。有人把这叫依赖，有人叫它心理成瘾性极高；说的是同一件事。拿「身体戒不戒得掉」替它作保，正好会漏掉它最狠的那部分。',
      },
      {
        kind: 'p',
        text: '解离的反面叫反解离：解离是 NMDA 被拮抗，反解离是把它激动起来。有人打了个比方——激动 NMDA 是踩油门，拮抗是挂停车档；油门踩过头，发动机会过劳烧掉，那是兴奋性毒性，比挂停车档更不可逆。解离让人焦虑，是因为让人不知道焦虑从哪里来，像一直有看不见的人在打自己；反解离让人焦虑，是因为让人看见「怎么有这么多人在打自己」。',
      },
      { kind: 'sec', text: '精神分析' },
      {
        kind: 'p',
        text: '《恢复术》里有一句：「一个症状甚至可以不指向一个疾病，但绝对会指向着一个病因。」病因要么来自过往的记忆，要么来自自身的想象。它把心理活动分成三层：意识是此刻正在想的东西；前意识不在当前思绪里，但一回想就能想起来；潜意识里的东西想不起来，也察觉不到。比如一道题摆在面前：你在想怎么解，这是意识；你想起上次也做过类似的题，这是前意识；而过去的某次挫败可能已经让你在潜意识里先抵触起来——你只觉得「这题好烦」，不知道烦从哪里来。无意识里存着的过去结成情结；有了坏影响的情结成了病因，病因生出疾病，疾病显出症状。',
      },
      {
        kind: 'p',
        text: '所以症状不只是坏掉的部分；它常常是潜意识里挑出来的解决办法。恢复术举过一个例子：一个人在社会交往里屡屡碰壁，后来变成不敢出门。这个恐惧确实让他痛苦，但也在替他挡住继续受伤的可能——不出门，就不会再被拒绝、被羞辱。他在症状里得到了一点好处，代价是把门也关上了。只压症状、不碰病因，它可能换个样子回来，或者往更深处走，比如人格解体。',
      },
      {
        kind: 'p',
        text: '《恢复术》里还抄了一个老案例：一位女士总是不由自主地从自己的房间跑到隔壁，站在餐桌旁按铃把女仆叫来，又无缘无故把她挥走，然后跑回去。她不知道为什么要这样做。后来才发现，她是在重演新婚之夜的尴尬——把丈夫倒在床单上的那块红墨水渍，一遍遍摆回「正确的位置」。症状替她说出了一个她自己都不知道的愿望。',
      },
      {
        kind: 'p',
        text: '所以只问「这是心理的还是生理的」不够。抑郁可以先分两刀：外来的还是内里的，心理的还是生理的——事故、药物或缺乏运动、观念或想法、先天缺陷，各占一格。老一辈常说「多跑跑步就好了」，跑步确实可能帮到生理性的抑郁，对心理性的却没有用；药也是，能帮一部分忙，替不了心理那部分。人格解体、躁狂，也可以用同一张表来分。',
      },
      {
        kind: 'p',
        text: '焦虑也分三种。街上有条没拴绳的大狗走过来，你心里一紧，这是现实性焦虑；路上捡到钱包，怕自己昧下，这是道德性焦虑；走进一条街，忽然莫名其妙地心慌，只因为第一段感情是在这儿结束的——那是神经症性焦虑。前两种有用；第三种最缠人，但它也指向某个还没处理的旧事。解离能暂时把前两种麻掉，却让第三种更难找到来源。解离本身还是一种保护：遇到承受不了的东西时，人会自然解离；解离剂也能造出同样的东西。它一开始替人挡痛，习惯了就变成人格解体——越感觉不到病因，越无从解决，越继续解离。反解离会让人重新感到焦虑，但至少看得见它从哪里来；对有力气的人是解决的开始，对没力气的人是一种虐待。',
      },
      {
        kind: 'p',
        text: '《恢复术》的脚注里自己承认过：这套说法偏向精神分析，有不少跳步，有些判断也粗糙。但「症状指向病因」这条线，值得先记住。',
      },
      {
        kind: 'p',
        text: '本站按这两条线记东西：药品词条写药理、效果、代价和还不知道的地方，不写教程，不写配方，不回答从哪儿能弄到；人物和碎片靠证词、聊天记录和旁人的回忆，不替谁立传，也不替谁定罪。本站不卖药，也不替谁决定要不要碰；读完怎么想，是你的事。',
      },
      { kind: 'sec', text: '访问等级' },
      {
        kind: 'p',
        text: 'Alpha · 访客可见：不用任何身份就能打开的页面。公开说明、公告、新闻与学科引论在这里，也是搜索唯一会收录的层级。',
      },
      {
        kind: 'p',
        text: 'Beta · 居民可见：通过审核的高原居民才能看到。药品、主观效应、多数文章与部门页都在这一层。',
      },
      {
        kind: 'p',
        text: 'Gamma · 站务可见：只给八个部门的站务人员看，并按部门与须知原则调阅；不在部门的居民看不到。站内研究资料与几篇高危文章收在这里。',
      },
      {
        kind: 'p',
        text: 'Delta · 核心人员可见：只有编辑组和伦理部能看。核心档案、原始记录与被封存的事件放在这里。',
      },
      {
        kind: 'p',
        text: 'Epsilon · 紧急委员会可见：只对召集期间的紧急委员会开放。闭会后权限交回，相关页面重新封存。',
      },
    ],
  },
  en: {
    lead: 'You have arrived.',
    blocks: [
      {
        kind: 'p',
        text: 'This is the Plateau’s archive. The Plateau is what the od scene calls itself; the people in it call themselves Plateau residents—calling danger altitude, calling gritting your teeth breathing. The site holds shards, entries, and people: shards record what happened in order of time; entries explain words and drugs; people are pieced together from testimony, chat logs, and what others remember.',
      },
      {
        kind: 'p',
        text: 'What this site is really trying to get at, though, is two things: psychopharmacology and psychoanalysis. The first looks at what a drug does once it is in the body and the brain; the second looks at why a person gets stuck in a symptom, stuck so deep they cannot see it themselves. Those two things are most of what this site is built on.',
      },
      {
        kind: 'quote',
        text: 'Patients have a right to know. Everything you should know is here.',
        cite: 'Goto · afterword to the Introduction',
      },
      { kind: 'sec', text: 'Psychopharmacology' },
      {
        kind: 'p',
        text: 'Plenty of drugs do not do the work themselves. Dextromethorphan is the usual example: it does not do much on its own; the liver has to turn it into something else first. Once a drug reaches the brain, it works through neurotransmitters and receptors: the neurotransmitter is the key, the receptor is the lock; agonism turns the lock, antagonism shoves a wrong key into the keyhole. Main effect and side effect are sorted by hand, and they switch places depending on what you are doing—quetiapine’s drowsiness is a side effect when treating mania, and the main event when treating insomnia. Atropine is a muscle relaxant in surgery and a nerve poison past the line. Same drug; what changes is how much, where, and who is taking it.',
      },
      {
        kind: 'p',
        text: 'Dissociation is a kind of antagonism. Glutamate acts mainly on two receptors, NMDA and AMPA; NMDA is what carries what you perceive over to what you think about it. Block it and perception cannot get through; cognition slows down with it. That is dissociation—perception is the body, cognition is the soul, and the two come apart. The common name for it is “the soul leaving the body”; push it further and you get ego death, feeling as if you have already died. Sleep is believed to be a highly selective form of dissociation too. The five common dissociatives are dextromethorphan, amantadine, memantine, ketamine, and PCP; dextromethorphan is the one that looks most like an ordinary household medicine.',
      },
      {
        kind: 'p',
        text: 'In a hospital dextromethorphan is a cough medicine; elsewhere it is a dissociative. When people outside talk about its harm, they usually stare at the liver and kidneys; the dossier says it upfront: dextromethorphan’s physical lethality is low, its psychological lethality is extremely high. It drags perception, cognition, and judgment down together, then changes how you see things—someone who once thought “taking a pile of pills makes no sense” relearns the whole thing under dissociation and learns it as “makes sense.” One line puts it hard: “You think there’s no problem because your cognition has already been remodeled.” Worse, it leaves you unable to feel that “there is a problem here.” The dossier has a set of parallel lines too: harm is hurting the one who takes it; worse harm is making them unable to perceive they are being hurt; the worst harm is making them believe the harm is normal. Addiction runs the same way: controlling the one who takes it; worse addiction makes them unable to perceive they are being controlled; the worst makes them believe the control is normal. So it becomes a loop—unable to perceive the harm because of od, continuing od because they cannot perceive the harm, continuing od and…',
      },
      {
        kind: 'p',
        text: 'So “dextromethorphan isn’t addictive” is a sentence that weighs too little. Addiction is not a switch; it is a table scored in separate columns: whether the body breaks down when you stop (physical dependence), whether the same amount keeps being enough (tolerance), how much you want it (reinforcing efficacy), and whether it comes back after you quit (relapse rate). The law goes by a list: put it in the schedule and it counts as an addictive substance—pharmacology does not work that way; psilocybin mushrooms build tolerance so fast you can barely take them two days running, and they sit in the same control tier as heroin. Dextromethorphan scores low in the physical-dependence column, and extremely high in the wanting, coming-back, and cognition-rewritten columns. Some call that dependence, some call it extremely high psychological addictiveness; they mean the same thing. Using “your body can quit it” to vouch for it misses exactly the part that cuts deepest.',
      },
      {
        kind: 'p',
        text: 'The opposite of dissociation is called anti-dissociation: dissociation is NMDA blocked; anti-dissociation is NMDA turned up. Someone put it this way—turning NMDA up is stepping on the gas, blocking it is putting the car in park; hold the gas too long and the engine burns out from overwork. That is excitotoxicity, harder to undo than parking the car. Dissociation makes you anxious because it hides where the anxiety comes from, like invisible people hitting you all the time; anti-dissociation makes you anxious because you can finally see “why are so many people hitting me.”',
      },
      { kind: 'sec', text: 'Psychoanalysis' },
      {
        kind: 'p',
        text: 'Recovery Techniques puts one line early: “A symptom may not even point to an illness, but it absolutely points to a cause.” The cause comes either from past memory or from one’s own imagination. It splits mental life into three layers: consciousness is what you are thinking right now; the preconscious is not in your current thoughts but can be recalled at once; the unconscious cannot be recalled or noticed directly. A question is put in front of you: you are working out how to solve it—consciousness; you remember doing a similar one last time—preconscious; and some past defeat may already have set you against it in the unconscious—you only feel “this question is annoying” without knowing where the annoyance comes from. What the unconscious keeps of the past knots into complexes; a complex with bad effects becomes a cause; the cause gives rise to illness; illness shows as symptoms.',
      },
      {
        kind: 'p',
        text: 'So a symptom is not only the broken part; it is often a solution the unconscious picked out. Recovery Techniques gives an example: a person keeps hitting the wall in social situations and ends up unable to leave the house. The fear genuinely hurts him, but it is also blocking the chance of being hurt again—stay inside and you cannot be rejected or humiliated. He gets something out of the symptom; the price is that the door is shut too. Press the symptom down without touching the cause, and it may come back in another shape, or go deeper, into something like depersonalization.',
      },
      {
        kind: 'p',
        text: 'Recovery Techniques also copies out an old case: a woman cannot help running from her own room into the next, standing by the dining table to ring for the maid, sending the maid away for no reason, and running back. She does not know why she does it. Only later does it come out: she is re-enacting the embarrassment of her wedding night—putting the red ink stain her husband spilled on the sheet back in “the right place,” over and over. The symptom speaks a wish she herself does not know she has.',
      },
      {
        kind: 'p',
        text: 'So asking only “is this psychological or physiological” is not enough. Depression can be cut two ways first: external or internal, psychological or physiological—an accident, drugs or lack of exercise, a belief or a thought, a congenital defect; each takes a square. Older people like to say “just go for a run and it will pass.” Running may indeed help physiological depression; it does nothing for psychological depression. Drugs are the same: they can help part of it, and cannot take the place of the psychological part. Depersonalization and mania can go on the same table.',
      },
      {
        kind: 'p',
        text: 'Anxiety comes in three kinds. A big dog off its leash comes down the street and your chest tightens—realistic anxiety. You find a wallet on the road and fear you might keep it—moral anxiety. You walk down a street and feel vaguely panicked for no reason, only because your first relationship ended here—that is neurotic anxiety. The first two are useful; the third is the one that keeps nagging, but it also points to some old thing not yet dealt with. Dissociation can numb the first two for a while, and makes the third even harder to trace. Dissociation is also a protection in itself: when something is too much to bear, a person dissociates naturally; dissociatives can produce the same thing. It blocks the pain at first; once that becomes the habit, it turns into depersonalization—the less you can feel the cause, the less you can solve it, the more you keep dissociating. Anti-dissociation makes you feel anxious again, but at least you can see where it comes from; for someone with strength it is where solving starts, for someone without it, it is a kind of abuse.',
      },
      {
        kind: 'p',
        text: 'The footnotes of Recovery Techniques admit it themselves: this line leans toward psychoanalysis, takes plenty of leaps, and some of its judgments are rough. But the thread—“a symptom points to a cause”—is worth keeping first.',
      },
      {
        kind: 'p',
        text: 'This site keeps things along those two lines: drug entries record pharmacology, effects, costs, and what is still unknown; no tutorials, no recipes, no answering where to get anything. People and shards stand on testimony, chat logs, and what others remember; nobody gets a hagiography, nobody gets convicted. This site does not sell drugs, and does not decide for anyone whether to touch any of it; what you think after reading is your business.',
      },
      { kind: 'sec', text: 'Access Levels' },
      {
        kind: 'p',
        text: 'Alpha · Visible to visitors: pages anyone can open without any identity. Public instructions, notices, news and discipline primers live here, and it is the only tier search will index.',
      },
      {
        kind: 'p',
        text: 'Beta · Visible to residents: only Plateau residents who have passed review can see these. Drug entries, subjective effects, most articles and department pages sit on this tier.',
      },
      {
        kind: 'p',
        text: 'Gamma · Visible to site staff: only staff in the eight departments, under departmental scope and need-to-know; residents outside the departments cannot see them. Internal research notes and several high-risk articles are kept here.',
      },
      {
        kind: 'p',
        text: 'Delta · Visible to core personnel: only the Editorial Group and Ethics Department. Core files, raw records and sealed incidents live here.',
      },
      {
        kind: 'p',
        text: 'Epsilon · Visible to the Emergency Committee: open only to the Emergency Committee while convened. When it adjourns, permissions are returned and the pages are sealed again.',
      },
    ],
  },
}

export function getIntroCopy(locale: 'zh' | 'en'): IntroCopy {
  return COPY[locale]
}

export function IntroPage() {
  const progress = useProgress()
  const c = getIntroCopy(progress.locale === 'en' ? 'en' : 'zh')

  return (
    <div className="reader">
      <PageHead kicker={t('简介')} title={t('关于本站')} right={<AccessBadge level={INTRO_ACCESS} />} />
      <div className="reader-layout reader-layout-wide">
        <article className="paper intro-paper">
          <span className="paper-stamp">{t('简介')}</span>
          <p className="reader-lead">{c.lead}</p>
          {c.blocks.map((b, i) => {
            if (b.kind === 'sec') {
              return (
                <h2 key={i} className="intro-sec">
                  {b.text}
                </h2>
              )
            }
            if (b.kind === 'quote') {
              return (
                <blockquote key={i} className="intro-credo">
                  {b.text}
                  {b.cite && <cite>{b.cite}</cite>}
                </blockquote>
              )
            }
            return <p key={i}>{b.text}</p>
          })}
        </article>
      </div>
    </div>
  )
}
