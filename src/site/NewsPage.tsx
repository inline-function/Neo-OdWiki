import { t } from './i18n'
import { useProgress } from './store'

interface NewsCopy {
  date: string
  title: string
  lead: string
  body: string[]
}

type NewsKey = 'video' | 'vote'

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
}

function newsKey(id: string | undefined): NewsKey {
  return id === '2026-12-20' || id === '2026-12-23' ? 'vote' : 'video'
}

export function newsTitle(id: string | undefined, locale: 'zh' | 'en'): string {
  return NEWS[newsKey(id)][locale === 'en' ? 'en' : 'zh'].title
}

export function NewsPage({ id }: { id?: string }) {
  const progress = useProgress()
  const c = NEWS[newsKey(id)][progress.locale === 'en' ? 'en' : 'zh']

  return (
    <div className="reader">
      <div className="reader-head">
        <nav className="reader-crumb" aria-label={t('面包屑')}>
          <a href="#/">{t('主页')}</a>
          <span>/</span>
          <span>{t('高原新闻')}</span>
          <span>/</span>
          <span className="mono">{c.date}</span>
        </nav>
        <div className="reader-tags">
          <span className="chip">{t('高原新闻')}</span>
          <span className="chip mono">{c.date}</span>
        </div>
        <h1 className="reader-title">{c.title}</h1>
        <p className="reader-lead">{c.lead}</p>
      </div>
      <div className="reader-layout entry-reader-layout">
        <article className="paper">
          <span className="paper-stamp">{t('高原新闻')}</span>
          {c.body.map((p, i) => (
            <p key={i}>{p}</p>
          ))}
        </article>
      </div>
    </div>
  )
}
