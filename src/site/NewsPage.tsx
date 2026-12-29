import { AccessBadge, AccessBlocked } from './accessUi'
import { canAccess, NEWS_ACCESS } from './access'
import { t } from './i18n'
import { useProgress } from './store'

export interface NewsCopy {
  date: string
  title: string
  lead: string
  body: string[]
}

export type NewsKey = 'video' | 'vote' | 'scheduling'

const NEWS_PATHS: Record<NewsKey, string> = {
  video: '2026-04-10',
  vote: '2026-12-20',
  scheduling: '2024-05-07',
}

const NEWS: Record<NewsKey, Record<'zh' | 'en', NewsCopy>> = {
  video: {
    zh: {
      date: '2026.04.10',
      title: '禁毒视频点名「境外 OD 教程网」',
      lead: '一条发在 B 站上的禁毒视频，让圈里先炸了。恐慌比视频本身跑得还快，互相指责紧跟着就来了。',
      body: [
        '2026 年 4 月 10 日，广州禁毒发了一条视频，提到“出现在境外网上的 OD 教程网”。画面里只有几页截图，没链接，也没名字。',
        '消息传进圈里，比视频跑得还快。有人连夜删帖、改名、退群，把相册和收藏翻了个底朝天；也有人在群里指着别人问：是谁把东西搬到墙外去的。',
        '指责滚得很快。旧账被翻出来，身边的人一个个被指成”内鬼”，有人干脆把自己的资料全撤了。谁都没证据，但谁都想先证明不是自己。',
        '争吵还没停，模因部先动了。它把这事记作一次公众曝光：视频发在 B 站，看的人大多不懂圈里的称呼，也分不清是哪个站，最后只记得”OD 教程网”几个字。',
        '当天，模因部把相关关键词从公开索引里拆掉，被截走的页面和搬运内容列进监测名单，又通知翻译部，先停掉同一批外站段落。技术手段优先——能安静降噪，就不用吵。',
        '做完技术上的事，模因部又转回去处理人。它在几个群里放了同一句话：先别互相指认，也别急着自证；截图能删就删，链接能撤就撤；这次只做降噪，不建档，不追责。视频不是冲这里某一个人来的，不用谁出来认领。',
        '有人不信，追着问会不会被交出去。模因部只回：监测记录只用于降噪和保护，不对居民建档；删掉的东西只留编号，不留原文。随后几个原本吵得最凶的群，被管理员改成了全员禁言。',
        '模因部还单独找了几个最慌的人，让他们先把手机里的公开转发清掉，把头像和昵称换回日常的，再去睡觉。没有讲大道理，也没要求谁“勇敢面对”。先让人停下来，比解释为什么被拍更重要。',
        '它也盯着另一头：视频如果被剪成猎奇段子，圈里人只会藏得更深。被骂两句不算什么。被当成怪物后，再也没人敢开口求助，那才是真麻烦。所以那天模因部重复最多的话就一句：别转载，别玩梗，也别跑到视频底下吵。',
        '到晚上，圈里慢慢安静下来。恐慌还在，互相指责也还有人记着；但至少没人被推到台前，也没人再拿真名去问“是不是你”。',
        '对高原来说，被圈外人看见，比被圈内人骂更难处理。模因部能做的，也就是让这次被看见的代价先落在词上，别落在人身上。',
      ],
    },
    en: {
      date: '2026.04.10',
      title: 'Anti-Drug Video Names an "Overseas OD Tutorial Site"',
      lead: 'A video on Bilibili put the scene into a panic first. Fear moved faster than the video, and mutual blame came right behind it.',
      body: [
        'On April 10, 2026, Guangzhou anti-drug authorities posted a video about an "OD tutorial site on the overseas internet." It showed a few pages of screenshots. No link, no name.',
        'Word got into the scene before the video did. People stayed up deleting posts, changing handles, leaving groups, digging through galleries and saved lists. Others opened group chats and started asking who moved stuff off-platform. Someone had to be the reason.',
        'Blame spread fast. Old fights came back up. People started calling the person next to them a "leak," and some tore down their profiles piece by piece. Nobody had proof. Everyone just wanted to get in first with "it wasn’t me."',
        'Before the argument could settle, Memetics moved. The department logged the video as a public-exposure incident: it was on Bilibili, where most viewers don’t know the scene’s names and can’t tell one site from another. All they’d remember was "OD tutorial site."',
        'That day, Memetics pulled the related keywords from public indexing, put the cropped screenshots and reposts on a watch list, and asked Translation to hold the same batch of external passages. Technical fixes first. If the noise can be cut quietly, nobody needs to argue.',
        'Then it turned back to the people. In several group chats it posted the same short message: stop blaming each other. Don’t rush to prove your innocence. Delete the screenshots if you can, pull the links if you can. This is noise reduction only — no profiles, no names, no blame. The video wasn’t aimed at any one person here. Nobody has to step up and claim it.',
        'Some didn’t believe it and kept asking if they’d be handed over. Memetics gave the same answer: monitoring records are for noise reduction and protection, never for profiling residents. Deleted items keep a number, not the text. A few of the loudest groups were restricted or silenced by their admins that night.',
        'Memetics also went to the most frightened people one by one and told them to clear public reposts, switch avatars and handles back to something ordinary, and go to sleep. No lectures. Nobody was asked to "face it bravely." Getting someone to stop shaking mattered more than explaining why they got filmed.',
        'It kept watching the other end too: if the video got cut into a freak-show clip, people in the scene would just hide deeper. Being cursed at was survivable. Being turned into a monster, then never daring to ask for help again — that was the part that did real damage. So the line Memetics said most that day was short: don’t repost, don’t meme it, don’t go argue under the video.',
        'By evening the scene went quiet. The fear hadn’t left. Some of the accusations were still sitting there. But at least nobody got dragged into the spotlight, and nobody was asking "was it you?" with a real name.',
        'For the Plateau, being seen from outside was harder to handle than being cursed at from inside. All Memetics could do was make the cost land on words this time, instead of on people.',
      ],
    },
  },
  vote: {
    zh: {
      date: '2026.12.20',
      title: '高原投票：逐出',
      lead: 'OD、开车、一篇控诉被警察殴打的长文，最后换来一场一致投票。',
      body: [
        "12 月 20 日，一名高原居民在 OD 后神志不清，把车开上了路。车后来被拦下，没有撞到人。",
        "事情本来该到此为止。可被拦下之后，没过多久，他就在网上发了一篇长文。",
        "长文里，他说自己被警察打了。写得有头有尾：拦车、拉扯、被按在地上，最后他特意补了一句——是六个警察一起动的手。",
        "紧接着他又发了几条别的内容：指名道姓地骂，挂出现场细节，把矛头全对准了拦他的警察。有人劝他删掉，他没删；有人私信问他到底怎么回事，他把聊天记录截出来又发了一遍。",
        "帖子在小范围内传开，圈里有人信，也有人开始皱眉。信的人说，警察又不是没干过这种事；皱眉的人只问了一句：你 OD 到神志不清，把车开上路，差点撞死别人，现在先哭的是你？",
        "公投是模因部发起的。理由写得很直白：要保证这个人不会再影响到高原。帖子被转进投票页，页面上没有配图，也没有小作文，只列了事情经过、他自己发的原文和一张投票结果表；投票挂了大半天。",
        "结果一边倒：一致同意将他逐出高原。",
        "编辑组随后发了一句声明：“请高原居民们 OD 的时候确保不会危害到他人与自己。”",
        "审核部在下面跟了一句：“什么叫六个警察一起来打你？而且你被打完还能拿到手机发小作文哭诉？”",
        "这两句被截下来，在站里转了一整天。有人说编辑组还算客气，审核部根本没打算留脸；也有人说，重点其实在前半句——先危害到了别人，后面那些指控才轮得到讨论。",
        "也有少数人替他说话，觉得就算他做错了，打人如果属实也不能一笔带过。帖子下面很快有人回：那就等有证据再说，先把车钥匙放下。",
        "当天晚上，他的居民资格被撤下，相关帖子和讨论一并封存。账号没有注销，只挂上了“已逐出”的标记。",
        "高原没有再多说什么，只把这件事归进了处理记录。",
      ],
    },
    en: {
      date: '2026.12.20',
      title: 'A Plateau Vote: Expelled',
      lead: 'An OD, a drive, and a long post claiming the police beat him. It ended with a unanimous vote.',
      body: [
        "On December 20, a Plateau resident got behind the wheel while OD’d and out of his head. The car was stopped. Nobody was hit.",
        "That should have been the end of it. Instead, not long after he was stopped, he posted a long essay online.",
        "In the essay he said the police had beaten him. He wrote it scene by scene: the stop, the grabbing, being held down on the ground. Then he added one detail for emphasis — there were six officers at once.",
        "Then came a few more posts: names, details from the scene, all of it aimed at the officers who stopped him. Someone told him to take it down. He didn’t. Someone messaged him asking what really happened, and he screenshotted the chat and posted that too.",
        "The posts made the rounds. Some people believed him. Others started to frown. The believers said it wasn’t like the police had never done that kind of thing. The ones frowning had one question: you were OD’d out of your mind, driving, and you could have killed someone. And the one crying first is you?",
        "Memetics put the posts up for a Plateau vote. The reason was plain: make sure this person doesn’t affect the Plateau again. The poll stayed up most of the day. No pictures, no essay on the page — just the incident, his own posts, and a results table.",
        "The result wasn’t close: unanimous. Expel him.",
        "The Editorial Group put out one line: “Plateau residents, when you OD, make sure you don’t put others or yourselves in danger.”",
        "Review replied underneath: “What do you mean six officers jumped you at once? And after they beat you, you still had your phone to write a whole essay crying about it?”",
        "Screenshots of the two replies went around the site all day. Some said the Editorial Group was being polite enough; Review hadn’t bothered to leave him any face. Others said the point was in the first half — he endangered other people first; the rest of the argument could wait.",
        "A few defended him, arguing that even if he was wrong, a beating couldn’t be waved off if it happened. The replies under the post were quick: then show proof. And put the car keys down first.",
        "By evening his resident status was gone, and the posts and threads were sealed. The account wasn’t deleted; it just got a tag: Expelled.",
        "The Plateau didn’t say much else. It just filed the case under handled.",
      ],
    },
  },
  scheduling: {
    zh: {
      date: '2024.05.07',
      title: '右美沙芬列管',
      lead: '一纸公告把右美沙芬列入了第二类精神药品目录。货架空了，群里的问句从“真的假的”变成了“接下来用什么”。',
      body: [
        '2024 年 5 月 7 日，一纸公告落地：右美沙芬被列入第二类精神药品目录，自 2024 年 7 月 1 日起施行。单方右美沙芬——药店里最常见的止咳成分之一——从那天起，不再是想买就能买到的非处方药。',
        '消息在圈里传开的速度，比公告本身快得多。五月七日下午，很多群还在问“真的假的”；到了晚上，问句已经变成了“之后怎么办”。有人连夜清点药箱，有人开始四处打听，有人把已经很久没联系的人重新翻了出来。',
        '最先动起来的是囤。有人跑了不止一家药店，货架上剩多少就拿多少；有人托外地的朋友帮忙留意；原本安静的群里，一夜之间多出一堆转让和求购的消息，价格一天一个说法。',
        '第二波是找替代。复方愈美片成了离得最近的那个——它除了右美沙芬，还带着愈创木酚甘油醚，对胃肠道刺激更大，体验更差，风险也更高。再往后，普瑞巴林、金刚烷胺、苯海拉明，以及一些名字越来越长的策划药，都被重新拿出来讨论。',
        '也有人不以为意：公告归公告，想用的人总会想办法。可更多人的第一反应不是“换什么”，而是“怎么这么快”。从 2022 年开始，右美沙芬在短视频平台上被一遍遍拍进镜头，越来越多的人知道了它；现在，这扇门被从外面合上了。',
        '5 月 9 日，后藤在自己的账号上说，他在弄一个“右美沙芬不成瘾版”，还晒出了几包中药粉和瓶瓶罐罐。底下有人叫好，有人骂他不要命，也有人只是默默把截图存了下来——那一年，他是高原上最响的那个声音。',
        '再往后看，变化才慢慢显出来。列管之前，右美沙芬是许多人最先碰到的药：便宜、常见、使用记录多，连减害资料都比别的药齐全。列管之后，货架空了，词条下了，可需求没有消失，它只是往更贵、更杂、更难控制的方向流过去。',
        '有减害者后来复盘：禁止一样东西很容易，难的是接住那些已经在用的人。靠它撑过一段时间的人，忽然买不到了，戒断和原来的痛苦一起回来；没有人递给他们别的出口。',
        '右美沙芬不会从记录里消失。它被收进解离剂，也被写进抗抑郁剂；它出现在很多人的病史里，也出现在两年后那份列管名单的注脚里。公告的落款停在 2024 年 5 月 7 日，它带来的连锁反应，却一直拖到了今天。',
        '高原上没有人为这纸公告举行什么仪式。大家只是把消息转进群里，问一句“真的假的”，然后接着过夜。',
      ],
    },
    en: {
      date: '2024.05.07',
      title: 'Dextromethorphan Scheduled',
      lead: 'One notice put dextromethorphan into the Category II psychotropic list. The shelves emptied, and the question in the group chats changed from “is it true” to “what now.”',
      body: [
        'On May 7, 2024, a notice landed: dextromethorphan was placed on the Category II psychotropic list, effective July 1, 2024. Single-ingredient dextromethorphan—one of the most common cough ingredients on pharmacy shelves—would no longer be an over-the-counter medicine anyone could just walk in and buy.',
        'Word got around the scene far faster than the notice did. On the afternoon of May 7, many groups were still asking “is it true”; by evening the question had turned into “what do we do now.” People took stock of their medicine cabinets, started asking around, and dug up contacts they had not spoken to in a long time.',
        'The first move was stockpiling. Some went from pharmacy to pharmacy, taking whatever was left; some asked friends in other cities to keep an eye out; quiet groups filled overnight with offers to sell and requests to buy, prices changing by the day.',
        'The second wave was substitution. Compound guaifenesin tablets were the nearest thing—besides dextromethorphan they carry guaifenesin, harsher on the gut, worse to take, harder to control. Further on, pregabalin, amantadine, diphenhydramine, and a line of research chemicals with longer and longer names all came back into discussion.',
        'Some shrugged: a notice is a notice; people who want to use will find a way. But the first reaction of more people was not “what do we switch to” but “why so fast.” Since 2022, dextromethorphan had been filmed over and over on short-video apps, and more and more people knew it; now the door was shut from the outside.',
        'On May 9, Goto said on his account that he was working on a “non-addictive version of dextromethorphan” and posted a photo of packets of Chinese herbs and bottles. Some cheered; some told him he had a death wish; some quietly saved the screenshot. That year, he was the loudest voice on the Plateau.',
        'Look further out and the change only slowly shows. Before scheduling, dextromethorphan was the first drug many people tried: cheap, common, plenty of use records, even the harm-reduction material more complete than for anything else. After scheduling, the shelves were empty and entries went down, but demand did not vanish; it flowed somewhere more expensive, messier, harder to control.',
        'Harm-reduction people later looked back and said: banning a thing is easy; catching the people already using it is hard. People who had leaned on it to get through a stretch suddenly could not buy it; withdrawal and the old pain came back together, and nobody handed them another exit.',
        'Dextromethorphan will not vanish from the record. It is filed under dissociatives and also written into antidepressants; it appears in many people’s histories, and in the footnotes of the scheduling list two years later. The notice is dated May 7, 2024; the chain it set off is still running today.',
        'Nobody on the Plateau held a ceremony for that notice. They just forwarded it into a group chat, asked “is it true,” and went on with the night.',
      ],
    },
  },
}

