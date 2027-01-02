import { TEXT, formatGameText } from '../texts/text'
import { useEffect, useState } from 'react'
import { AccessBadge, AccessBlocked } from './accessUi'
import { canAccess, entryAccessLevel, shouldHideFromListing } from './access'
import { asset } from './asset'
import { ENTRIES, getEntry, type Block, type Entry } from './content'
import { t } from './i18n'
import { resetOs } from './os/osStore'
import { clearOdwWindow } from './os/odwWindow'
import { clearSpringWindWon } from './springWind'
import {
  clearProgress,
  markEntryRead,
  patchProgress,
  useProgress,
  type FontSize,
} from './store'
import { PageHead } from './ui'
import { NewYearHeroFireworks } from './NewYearTheme'

function Blocks({ blocks }: { blocks: Block[] }) {
  return (
    <>
      {blocks.map((b, i) => {
        if (b.type === 'quote') {
          return (
            <blockquote key={i} className="paper-quote">
              {b.text}
              {b.cite && <cite>{b.cite}</cite>}
            </blockquote>
          )
        }
        if (b.type === 'field') {
          return (
            <p key={i} className="paper-field">
              <span className="pf-label">{b.label}</span>
              {b.text}
            </p>
          )
        }
        if (b.type === 'chat') {
          return (
            <p key={i} className="chat-line" data-speaker={b.speaker}>
              <span className="chat-speaker">{b.speaker}</span>
              {b.text}
            </p>
          )
        }
        if (b.type === 'choice') {
          return (
            <div key={i} className="choice-row" role="group" aria-label={t('留在高原')}>
              {b.options.map((opt, j) => (
                <span key={j} className="choice-opt">
                  {opt}
                </span>
              ))}
            </div>
          )
        }
        return <p key={i}>{b.text}</p>
      })}
    </>
  )
}

const DRUG_TAG_KINDS = [
  { key: 'subjective' as const, label: TEXT.ui["主观标签"].zh },
  { key: 'effect' as const, label: TEXT.ui["效果标签"].zh },
  { key: 'structure' as const, label: TEXT.ui["结构标签"].zh },
]

function DrugTags({ entry, variant }: { entry: Entry; variant: 'card' | 'full' }) {
  if (!entry.drugTags) return null
  return (
    <div className={`drug-tags drug-tags-${variant}`}>
      {DRUG_TAG_KINDS.map(({ key, label }) => {
        const values = entry.drugTags?.[key] ?? []
        if (values.length === 0) return null
        return (
          <div key={key} className="dt-row" data-kind={key}>
            <span className="dt-kind">{t(label)}</span>
            <span className="dt-values">
              {values.map((tag) => (
                <span key={tag} className="dt-tag">
                  {t(tag)}
                </span>
              ))}
            </span>
          </div>
        )
      })}
    </div>
  )
}

function EntryCard({ entry }: { entry: Entry }) {
  if (entry.drugTags) {
    return (
      <a className="entry-card drug-card" href={`#/entry/${entry.id}`}>
        <h3 className="e-title">{entry.title}</h3>
        <DrugTags entry={entry} variant="card" />
      </a>
    )
  }
  return (
    <a className="entry-card" href={`#/entry/${entry.id}`}>
      <div className="e-top">
        <span className="e-code">{entry.code}</span>
        <span className="e-cat">{t(entry.category)}</span>
      </div>
      <h3 className="e-title">{entry.title}</h3>
      <p className="e-summary">{entry.summary}</p>
      <div className="e-foot">
        <span>{entry.code}</span>
        <span className="e-arrow">{TEXT.pages.EntryCard}</span>
      </div>
    </a>
  )
}

