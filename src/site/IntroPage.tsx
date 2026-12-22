import { t } from './i18n'
import { useProgress } from './store'
import { PageHead } from './ui'

interface IntroCopy {
  lead: string
  body: string[]
}

const COPY: Record<'zh' | 'en', IntroCopy> = {
  zh: {
    lead: '你到了。',
    body: [
      '这里是高原的档案站。',
      'OverdoseWiki 收的不是文章，是人留下的东西：说过的话、截下来的图、写完又删掉的字、后来补上的注释。它们被拆成碎片、词条和人物档案，编号存放，按几条线交错着排进主线。',
      '高原是 od 圈子对自己的叫法。圈里人管自己叫"高原居民"——把危险说成海拔，把硬扛说成呼吸。散在各处的群体各自撑着，共通的东西只有一件：都在吃药。',
      '这个站不卖药。药名、药效和副作用讨论只作档案记录，不构成出售、代购或指引。《OD 不扩散条约》2024 年 1 月立下，现行有效：od 的信息不往外传，别让路人看到。',
      '站里的东西由几个部门分头管。编辑组整理体例、编号与删改；研究部核对药理与实验；伦理部审查越界行为；模因部盯着词在外面怎么走；翻译部处理外部文章；技术部维持站点运转；审核部受理居民申请。紧急委员会平时不存在，出事才召集。',
      '碎片是主线，每片用什么形式讲——文字、3D 场景、2D 房间——看它自己。词条是工具书，查药名、效应、术语。人物靠证词和旁人的回忆拼出来。',
      '不知道从哪里开始的话，先随便翻一片碎片，或者直接走进剧情。',
    ],
  },
  en: {
    lead: 'You have arrived.',
    body: [
      'This is the Plateau\u2019s archive.',
      'OverdoseWiki does not collect articles. It collects what people leave behind: things they said, screenshots they took, words they wrote and deleted, notes added later. These are broken into shards, entries, and people files — numbered, filed, and braided into the main line along several threads.',
      'The Plateau is what the OD circle calls itself. The people here call themselves "Plateau residents" — turning danger into altitude, endurance into breathing. Groups scattered across platforms hold their own ground, with only one thing in common: they are all taking pills.',
      'This site does not sell drugs. Drug names, effects, and side-effect discussions exist only as archival records — not offers, proxies, or instructions. The Overdose Non-proliferation pact, established January 2024, remains in force: keep OD information inside. Do not let passers-by see it.',
      'Several departments maintain what is here. The Editorial Group handles format, numbering, and revisions; Research verifies pharmacology and experiments; Ethics reviews boundary violations; Memetics tracks how words travel outside; Translation handles external articles; Tech keeps the site running; Review processes resident applications. The Emergency Committee does not exist until it is convened.',
      'Shards are the main line. Each one chooses its own form — text, 3D scene, 2D room. Entries are reference: drug names, effects, terms. People are pieced together from testimonies and other people\u2019s memories.',
      'Not sure where to start? Open any shard, or step straight into the story.',
    ],
  },
}

export function IntroPage() {
  const progress = useProgress()
  const c = progress.locale === 'en' ? COPY.en : COPY.zh

  return (
    <div className="reader">
      <PageHead kicker={t('简介')} title={t('关于本站')} />
      <div className="reader-layout">
        <article className="paper">
          <span className="paper-stamp">{t('简介')}</span>
          <p className="reader-lead">{c.lead}</p>
          {c.body.map((p, i) => (
            <p key={i}>{p}</p>
          ))}
          <div className="preface-cta">
            <a className="btn btn-enter" href="#/fragments">
              {t('翻翻碎片')}
            </a>
            <a className="btn btn-ghost" href="#/play">
              {t('走入高原')}
            </a>
          </div>
        </article>
        <aside className="reader-aside">
          <div className="aside-card">
            <div className="aside-title">{t('站内导航')}</div>
            <ul className="aside-list">
              <li>
                <a className="aside-link" href="#/fragments">
                  <span>{t('碎片')}</span>
                </a>
              </li>
              <li>
                <a className="aside-link" href="#/entries">
                  <span>{t('词条')}</span>
                </a>
              </li>
              <li>
                <a className="aside-link" href="#/people">
                  <span>{t('人物')}</span>
                </a>
              </li>
              <li>
                <a className="aside-link" href="#/departments">
                  <span>{t('部门')}</span>
                </a>
              </li>
              <li>
                <a className="aside-link" href="#/play">
                  <span>{t('剧情')}</span>
                </a>
              </li>
              <li>
                <a className="aside-link" href="#/scene/willow">
                  <span>{t('柳岸')}</span>
                </a>
              </li>
            </ul>
          </div>
        </aside>
      </div>
    </div>
  )
}
