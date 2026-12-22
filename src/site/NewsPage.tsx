import { t } from './i18n'
import { useProgress } from './store'

interface NewsCopy {
  date: string
  title: string
  lead: string
  body: string[]
}

const COPY: Record<'zh' | 'en', NewsCopy> = {
  zh: {
    date: '2026.04.08',
    title: '禁毒视频点名「境外 OD 教程网」',
    lead: '一条发在 B 站上的禁毒视频，让圈里先炸了锅。恐慌比视频本身跑得还快，互相指责紧跟着就来了。',
    body: [
      '2026 年 4 月 8 日，广州禁毒发了一条视频，提到“出现在境外网上的 OD 教程网”。画面里只有几页截图，没链接，也没名字。',
      '消息传进圈里，比视频跑得还快。有人连夜删帖、改名、退群，把相册和收藏翻了个底朝天；也有人开始在群里指着别人问：是谁把东西搬到墙外去的。',
      '指责滚得很快。旧账被翻出来，身边的人一个个被怀疑成“内鬼”，有人干脆把自己的资料全撤了。谁都没证据，但谁都想先证明不是自己。',
      '争吵还没停，模因部先动了。它把这事记成一次公众曝光：视频发在 B 站，看的人大多不懂圈里的称呼，也分不清是哪个站，最后只记得“OD 教程网”几个字。',
      '当天，模因部把相关关键词从公开索引里拆掉，被截出去的截图和搬运列进监测名单，又联络翻译部，先停掉同一批外站段落。技术手段优先——能安静降噪，就不用吵。',
      '做完技术上的事，模因部又转回去处理人。它在几个群里放了同一句很短的话：先别互相指认，也别急着自证；截图能删就删，链接能撤就撤；这次只做降噪，不建档，不追责。视频不是冲这里某一个人来的，不用谁出来认领。',
      '有人不信，追着问会不会被交出去。模因部只回：监测记录只用于降噪和保护，不对居民建档；删掉的东西只留编号，不留原文。随后几个原本吵得最凶的群，被管理员改成了全员禁言。',
      '模因部还单独找了几个最慌的人，让他们先把手机里的公开转发清掉，把头像和昵称换回日常的，再去睡觉。没有讲大道理，也没要求谁“勇敢面对”。先让人停下来，比解释为什么被拍更重要。',
      '它也盯着另一头：视频如果被剪成猎奇段子，圈里人只会藏得更深。被骂两句不算什么。被当成怪物之后，再也没人敢开口求助，那才是真的麻烦。所以那天模因部重复最多的话就一句：别转载，别玩梗，也别跑到视频底下吵。',
      '到晚上，圈里慢慢安静下来。恐慌还在，互相指责也还有人记着；但至少没人被推到台前，也没人再拿真名去问“是不是你”。',
      '对高原来说，被圈外人看见，比被圈内人骂更难处理。模因部能做的，也就是让这次被看见的代价先落在词上，别落在人身上。',
    ],
  },
  en: {
    date: '2026.04.08',
    title: 'Anti-Drug Video Names an "Overseas OD Tutorial Site"',
    lead: 'A video on Bilibili put the scene into a panic first. Fear moved faster than the video, and mutual blame came right behind it.',
    body: [
      'On April 8, 2026, Guangzhou anti-drug authorities posted a video about an "OD tutorial site on the overseas internet." It showed a few pages of screenshots. No link, no name.',
      'Word got into the scene before the video did. People stayed up deleting posts, changing handles, leaving groups, digging through galleries and saved lists. Others opened group chats and started asking who moved stuff off-platform. Someone had to be why this exposure landed.',
      'The blaming spread fast. Old fights came back up. People started calling the person next to them a "leak," and some tore down their profiles piece by piece. Nobody had proof. Everyone just wanted to get in first with "it wasn’t me."',
      'Before the argument could settle, Memetics moved. The department logged the video as a public-exposure incident: it was on Bilibili, where most viewers don’t know the scene’s names and can’t tell one site from another. All they’d remember was "OD tutorial site."',
      'That day, Memetics pulled the related keywords from public indexing, put the cropped screenshots and reposts on a watch list, and asked Translation to hold the same batch of external passages. Technical fixes first. If the noise can be cut quietly, nobody needs to argue.',
      'Then it turned back to the people. In several group chats it posted the same short message: stop blaming each other. Don’t rush to prove your innocence. Delete the screenshots if you can, pull the links if you can. This is noise reduction only — no profiles, no names, no blame. The video wasn’t aimed at any one person here. Nobody has to step up and claim it.',
      'Some didn’t believe it and kept asking if they’d be handed over. Memetics gave the same answer: monitoring records are for noise reduction and protection, never for profiling residents. Deleted items keep a number, not the text. A few of the loudest groups got slowed or silenced by their admins that night.',
      'Memetics also went to the most frightened people one by one and told them to clear public reposts, switch avatars and handles back to something ordinary, and go to sleep. No lectures. Nobody was asked to "face it bravely." Getting someone to stop shaking mattered more than explaining why they got filmed.',
      'It kept watching the other end too: if the video got cut into a freak-show clip, people in the scene would just hide deeper. Being cursed at was survivable. Being turned into a monster, then never daring to ask for help again — that was the part that did real damage. So the line Memetics said most that day was short: don’t repost, don’t meme it, don’t go argue under the video.',
      'By evening the scene went quiet. The fear hadn’t left. Some of the accusations were still sitting there. But at least nobody got dragged into the spotlight, and nobody was asking "was it you?" with a real name.',
      'For the Plateau, being seen from outside was harder to handle than being cursed at from inside. All Memetics could do was make the cost land on words this time, instead of on people.',
    ],
  },
}

export function NewsPage() {
  const progress = useProgress()
  const c = progress.locale === 'en' ? COPY.en : COPY.zh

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