const SITE_NEWS = [
  {
    date: TEXT.pages.SITE_NEWS_date,
    title: TEXT.ui["高原投票：逐出"].zh,
    text: TEXT.ui["一名居民 OD 后开车上路，被拦下后自称遭警察殴打，又发争议内容；高原一致投票将其逐出。"].zh,
    href: '#/news/2026-12-20',
  },
  {
    date: TEXT.pages.SITE_NEWS_date_2,
    title: TEXT.ui["紧急委员会处置公告"].zh,
    text: TEXT.ui["原编辑组成员 Sakura 被除名并逐出高原，紧急委员会随后闭会。"].zh,
    href: '#/notice/2026-04',
  },
  {
    date: TEXT.pages.SITE_NEWS_date_3,
    title: TEXT.ui["禁毒视频点名「境外 OD 教程网」"].zh,
    text: TEXT.ui["视频点名“境外 OD 教程网”，圈里恐慌互责；模因部当日介入降噪。"].zh,
    href: '#/news/2026-04-10',
  },
  {
    date: TEXT.pages.SITE_NEWS_date_4,
    title: TEXT.ui["右美沙芬列管"].zh,
    text: TEXT.ui["右美沙芬被列入第二类精神药品目录；囤药、替代与迁移，从那天开始。"].zh,
    href: '#/news/2024-05-07',
  },
]

export function HomePage() {
  const progress = useProgress()
  const articles = ['e-yinlun', 'e-fenlun', 'e-huifushu', 'e-valproate-detox', 'e-pujin-coma', 'e-pregabalin-gabapentin', 'e-pregnenolone-antidissociation', 'e-afterglow-project', 'e-methadone-operation']
    .map((id) => getEntry(id))
    .filter((e): e is Entry => !!e && !shouldHideFromListing(entryAccessLevel(e), progress.accessLevel))
  return (
    <>
      <section className="wiki-preface">
        <NewYearHeroFireworks />
        <div className="preface-text">
          <h1 className="preface-lead">
            {t('你推开了一扇虚掩着的门，')}
            <br />
            {t('而你的心智，就是这扇门的钥匙。')}
          </h1>
          <p className="preface-mirage">
            {t('这里只不过是一场')}
            <em>{t('海市蜃楼')}</em>
            {t('。')}
          </p>
        </div>
        <div className="hero-cta preface-cta">
          <a className="btn btn-enter btn-enter-lg" href="#/play">
            <span aria-hidden="true">{TEXT.pages.HomePage}</span> {t('走入高原')}
          </a>
          <a
            className="btn btn-enter btn-enter-lg"
            href={asset('/springwind/index.html')}
            title={t('校园突围 · 射击游戏')}
          >
            <span aria-hidden="true">{TEXT.pages.HomePage}</span> {t('稍尽春风')}
          </a>
          <button
            type="button"
            className="btn btn-enter btn-enter-lg preface-cta-dlc"
            disabled
          >
            {t('未完待续')}
          </button>
        </div>
      </section>

      <div className="wiki-front-cards">
        <section className="wiki-panel wf-notices">
          <h3 className="wp-title">{t('站点公告')}</h3>
          <a className="wf-treaty-strip" href="#/notice/treaty">
            <span className="treaty-title">{t('OD 不扩散条约')}</span>
            <span className="treaty-desc">
              {t('2024 年 1 月立下，现行有效。它被架空过，却始终没有失效；2026 年 4 月，紧急委员会裁定它继续有效。')}
            </span>
          </a>
          <a className="wf-treaty-strip wf-declare-strip" href="#/notice/statement">
            <span className="treaty-title">{t('站点声明')}</span>
            <span className="treaty-desc">
              {t('本站点从来不卖药，也不与任何药商合作。凡以本站名义卖药、招揽合作或代购的，均与本站无关。')}
            </span>
          </a>
        </section>

        <div className="wiki-front-row">
          <section className="wiki-panel wf-news">
            <h3 className="wp-title">
              {t('高原新闻')}
            </h3>
            <ul className="news-list">
              {SITE_NEWS.map((n) => (
                <li key={n.title} className="news-item">
                  <div className="news-body">
                    <div className="news-head-row">
                      <a className="news-title" href={n.href}>
                        {t(n.title)}
                      </a>
                      <span className="news-date">{n.date}</span>
                    </div>
                    <p>{t(n.text)}</p>
                  </div>
                </li>
              ))}
            </ul>
          </section>

          <section className="wiki-panel wf-published">
            <h3 className="wp-title">
              {t('文章发布')}
            </h3>
            <div className="pub-head" aria-hidden="true">
              <span>{t('编号')}</span>
              <span>{t('文章')}</span>
              <span>{t('栏目')}</span>
            </div>
            <ul className="pub-list">
              {articles.map((e) => (
                <li key={e.id}>
                  <a className="pub-row" href={`#/entry/${e.id}`}>
                    <span className="pub-code">{e.code}</span>
                    <span className="pub-main">
                      <span className="pub-title">{e.title}</span>
                      <span className="pub-sum">{e.summary}</span>
                    </span>
                    <span className="pub-date">{t(e.category)}</span>
                  </a>
                </li>
              ))}
            </ul>
            <a className="wp-more" href={`#/entries?cat=${encodeURIComponent('文章')}`}>
              {t('全部文章 →')}
            </a>
          </section>
        </div>
      </div>

      <section className="home-quote">
        <blockquote>{t('你曾经来过这里……')}</blockquote>
      </section>
    </>
  )
}

