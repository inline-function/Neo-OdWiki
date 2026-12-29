import { AccessBadge, AccessBlocked } from './accessUi'
import { canAccess, NOTICE_ACCESS } from './access'
import { t } from './i18n'
import { useProgress } from './store'

export interface NoticeCopy {
  crumb: string
  kicker: string
  title: string
  subtitle: string
  stamp: string
  dateLabel: string
  dateValue: string
  issuerLabel: string
  issuerValue: string
  relayLabel: string
  relayValue: string
  body: string[]
  decisions: string[]
  closing: string
  sign: [string, string]
}

export type NoticeKey = 'emergency' | 'statement' | 'treaty'

const NOTICE_PATHS: Record<NoticeKey, string> = {
  emergency: '2026-04',
  treaty: 'treaty',
  statement: 'statement',
}

const NOTICES: Record<NoticeKey, Record<'zh' | 'en', NoticeCopy>> = {
  emergency: {
    zh: {
      crumb: '2026-04',
      kicker: '站点公告 · 2026.04.12',
      title: '紧急委员会处置公告',
      subtitle: '关于原编辑组成员 Sakura（鸡哥）的处理决定',
      stamp: '已闭会',
      dateLabel: '日期',
      dateValue: '2026.04.12',
      issuerLabel: '签发',
      issuerValue: '紧急委员会',
      relayLabel: '转呈',
      relayValue: '编辑组',
      body: [
        '2026 年 4 月，原编辑组成员 Sakura（鸡哥）以开放卖药为由，提出废除《OD 不扩散条约》。后藤在编辑组内部明确反对。',
        '谈判破裂后，Sakura 威胁摧毁站点，并公开表示要开盒后藤。此举同时触及两项召集条件：站点内部矛盾不可调和，关键档案与人员受到即时威胁。',
        '紧急委员会随即召集。经审议，委员会作出如下处置：',
      ],
      decisions: [
        '将 Sakura 从高原除名，逐出高原；不再享有任何站点权限与居民身份。',
        '封存其关联权限、镜像与档案；相关词条与条目不再对外开放。',
        '《OD 不扩散条约》继续有效。本项裁定不设复核期限。',
        '会议讨论过程：[数据删除]。',
      ],
      closing: '本公告由编辑组转呈。委员会已于裁定后闭会，成员交回临时权限，恢复休眠。',
      sign: ['编辑组 · 转呈紧急委员会处置决定', '2026.04.12'],
    },
    en: {
      crumb: '2026-04',
      kicker: 'Site Notice · 2026.04.12',
      title: 'Emergency Committee Disposal Notice',
      subtitle: 'Decision concerning Sakura, a founding member of the Editorial Group',
      stamp: 'ADJOURNED',
      dateLabel: 'Date',
      dateValue: '2026.04.12',
      issuerLabel: 'Issued by',
      issuerValue: 'Emergency Committee',
      relayLabel: 'Relayed by',
      relayValue: 'Editorial Group',
      body: [
        'In April 2026, Sakura, a founding member of the Editorial Group, proposed abolishing the Overdose Non-proliferation pact so he could sell drugs openly. Goto objected inside the Editorial Group.',
        'When the talks broke down, Sakura threatened to destroy the site and said publicly that he would dox Goto. That met two grounds for convening at once: internal conflict that could not be reconciled, and key files and people under immediate threat.',
        'The Emergency Committee was convened. After review, it ruled as follows:',
      ],
      decisions: [
        'Sakura is struck from the rolls and expelled from the Plateau. He holds no site permissions and no resident status.',
        'His permissions, mirrors, and files are sealed; related entries are closed to public access.',
        'The Overdose Non-proliferation pact remains in force. This part of the ruling is not subject to review.',
        'The record of discussion: [DATA EXPUNGED].',
      ],
      closing:
        'This notice is relayed by the Editorial Group. The Committee adjourned after the ruling; members returned their temporary permissions and the Committee returned to dormancy.',
      sign: ['Editorial Group · Relaying the Emergency Committee’s ruling', '2026.04.12'],
    },
  },
  treaty: {
    zh: {
      crumb: '2024-01',
      kicker: '站点公告 · OD 不扩散条约',
      title: 'OD 不扩散条约',
      subtitle: '2024 年 1 月订立；2026 年 4 月 12 日经紧急委员会裁定继续有效',
      stamp: '现行有效',
      dateLabel: '订立',
      dateValue: '2024.01',
      issuerLabel: '发起',
      issuerValue: '后藤',
      relayLabel: '裁定',
      relayValue: '紧急委员会 · 2026.04.12',
      body: [
        '2024 年 1 月，为了不让 od 的信息继续外传、伤及普通路人，高原立下本条约。缔约各方约定如下：',
      ],
      decisions: [
        '各方绝不会对任何其他自然人使用过量药物，包括劝导使用和强制使用。',
        '各方绝不会对普通民众及非原始 OD 受众传递 OD 思想和 OD 信息，坚决维持 OD 信息内向不扩散。',
        '各方绝不会向公众平台发布新药尝试说明，不会试图扩散新的药物，以致于伤害更多普通网友。',
        '各方根据自己的选择，可以选择理解不支持，不理解不支持的两种态度，不能公开明确表示支持 OD 扩散化。',
        '与所有 OD 扩散组织划清界限。保证 OD 不向普通民众扩散。',
        '自杀干预和心理援助的同僚，谨慎对待 OD 史病人，温柔劝导，不可强制威胁其人身自由和安全。',
      ],
      closing: '本条约未设废止条款。2026 年 4 月 12 日，紧急委员会裁定：《OD 不扩散条约》继续有效，本项裁定不设复核期限。',
      sign: ['OD 不扩散条约 · 现行有效', '2024.01 订立 · 2026.04.12 确认'],
    },
    en: {
      crumb: '2024-01',
      kicker: 'Site Notice · Overdose Non-proliferation Pact',
      title: 'Overdose Non-proliferation Pact',
      subtitle: 'Made January 2024; confirmed in force by the Emergency Committee on April 12, 2026',
      stamp: 'IN FORCE',
      dateLabel: 'Made',
      dateValue: '2024.01',
      issuerLabel: 'Proposed by',
      issuerValue: 'Goto',
      relayLabel: 'Ruling',
      relayValue: 'Emergency Committee · 2026.04.12',
      body: [
        'In January 2024, to keep od information from spreading further and reaching ordinary passers-by, the Plateau made this pact. The parties agreed as follows:',
      ],
      decisions: [
        'No party shall ever give an overdose drug to any other natural person, including by urging or forcing them to take it.',
        'No party shall ever pass OD ideas or OD information to the general public or to audiences outside the original OD circle; OD information shall stay inward and not spread.',
        'No party shall ever post notes on trying new drugs on public platforms, nor try to spread new drugs so as to harm more ordinary netizens.',
        'Each party may choose either of two attitudes—understanding and not supporting, or not understanding and not supporting—but may not publicly and explicitly express support for expanding OD.',
        'Draw a clear line against all organizations that spread OD. Ensure OD does not spread to the general public.',
        'Colleagues in suicide intervention and psychological aid shall treat patients with an OD history with care, persuade them gently, and never force or threaten their personal freedom and safety.',
      ],
      closing:
        'This pact has no repeal clause. On April 12, 2026, the Emergency Committee ruled that the Overdose Non-proliferation Pact remains in force, a ruling not subject to review.',
      sign: ['Overdose Non-proliferation Pact · In force', 'Made 2024.01 · Confirmed 2026.04.12'],
    },
  },
  statement: {
    zh: {
      crumb: '声明',
      kicker: '站点声明',
      title: '本站不卖药',
      subtitle: '不卖药，不与任何药商合作',
      stamp: '长期有效',
      dateLabel: '日期',
      dateValue: '长期有效',
      issuerLabel: '签发',
      issuerValue: '编辑组',
      relayLabel: '执行',
      relayValue: '技术部',
      body: [
        'OverdoseWiki 是档案站，不是商店。本站点从来不卖药，也不接受任何药商、代购或所谓“渠道”的投稿、赞助与合作。',
        '站内出现的药名、药效描述和副作用讨论，只作为档案与减害文本存在，不构成出售、代购或撮合。',
        '2026 年 4 月，原编辑组成员 Sakura（鸡哥）提出废除《OD 不扩散条约》以开放卖药，遭后藤反对后威胁毁站、开盒后藤。紧急委员会将其除名并逐出高原。此后，本站再次重申上述立场。',
        '凡以本站名义卖药、招揽合作或代购的，均与本站无关。发现冒名，请告知编辑组。',
      ],
      decisions: [
        '本站点不卖药。',
        '本站点不与任何药商合作。',
        '站内内容只作档案记录，不提供交易、代购或撮合。',
        '凡以本站名义卖药、招揽合作或代购者，均与本站无关。',
      ],
      closing: '本声明长期有效，由编辑组维护。',
      sign: ['OverdoseWiki 编辑组', '长期有效'],
    },
    en: {
      crumb: 'Statement',
      kicker: 'Site Statement',
      title: 'We Do Not Sell Drugs',
      subtitle: 'No drug sales. No dealings with drug sellers.',
      stamp: 'IN EFFECT',
      dateLabel: 'Date',
      dateValue: 'In effect',
      issuerLabel: 'Issued by',
      issuerValue: 'Editorial Group',
      relayLabel: 'Enforced by',
      relayValue: 'Technical Department',
      body: [
        'OverdoseWiki is an archive, not a shop. This site has never sold drugs, and it does not accept submissions, sponsorship, or partnership from any drug seller, proxy buyer, or so-called "source."',
        'Drug names, effect descriptions, and side-effect discussions on this site exist only as archive and harm-reduction text. They are not offers to sell, buy on someone’s behalf, or broker a deal.',
        'In April 2026, Sakura, a founding member of the Editorial Group, proposed abolishing the Overdose Non-proliferation pact so he could sell drugs. After Goto refused, he threatened to destroy the site and dox Goto. The Emergency Committee struck him from the rolls and expelled him from the Plateau. After that case, the site restates the position above.',
        'Anyone selling drugs, soliciting partnerships, or running a proxy under this site’s name has nothing to do with us. If you see someone using our name, tell the Editorial Group.',
      ],
      decisions: [
        'This site does not sell drugs.',
        'This site does not work with any drug seller.',
        'Site content is archival only. We do not offer sales, proxy buying, or brokerage.',
        'Anyone selling drugs, soliciting partnerships, or acting as a proxy under this site’s name has nothing to do with us.',
      ],
      closing: 'This statement remains in effect and is maintained by the Editorial Group.',
      sign: ['OverdoseWiki Editorial Group', 'In effect'],
    },
  },
}