function newsKey(id: string | undefined): NewsKey {
  if (id === '2026-12-20' || id === '2026-12-23') return 'vote'
  if (id === '2024-05-07') return 'scheduling'
  return 'video'
}

export function newsTitle(id: string | undefined, locale: 'zh' | 'en'): string {
  return NEWS[newsKey(id)][locale === 'en' ? 'en' : 'zh'].title
}

export function getNewsItems(locale: 'zh' | 'en') {
  return (['video', 'vote', 'scheduling'] as NewsKey[]).map((id) => ({
    id,
    to: `/news/${NEWS_PATHS[id]}`,
    copy: NEWS[id][locale === 'en' ? 'en' : 'zh'],
  }))
}

export function NewsPage({ id }: { id?: string }) {
  const progress = useProgress()
  const key = newsKey(id)
  const c = NEWS[key][progress.locale === 'en' ? 'en' : 'zh']
  const required = NEWS_ACCESS[key]
  const allowed = canAccess(required, progress.accessLevel)

  return (
    <div className="reader">
      <div className="reader-head">
        <nav className="reader-crumb" aria-label={t('面包屑')}>
          <a href="#/home">{t('主页')}</a>
          <span>/</span>
          <span>{t('高原新闻')}</span>
          <span>/</span>
          <span className="mono">{c.date}</span>
        </nav>
        <div className="reader-tags">
          <span className="chip">{t('高原新闻')}</span>
          <span className="chip mono">{c.date}</span>
          <AccessBadge level={required} />
        </div>
        <h1 className="reader-title">{c.title}</h1>
        {allowed && <p className="reader-lead">{c.lead}</p>}
      </div>
      <div className="reader-layout entry-reader-layout">
        <article className="paper">
          <span className="paper-stamp">{t('高原新闻')}</span>
          {allowed ? (
            c.body.map((p, i) => <p key={i}>{p}</p>)
          ) : (
            <AccessBlocked required={required} />
          )}
        </article>
      </div>
    </div>
  )
}