export function EntriesPage({ initialCat }: { initialCat?: string } = {}) {
  const progress = useProgress()
  const categories: Entry['category'][] = ['药品', '主观效应', '文章', '报告', '学科引论']
  const active = categories.find((c) => c === initialCat) ?? null
  const shown = active ? [active] : categories
  return (
    <>
      {shown.map((cat) => {
        const items = ENTRIES.filter(
          (e) => e.category === cat && !shouldHideFromListing(entryAccessLevel(e), progress.accessLevel),
        )
        if (items.length === 0 && !active) return null
        return (
          <section className="section" key={cat}>
            <div className="group-head">
              <span className="group-cat">{t(cat)}</span>
              <span className="group-line" />
              <span className="group-count">{String(items.length).padStart(2, '0')}</span>
            </div>
            {items.length === 0 && <p>{t('该分类下暂无条目。')}</p>}
            <div className="card-grid">
              {items.map((e) => (
                <EntryCard key={e.id} entry={e} />
              ))}
            </div>
          </section>
        )
      })}
    </>
  )
}

export function EntryReader({ id }: { id?: string }) {
  const progress = useProgress()
  const entry = getEntry(id)
  const required = entry ? entryAccessLevel(entry) : undefined
  const allowed = entry ? canAccess(required, progress.accessLevel) : false

  useEffect(() => {
    if (entry && allowed) markEntryRead(entry.id)
  }, [entry, allowed])

  if (!entry) return <NotFound title={t('没有这个词条')} />
  return (
    <div className="reader">
      <div className="reader-head">
        <nav className="reader-crumb" aria-label={t('面包屑')}>
          <a href="#/entries">{t('词条')}</a>
          <span>{TEXT.pages.EntryReader}</span>
          <span>{entry.category}</span>
          <span>{TEXT.pages.EntryReader}</span>
          <span className="mono">{entry.code}</span>
        </nav>
        <div className="reader-tags">
          <span className="chip">{t(entry.category)}</span>
          <span className="chip mono">{entry.code}</span>
          {required && <AccessBadge level={required} />}
        </div>
        <h1 className="reader-title">{entry.title}</h1>
        {allowed &&
          (entry.drugTags && entry.drugMeta ? (
            <div className="drug-head-row">
              <div className="drug-dossier">
                <div className="dd-row">
                  <span className="dd-key">{t('药品名称')}</span>
                  <span className="dd-val">{entry.title}</span>
                </div>
                <div className="dd-row">
                  <span className="dd-key">{t('编号')}</span>
                  <span className="dd-val dd-mono">{entry.drugMeta.code}</span>
                </div>
                <div className="dd-row">
                  <span className="dd-key">{t('管理等级')}</span>
                  <span className="dd-val">{t(entry.drugMeta.schedule)}</span>
                </div>
                {DRUG_TAG_KINDS.map(({ key, label }) => (
                  <div className="dd-row" key={key}>
                    <span className="dd-key">{t(label)}</span>
                    <span className="dd-val">
                      {(entry.drugTags?.[key] ?? []).map((tag) => (
                        <span key={tag} className="dd-tag" data-kind={key}>
                          {t(tag)}
                        </span>
                      ))}
                    </span>
                  </div>
                ))}
              </div>
              <div className="drug-art-list">
                {entry.drugMeta.forms.map((form) => (
                  <figure className="drug-art" key={form.name}>
                    <img src={asset(form.image)} alt={formatGameText(TEXT.pages.EntryReader_alt, [entry.title, form.name])} width={192} height={192} />
                    <figcaption>
                      {t(form.name)}{TEXT.pages.EntryReader_2}{entry.drugMeta?.code}
                    </figcaption>
                  </figure>
                ))}
              </div>
            </div>
          ) : (
            <>
              <p className="reader-lead">{entry.summary}</p>
              <DrugTags entry={entry} variant="full" />
            </>
          ))}
      </div>
      <div className="reader-layout entry-reader-layout">
        <article className="paper">
          <span className="paper-stamp">{t('词条')}{TEXT.pages.EntryReader_2}{entry.code}</span>
          {!allowed && required ? (
            <AccessBlocked required={required} />
          ) : (
            <>
              {entry.drugTags && entry.drugMeta && <h2 className="drug-desc-title">{t('药品描述')}</h2>}
              <Blocks blocks={entry.body} />
            </>
          )}
        </article>
      </div>
    </div>
  )
}