function noticeKey(id: string | undefined): NoticeKey {
  if (id === 'statement') return 'statement'
  if (id === 'treaty') return 'treaty'
  return 'emergency'
}

export function noticeTitle(id: string | undefined, locale: 'zh' | 'en'): string {
  return NOTICES[noticeKey(id)][locale === 'en' ? 'en' : 'zh'].title
}

export function getNoticeItems(locale: 'zh' | 'en') {
  return (['emergency', 'treaty', 'statement'] as NoticeKey[]).map((id) => ({
    id,
    to: `/notice/${NOTICE_PATHS[id]}`,
    copy: NOTICES[id][locale === 'en' ? 'en' : 'zh'],
  }))
}

export function NoticePage({ id }: { id?: string }) {
  const progress = useProgress()
  const key = noticeKey(id)
  const c = NOTICES[key][progress.locale === 'en' ? 'en' : 'zh']
  const required = NOTICE_ACCESS[key]
  const allowed = canAccess(required, progress.accessLevel)

  return (
    <div className="reader notice-reader" data-kind={key}>
      <nav className="reader-crumb" aria-label={t('面包屑')}>
        <a href="#/home">{t('主页')}</a>
        <span>/</span>
        <span>{t('站点公告')}</span>
        <span>/</span>
        <span>{c.crumb}</span>
      </nav>

      <div className="reader-layout notice-layout">
        <article className="paper notice-paper">
          <header className="notice-head">
            <span className="notice-kicker">{c.kicker}</span>
            <h1 className="notice-title">{c.title}</h1>
            <p className="notice-subtitle">{c.subtitle}</p>
            <div className="notice-access">
              <AccessBadge level={required} />
            </div>
          </header>
          {allowed && <span className="notice-stamp">{c.stamp}</span>}

          {allowed ? (
            <>
              <dl className="notice-meta">
                <div>
                  <dt>{c.dateLabel}</dt>
                  <dd>{c.dateValue}</dd>
                </div>
                <div>
                  <dt>{c.issuerLabel}</dt>
                  <dd>{c.issuerValue}</dd>
                </div>
                <div>
                  <dt>{c.relayLabel}</dt>
                  <dd>{c.relayValue}</dd>
                </div>
              </dl>

              {c.body.map((p, i) => (
                <p key={i}>{p}</p>
              ))}

              <ul className="notice-decisions">
                {c.decisions.map((item, i) => (
                  <li key={i}>{item}</li>
                ))}
              </ul>

              <p>{c.closing}</p>

              <footer className="notice-sign">
                {c.sign[0]}
                <br />
                {c.sign[1]}
              </footer>
            </>
          ) : (
            <AccessBlocked required={required} />
          )}
        </article>
      </div>
    </div>
  )
}