export function SettingsPage() {
  const progress = useProgress()
  const [confirmClear, setConfirmClear] = useState(false)
  useEffect(() => {
    if (!confirmClear) return
    const t = window.setTimeout(() => setConfirmClear(false), 4000)
    return () => window.clearTimeout(t)
  }, [confirmClear])
  const fonts: { value: FontSize; label: string }[] = [
    { value: 'sm', label: TEXT.ui["小"].zh },
    { value: 'md', label: TEXT.ui["中"].zh },
    { value: 'lg', label: TEXT.ui["大"].zh },
  ]
  return (
    <>
      <PageHead
        kicker={t('设置')}
        title={t('设置')}
        desc={t('字号、语言与本地进度。')}
      />
      <div className="settings-grid">
        <section className="panel">
          <h3>{t('阅读')}</h3>
          <p className="panel-desc">
            {t('只影响纸面正文的字号：小＝12px 紧凑，中＝16px 标准，大＝32px 大字。界面其余部分不变。')}
          </p>
          <div className="row">
            <div className="row-label">
              <b>{t('正文字号')}</b>
              <span>
                {t('当前：{size}', {
                  size: t({ sm: TEXT.ui["小"].zh, md: TEXT.ui["中"].zh, lg: TEXT.ui["大"].zh }[progress.fontSize]),
                })}
              </span>
            </div>
            <div className="seg" role="group" aria-label={t('正文字号')}>
              {fonts.map((f) => (
                <button
                  key={f.value}
                  type="button"
                  className={progress.fontSize === f.value ? 'active' : undefined}
                  onClick={() => patchProgress({ fontSize: f.value })}
                >
                  {t(f.label)}
                </button>
              ))}
            </div>
          </div>
          <div className="row">
            <div className="row-label">
              <b>{t('减少动态效果')}</b>
              <span>{t('关闭过渡动画与滚动平滑')}</span>
            </div>
            <button
              type="button"
              role="switch"
              aria-checked={progress.reduceMotion}
              aria-label={t('减少动态效果')}
              className="toggle"
              onClick={() => patchProgress({ reduceMotion: !progress.reduceMotion })}
            />
          </div>
          <div className="row">
            <div className="row-label">
              <b>{t('界面语言')}</b>
              <span>{t('界面文字与标签；档案、剧情与人物正文随界面语言切换')}</span>
            </div>
            <div className="seg" role="group" aria-label={t('界面语言')}>
              <button
                type="button"
                className={progress.locale === 'zh' ? 'active' : undefined}
                onClick={() => patchProgress({ locale: 'zh' })}
              >
                {TEXT.pages.SettingsPage}
              </button>
              <button
                type="button"
                className={progress.locale === 'en' ? 'active' : undefined}
                onClick={() => patchProgress({ locale: 'en' })}
              >
                {TEXT.pages.SettingsPage_2}
              </button>
            </div>
          </div>
        </section>

        <section className="panel">
          <h3>{t('存档')}</h3>
          <p className="panel-desc">{t('删除本地存档会清除所有进度与设置。')}</p>
          <div className="row">
            <div className="row-label">
              <b>{t('删除存档')}</b>
              <span>{t('清除所有本地存档与设置，还原到初始状态，并返回桌面')}</span>
            </div>
            <button
              type="button"
              className={confirmClear ? 'btn btn-danger btn-sm' : 'btn btn-ghost btn-sm'}
              onClick={() => {
                if (confirmClear) {
                  clearProgress()
                  resetOs()
                  clearSpringWindWon()
                  clearOdwWindow()
                  setConfirmClear(false)
                  window.location.hash = '#/os'
                  window.location.reload()
                } else {
                  setConfirmClear(true)
                }
              }}
            >
              {confirmClear ? t('再点一次确认删除') : t('删除存档')}
            </button>
          </div>
        </section>

        <section className="panel">
          <h3>{t('键盘')}</h3>
          <p className="panel-desc">{t('界面快捷键。')}</p>
          <div className="key-list">
            <div>
              <kbd>{TEXT.pages.SettingsPage_3}</kbd>
              <kbd>{TEXT.pages.SettingsPage_4}</kbd>{TEXT.pages.SettingsPage_5}<kbd>{TEXT.pages.SettingsPage_6}</kbd>
              <span>{t('打开搜索')}</span>
            </div>
            <div>
              <kbd>{TEXT.pages.SettingsPage_7}</kbd>
              <kbd>{TEXT.pages.SettingsPage_8}</kbd>
              <span>{t('选择搜索结果')}</span>
            </div>
            <div>
              <kbd>{TEXT.pages.SettingsPage_9}</kbd>
              <span>{t('打开选中的档案')}</span>
            </div>
            <div>
              <kbd>{TEXT.pages.SettingsPage_10}</kbd>
              <span>{t('关闭搜索 / 释放 3D 场景鼠标')}</span>
            </div>
          </div>
        </section>

        <section className="panel">
          <h3>{t('关于')}</h3>
          <p className="panel-desc">{t('OverdoseWiki · v0.3。')}</p>
          <div className="row">
            <div className="row-label">
              <b>{t('使用资源')}</b>
              <span>{t('GNU Unifont 16px 子集（正文/界面）· Fusion Pixel 12（小标签）')}</span>
            </div>
          </div>
          <div className="row">
            <div className="row-label">
              <b>{t('音乐')}</b>
              <span>
                {t('音乐由 Mettbowle 提供')}{TEXT.pages.SettingsPage_11}{' '}
                <a
                  className="settings-credit-link"
                  href="https://b23.tv/9DB1rtH"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  {TEXT.pages.SettingsPage_12}
                </a>
              </span>
            </div>
          </div>
        </section>
      </div>
    </>
  )
}

export function NotFound({ title }: { title?: string }) {
  return (
    <div className="notfound">
      <span className="eyebrow">{t('404 · 空白页')}</span>
      <h1 className="page-title">{title ?? t('这页档案不存在')}</h1>
      <p className="page-desc">{t('也许它被撕掉了，或者本来就没在这条线上。')}</p>
      <a className="btn btn-primary" href="#/home">
        {t('回到首页 →')}
      </a>
    </div>
  )
}
