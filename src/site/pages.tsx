import { useEffect, useMemo, useState, type MouseEvent } from 'react'
import { mulberry32 } from '../game/rng'
import {
  AXIS_END,
  AXIS_START,
  ENTRIES,
  FRAGMENTS,
  OPEN_FRAGMENTS,
  PEOPLE,
  getEntry,
  getFragment,
  getPerson,
  type Entry,
  type Fragment,
  type Medium,
  type Person,
} from './content'
import { navigate } from './router'
import { mediumEnLabel, mediumLabel, t, threadLabel } from './i18n'
import {
  clearProgress,
  markRead,
  patchProgress,
  toggleArchive,
  useProgress,
  type FontSize,
} from './store'
import { IconLock, IconRefresh, MediumBadge, PageHead, SectionHead, Stamp } from './ui'

function shuffle<T>(arr: T[], seed: number): T[] {
  const rng = mulberry32(seed)
  const out = [...arr]
  for (let i = out.length - 1; i > 0; i--) {
    const j = Math.floor(rng() * (i + 1))
    ;[out[i], out[j]] = [out[j], out[i]]
  }
  return out
}

function scrollToSection(e: MouseEvent<HTMLAnchorElement>, id: string) {
  e.preventDefault()
  document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' })
}

function Blocks({ blocks }: { blocks: Fragment['body'] }) {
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

function Cites({ items }: { items?: string[] }) {
  if (!items || items.length === 0) return null
  return (
    <div className="footnotes">
      <div className="footnotes-title">{t('脚注')}</div>
      <ol>
        {items.map((c) => (
          <li key={c}>
            <code>{c}</code>
          </li>
        ))}
      </ol>
    </div>
  )
}

const AXIS_TICKS = [1998, 2004, 2010, 2016, 2020, 2022, 2024, 2026]

export function ScrambleBoard({ showChips = true }: { showChips?: boolean }) {
  const [seed, setSeed] = useState(7)
  const ordered = useMemo(() => [...FRAGMENTS].sort((a, b) => a.year - b.year), [])
  const dots = useMemo(() => {
    let lastX = -99
    let lane = 0
    return ordered.map((f) => {
      const x = ((f.year - AXIS_START) / (AXIS_END - AXIS_START)) * 100
      if (x - lastX < 3.6) lane = (lane + 1) % 3
      else lane = 0
      lastX = x
      return { f, x, lane }
    })
  }, [ordered])
  const chips = useMemo(() => shuffle(ordered, seed), [ordered, seed])
  return (
    <div className="board">
      <div className="board-head">
        <div className="legend">
          <span className="legend-item" data-medium="web">
            <i />
            {t('网站')}
          </span>
          <span className="legend-item" data-medium="3d">
            <i />
            {t('3D 场景')}
          </span>
          <span className="legend-item" data-medium="2d">
            <i />
            {t('2D 房间')}
          </span>
        </div>
        {showChips && (
          <button type="button" className="btn btn-ghost btn-sm" onClick={() => setSeed((s) => s + 1)}>
            <IconRefresh /> {t('换一批')}
          </button>
        )}
      </div>
      <div className="axis" aria-label={t('散落的时间轴')}>
        <div className="axis-line" />
        {AXIS_TICKS.map((tick) => {
          const left = ((tick - AXIS_START) / (AXIS_END - AXIS_START)) * 100
          const minor = tick === 2004 || tick === 2016 || tick === 2022 || tick === 2024
          return (
            <span key={tick} className={minor ? 'axis-tick minor' : 'axis-tick'} style={{ left: `${left}%` }}>
              <i />
              <em>{tick}</em>
            </span>
          )
        })}
        {dots.map(({ f, x, lane }) => (
          <button
            key={f.id}
            type="button"
            className="axis-dot"
            data-medium={f.medium}
            style={{ left: `${Math.min(98.5, Math.max(1.5, x))}%`, top: `${28 + lane * 13}px` }}
            onClick={() => navigate(`/fragment/${f.id}`)}
            aria-label={`${f.code} ${f.title}`}
          >
            <span className="axis-tip">
              <b>{f.code}</b>
              {f.title}
              <em>{f.date}</em>
            </span>
          </button>
        ))}
      </div>
      {showChips && (
        <div className="board-chips">
          {chips.map((f) => (
            <a key={f.id} className="board-chip" data-medium={f.medium} href={`#/fragment/${f.id}`}>
              <span className="c-code">{f.code}</span>
              <span className="c-title">{f.title}</span>
              <span className="c-date">{f.date}</span>
            </a>
          ))}
        </div>
      )}
    </div>
  )
}

const DRUG_TAG_KINDS = [
  { key: 'subjective' as const, label: '主观标签' },
  { key: 'effect' as const, label: '效果标签' },
  { key: 'structure' as const, label: '结构标签' },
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
        <span>{t('关联碎片 × {n}', { n: entry.related.length })}</span>
        <span className="e-arrow">→</span>
      </div>
    </a>
  )
}

function PersonCard({ person }: { person: Person }) {
  return (
    <a
      className={person.locked ? 'person-card locked' : 'person-card'}
      href={`#/person/${person.id}`}
      data-tint={person.tint}
    >
      <span className="avatar" aria-hidden="true">
        {person.locked ? '?' : person.name.slice(0, 1)}
      </span>
      <span className="person-body">
        <span className="p-name">
          {person.locked ? t('未解封') : person.name}
          {person.locked && (
            <span className="lock-tag">
              <IconLock size={10} /> {t('角落线')}
            </span>
          )}
        </span>
        <span className="p-role">{person.role}</span>
        {person.quote ? (
          <span className="p-quote">“{person.quote.text}”</span>
        ) : (
          <span className="p-quote dim">{t('这扇门暂时还关着。')}</span>
        )}
      </span>
    </a>
  )
}

function MiniFragment({ fragment }: { fragment: Fragment }) {
  return (
    <a className="mini-card" data-medium={fragment.medium} href={`#/fragment/${fragment.id}`}>
      <span className="mini-top">
        <span className="mono">{fragment.code}</span>
        <span className="mono mini-date">{fragment.date}</span>
      </span>
      <strong>{fragment.title}</strong>
      <span className="mini-sum">{fragment.summary}</span>
      <span className="mini-foot">
        <MediumBadge medium={fragment.medium} />
        <em>→</em>
      </span>
    </a>
  )
}

function relatedFragments(current: Fragment, limit = 3): Fragment[] {
  const scored = OPEN_FRAGMENTS.filter((f) => f.id !== current.id)
    .map((f) => {
      let score = 0
      for (const p of f.people) if (current.people.includes(p)) score += 2
      for (const e of f.entries) if (current.entries.includes(e)) score += 2
      for (const t of f.tags) if (current.tags.includes(t)) score += 1
      if (f.medium === current.medium) score += 0.5
      return { f, score }
    })
    .sort((a, b) => b.score - a.score || a.f.year - b.f.year)
  return scored.slice(0, limit).map((s) => s.f)
}

const SITE_NEWS = [
  {
    date: '2026.11.18',
    title: '右美沙芬列管',
    text: '右美沙芬列入管制。墙内买不到常用药，有人开始乱吃；墙外有人转去碰更危险的东西。南鸢把列管的功过从“三七开”改成了“一九开”。',
    href: '#/fragment/f06',
  },
  {
    date: '2026.11.12',
    title: '愈美片与普瑞巴林加强管制',
    text: '愈美片、普瑞巴林加强管制。药店货架空了一排；需要它们的人，也跟着买不到了。',
    href: '#/fragment/f06',
  },
]

export function HomePage() {
  const progress = useProgress()
  const last = getFragment(progress.last)
  const articles = ['e-yinlun', 'e-fenlun', 'e-huifushu'].map((id) => getEntry(id)).filter(Boolean) as Entry[]
  return (
    <>
      <section className="wiki-preface">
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
            <span aria-hidden="true">▶</span> {t('走入高原')}
          </a>
          {last ? (
            <a className="btn btn-ghost" href={`#/fragment/${last.id}`}>
              {t('继续上次 · {code} {title}', { code: last.code, title: last.title })}
            </a>
          ) : (
            <a className="btn btn-ghost" href="#/fragment/f00">
              {t('从头开始 · F-00')}
            </a>
          )}
        </div>
      </section>

      <div className="wiki-front-cards">
        <section className="wiki-panel wf-notices">
          <h3 className="wp-title">{t('站点公告')}</h3>
          <a className="wf-treaty-strip" href="#/entry/e-bukuosan">
            <span className="treaty-title">{t('OD 不扩散条约')}</span>
            <span className="treaty-desc">
              {t('2024 年 1 月立下的一份公约：od 的信息不往外传。它只撑了不到两年，到 2025 年夏天已经没人当回事。')}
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
                  <span className="news-date">{n.date}</span>
                  <div className="news-body">
                    <a className="news-title" href={n.href}>
                      {t(n.title)}
                    </a>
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

const MEDIUM_FILTERS: { value: 'all' | Medium; label: string }[] = [  { value: 'all', label: '全部介质' },
  { value: 'web', label: '网站' },
  { value: '3d', label: '3D' },
  { value: '2d', label: '2D' },
]

const STATUS_LABELS: Record<'all' | 'unread' | 'read' | 'archived', string> = {
  all: '全部状态',
  unread: '未读',
  read: '已读',
  archived: '已归档',
}

export function FragmentsPage({ initialMedium }: { initialMedium?: Medium } = {}) {
  const progress = useProgress()
  const [medium, setMedium] = useState<'all' | Medium>(initialMedium ?? 'all')
  const [status, setStatus] = useState<'all' | 'unread' | 'read' | 'archived'>('all')
  const [sort, setSort] = useState<'braid' | 'time' | 'scramble'>('braid')
  const [seed, setSeed] = useState(7)

  const list = useMemo(() => {
    const filtered = FRAGMENTS.filter((f) => {
      if (medium !== 'all' && f.medium !== medium) return false
      const isRead = progress.read.includes(f.id)
      const isArc = progress.archived.includes(f.id)
      if (status === 'unread') return !isRead
      if (status === 'read') return isRead
      if (status === 'archived') return isArc
      return true
    })
    if (sort === 'braid') {
      return [...filtered].sort((a, b) => (a.seq ?? 999) - (b.seq ?? 999) || a.year - b.year)
    }
    if (sort === 'time') {
      return [...filtered].sort((a, b) => a.year - b.year || (a.seq ?? 0) - (b.seq ?? 0))
    }
    return shuffle(filtered, seed)
  }, [medium, status, sort, seed, progress.read, progress.archived])

  return (
    <>
      <PageHead
        kicker={t('主线')}
        title={t('碎片')}
        desc={t('主线只有一条。按「合读」是几条线交错着往下走；也可以按时间排，或者换一批随机看。每片用什么形式讲，看它自己。')}
      />
      <ScrambleBoard showChips={false} />
      <div className="controls">
        <div className="seg" role="group" aria-label={t('按介质筛选')}>
          {MEDIUM_FILTERS.map((m) => (
            <button
              key={m.value}
              type="button"
              className={medium === m.value ? 'active' : undefined}
              onClick={() => setMedium(m.value)}
            >
              {t(m.label)}
            </button>
          ))}
        </div>
        <div className="seg" role="group" aria-label={t('按状态筛选')}>
          {(['all', 'unread', 'read', 'archived'] as const).map((s) => (
            <button
              key={s}
              type="button"
              className={status === s ? 'active' : undefined}
              onClick={() => setStatus(s)}
            >
              {t(STATUS_LABELS[s])}
            </button>
          ))}
        </div>
        <div className="seg" role="group" aria-label={t('排序')}>
          <button
            type="button"
            className={sort === 'braid' ? 'active' : undefined}
            onClick={() => setSort('braid')}
          >
            {t('合读')}
          </button>
          <button
            type="button"
            className={sort === 'time' ? 'active' : undefined}
            onClick={() => setSort('time')}
          >
            {t('按时间')}
          </button>
          <button
            type="button"
            className={sort === 'scramble' ? 'active' : undefined}
            onClick={() => setSort('scramble')}
          >
            {t('随机')}
          </button>
        </div>
        {sort === 'scramble' && (
          <button type="button" className="btn btn-ghost btn-sm" onClick={() => setSeed((s) => s + 1)}>
            <IconRefresh /> {t('换一批')}
          </button>
        )}
        <span className="controls-count">{t('共 {n} 片', { n: list.length })}</span>
      </div>
      {list.length === 0 ? (
        <div className="empty-panel">{t('没有符合条件的碎片。换一个筛选看看。')}</div>
      ) : (
        <>
          <div className="frag-head" aria-hidden="true">
            <span>{t('编号')}</span>
            <span>{t('日期')}</span>
            <span>{t('档案标题 / 摘要')}</span>
            <span>{t('介质 · 状态')}</span>
          </div>
          <div className="frag-list">
            {list.map((f) => {
            const isRead = progress.read.includes(f.id)
            const isArc = progress.archived.includes(f.id)
            return (
              <a key={f.id} className="frag-row" data-medium={f.medium} href={`#/fragment/${f.id}`}>
                <span className="f-code">{f.code}</span>
                <span className="f-date">{f.date}</span>
                <span className="frag-main">
                  <span className="f-title">
                    {f.arc && (
                      <span className="f-arc">
                        {t(f.arc.name)} · {f.arc.part}
                      </span>
                    )}
                    {f.title}
                    {f.locked && <IconLock size={13} />}
                  </span>
                  <span className="f-summary">{f.summary}</span>
                </span>
                <span className="frag-side">
                  <MediumBadge medium={f.medium} />
                  {isArc ? (
                    <Stamp tone="lime">{t('已归档')}</Stamp>
                  ) : isRead ? (
                    <Stamp tone="dim">{t('已读')}</Stamp>
                  ) : (
                    <Stamp tone="dim">{t('未读')}</Stamp>
                  )}
                  <span className="f-arrow">→</span>
                </span>
              </a>
            )
          })}
          </div>
        </>
      )}
    </>
  )
}

export function FragmentReader({ id }: { id?: string }) {
  const fragment = getFragment(id)
  const progress = useProgress()
  const [voice, setVoice] = useState<'a' | 'b'>('a')

  useEffect(() => {
    if (fragment && !fragment.locked) markRead(fragment.id)
  }, [fragment])

  if (!fragment) return <NotFound title={t('没有这片碎片')} />

  const archived = progress.archived.includes(fragment.id)
  const nextRandom = () => {
    const pool = OPEN_FRAGMENTS.filter((f) => f.id !== fragment.id)
    navigate(`/fragment/${pool[Math.floor(Math.random() * pool.length)].id}`)
  }
  const relatedPeople = fragment.people.map(getPerson).filter(Boolean) as Person[]
  const relatedEntries = fragment.entries.map(getEntry).filter(Boolean) as Entry[]
  const related = relatedFragments(fragment)
  const activeVoice = voice === 'a' ? fragment.dual?.a : fragment.dual?.b

  return (
    <div className="reader">
      <div className="reader-head">
        {!fragment.locked && (
          <div className="rate-module" aria-label={t('页面操作')}>
            <div className="rate-title">{t('页面操作')}</div>
            <button type="button" className="rate-btn" onClick={() => toggleArchive(fragment.id)}>
              {archived ? t('- 取消归档') : t('+ 归档页面')}
            </button>
            <button type="button" className="rate-btn" onClick={nextRandom}>
              {t('→ 随机下一片')}
            </button>
            <a className="rate-btn" href="#/fragments">
              {t('← 全部碎片')}
            </a>
          </div>
        )}
        <nav className="reader-crumb" aria-label={t('面包屑')}>
          <a href="#/">OverdoseWiki</a>
          <span>/</span>
          <a href="#/fragments">{t('碎片')}</a>
          <span>/</span>
          <span>
            {threadLabel(fragment.thread)} · {mediumLabel(fragment.medium)}
          </span>
          <span>/</span>
          <span className="mono">{fragment.code}</span>
        </nav>
        <div className="reader-tags">
          <MediumBadge medium={fragment.medium} />
          {fragment.arc && (
            <span className="chip arc-chip">
              {t(fragment.arc.name)} · {fragment.arc.part}
            </span>
          )}
          <span className="chip">{t('原属 · {thread}', { thread: threadLabel(fragment.thread) })}</span>
          <span className="chip mono">{fragment.date}</span>
          {archived && <Stamp tone="lime">{t('已归档')}</Stamp>}
        </div>
        <h1 className="reader-title">{fragment.title}</h1>
        <p className="reader-lead">{fragment.summary}</p>
      </div>

      <div className="reader-layout">
        <article className="paper">
          <span className="paper-stamp">
            {fragment.code} · {fragment.locked ? t('未解封') : t('档案')}
          </span>
          {fragment.locked ? (
            <div className="locked-body">
              <span className="locked-glyph">
                <IconLock size={22} />
              </span>
              <h2>{t('这页还没有被打开')}</h2>
              <p>{t('它属于角落线，一间 2D 的房间。门后有人在等，还没到开门的时候。')}</p>
            </div>
          ) : (
            <>
              <nav className="toc-box" aria-label={t('内容索引')}>
                <div className="toc-title">{t('内容索引')}</div>
                <ol>
                  <li>
                    <a href="#sec-body" onClick={(e) => scrollToSection(e, 'sec-body')}>
                      {t('正文')}
                    </a>
                  </li>
                  {fragment.dual && (
                    <li>
                      <a href="#sec-dual" onClick={(e) => scrollToSection(e, 'sec-dual')}>
                        {t('两种读法')}
                      </a>
                    </li>
                  )}
                  {fragment.scene && (
                    <li>
                      <a href="#sec-scene" onClick={(e) => scrollToSection(e, 'sec-scene')}>
                        {t('场景入口')}
                      </a>
                    </li>
                  )}
                  <li>
                    <a href="#sec-cite" onClick={(e) => scrollToSection(e, 'sec-cite')}>
                      {t('脚注')}
                    </a>
                  </li>
                  <li>
                    <a href="#sec-related" onClick={(e) => scrollToSection(e, 'sec-related')}>
                      {t('相关碎片')}
                    </a>
                  </li>
                </ol>
              </nav>
              <div id="sec-body" className="article-body">
                <Blocks blocks={fragment.body} />
              </div>
              {fragment.dual && (
                <section className="dual" id="sec-dual">
                  <header className="dual-head">
                    <h2>{fragment.dual.heading}</h2>
                    {fragment.dual.note && <p>{fragment.dual.note}</p>}
                  </header>
                  <div className="dual-tabs" role="tablist" aria-label={t('选择读法')}>
                    <button
                      type="button"
                      role="tab"
                      aria-selected={voice === 'a'}
                      className={voice === 'a' ? 'active' : undefined}
                      onClick={() => setVoice('a')}
                    >
                      {fragment.dual.a.label}
                    </button>
                    <button
                      type="button"
                      role="tab"
                      aria-selected={voice === 'b'}
                      className={voice === 'b' ? 'active' : undefined}
                      onClick={() => setVoice('b')}
                    >
                      {fragment.dual.b.label}
                    </button>
                  </div>
                  <div className="dual-voice" role="tabpanel">
                    <p>{activeVoice?.body}</p>
                    {activeVoice?.cite && <cite>{activeVoice.cite}</cite>}
                  </div>
                  <div className="dual-foot">{t('两种读法都保留在档案里。本站不裁判。')}</div>
                </section>
              )}
              {fragment.scene && (
                <a className="scene-cta" id="sec-scene" href={`#${fragment.scene}`}>
                  <img src="/media/willow-road.png" alt="" />
                  <span className="scene-cta-body">
                    <span className="scene-cta-kicker">{t('3D · 公众线 · 场景 00')}</span>
                    <strong>{t('走进柳岸')}</strong>
                    <span className="scene-cta-desc">{t('第一人称，可自由走动 · WASD + 鼠标')}</span>
                  </span>
                  <span className="scene-cta-go">{t('进入场景 →')}</span>
                </a>
              )}
              <div id="sec-cite">
                <Cites items={fragment.cite} />
              </div>
              <div className="page-tags">
                <span className="pt-label">{t('页面标签：')}</span>
                {fragment.tags.map((tag) => (
                  <span key={tag} className="ptag">
                    {tag}
                  </span>
                ))}
              </div>
              <div className="page-meta-line">
                {t('最后修订：2026.12.21 · {code} · {format}介质', {
                  code: fragment.code,
                  format: mediumLabel(fragment.medium),
                })}
              </div>
            </>
          )}
        </article>

        <aside className="reader-aside">
          <div className="aside-card">
            <div className="aside-title">{t('碎片')}</div>
            <dl className="kv">
              {fragment.arc && (
                <div>
                  <dt>{t('合读')}</dt>
                  <dd>
                    {t(fragment.arc.name)} · {fragment.arc.part}
                  </dd>
                </div>
              )}
              <div>
                <dt>{t('编号')}</dt>
                <dd>{fragment.code}</dd>
              </div>
              <div>
                <dt>{t('日期')}</dt>
                <dd>{fragment.date}</dd>
              </div>
              <div>
                <dt>{t('介质')}</dt>
                <dd>
                  {mediumLabel(fragment.medium)} · {mediumEnLabel(fragment.medium)}
                </dd>
              </div>
              <div>
                <dt>{t('原属')}</dt>
                <dd>{threadLabel(fragment.thread)}</dd>
              </div>
              <div>
                <dt>{t('状态')}</dt>
                <dd>{fragment.locked ? t('未解封') : archived ? t('已归档') : t('已读')}</dd>
              </div>
            </dl>
          </div>
          {relatedPeople.length > 0 && (
            <div className="aside-card">
              <div className="aside-title">{t('人物')}</div>
              <div className="aside-list">
                {relatedPeople.map((p) => (
                  <a key={p.id} className="aside-link" href={`#/person/${p.id}`}>
                    <span>{p.name}</span>
                    <em>→</em>
                  </a>
                ))}
              </div>
            </div>
          )}
          {relatedEntries.length > 0 && (
            <div className="aside-card">
              <div className="aside-title">{t('词条')}</div>
              <div className="aside-list">
                {relatedEntries.map((e) => (
                  <a key={e.id} className="aside-link" href={`#/entry/${e.id}`}>
                    <span>{e.title}</span>
                    <em>→</em>
                  </a>
                ))}
              </div>
            </div>
          )}
        </aside>
      </div>

      {related.length > 0 && (
        <section className="related" id="sec-related">
          <SectionHead kicker={t('同一主线')} title={t('散落在旁边的碎片')} />
          <div className="mini-grid">
            {related.map((f) => (
              <MiniFragment key={f.id} fragment={f} />
            ))}
          </div>
        </section>
      )}
    </div>
  )
}

export function EntriesPage({ initialCat }: { initialCat?: string } = {}) {
  const categories: Entry['category'][] = ['药品', '主观效应', '术语', '文章', '学科引论']
  const active = categories.find((c) => c === initialCat) ?? null
  const shown = active ? [active] : categories
  return (
    <>
      {shown.map((cat) => {
        const items = ENTRIES.filter((e) => e.category === cat)
        if (items.length === 0) return null
        return (
          <section className="section" key={cat}>
            <div className="group-head">
              <span className="group-cat">{t(cat)}</span>
              <span className="group-line" />
              <span className="group-count">{String(items.length).padStart(2, '0')}</span>
            </div>
            <div className={cat === '药品' ? 'card-grid card-grid-drugs' : 'card-grid'}>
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
  const entry = getEntry(id)
  if (!entry) return <NotFound title={t('没有这个词条')} />
  const people = entry.people.map(getPerson).filter(Boolean) as Person[]
  const isDrug = !!(entry.drugTags && entry.drugMeta)
  const backlinks = FRAGMENTS.filter(
    (f) => !f.locked && (f.entries.includes(entry.id) || entry.related.includes(f.id)),
  )
  return (
    <div className="reader">
      <div className="reader-head">
        <nav className="reader-crumb" aria-label={t('面包屑')}>
          <a href="#/entries">{t('词条')}</a>
          <span>/</span>
          <span>{t(entry.category)}</span>
          <span>/</span>
          <span className="mono">{entry.code}</span>
        </nav>
        <div className="reader-tags">
          <span className="chip">{t(entry.category)}</span>
          <span className="chip mono">{entry.code}</span>
        </div>
        <h1 className="reader-title">{entry.title}</h1>
        {entry.drugTags && entry.drugMeta ? (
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
                  <img src={form.image} alt={`${entry.title} ${form.name}`} width={192} height={192} />
                  <figcaption>
                    {t(form.name)} · {entry.drugMeta?.code}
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
        )}
      </div>
      <div className={isDrug ? 'reader-layout drug-reader-layout' : 'reader-layout'}>
        <article className="paper">
          <span className="paper-stamp">{t('词条')} · {entry.code}</span>
          {entry.drugTags && entry.drugMeta && <h2 className="drug-desc-title">{t('药品描述')}</h2>}
          <Blocks blocks={entry.body} />
        </article>
        {!isDrug && (
          <aside className="reader-aside">
            <div className="aside-card">
              <div className="aside-title">{t('词条')}</div>
              <dl className="kv">
                <div>
                  <dt>{t('分类')}</dt>
                  <dd>{t(entry.category)}</dd>
                </div>
                <div>
                  <dt>{t('编码')}</dt>
                  <dd>{entry.code}</dd>
                </div>
                <div>
                  <dt>{t('出现于')}</dt>
                  <dd>{t('{n} 片碎片', { n: backlinks.length })}</dd>
                </div>
              </dl>
            </div>
            {people.length > 0 && (
              <div className="aside-card">
                <div className="aside-title">{t('人物')}</div>
                <div className="aside-list">
                  {people.map((p) => (
                    <a key={p.id} className="aside-link" href={`#/person/${p.id}`}>
                      <span>{p.name}</span>
                      <em>→</em>
                    </a>
                  ))}
                </div>
              </div>
            )}
            {backlinks.length > 0 && (
              <div className="aside-card">
                <div className="aside-title">{t('碎片')}</div>
                <div className="aside-list">
                  {backlinks.map((f) => (
                    <a key={f.id} className="aside-link" href={`#/fragment/${f.id}`}>
                      <span>{f.title}</span>
                      <em>{f.code} →</em>
                    </a>
                  ))}
                </div>
              </div>
            )}
          </aside>
        )}
      </div>
    </div>
  )
}

export function PeoplePage() {
  return (
    <>
      <PageHead
        kicker={t('人物')}
        title={t('被记录的人')}
        desc={t('这些人是靠证词、聊天记录和旁人的回忆拼出来的，不是设定集里的角色。他们照顾过人，也伤过人；会辩解，也会自保。')}
      />
      <div className="card-grid">
        {PEOPLE.map((p) => (
          <PersonCard key={p.id} person={p} />
        ))}
      </div>
    </>
  )
}

export function PersonReader({ id }: { id?: string }) {
  const person = getPerson(id)
  if (!person) return <NotFound title={t('没有这个人')} />
  const related = person.related.map(getFragment).filter(Boolean) as Fragment[]
  const entries = person.entries.map(getEntry).filter(Boolean) as Entry[]
  return (
    <div className="reader">
      <div className="reader-head">
        <nav className="reader-crumb" aria-label={t('面包屑')}>
          <a href="#/people">{t('人物')}</a>
          <span>/</span>
          <span>{person.role}</span>
          <span>/</span>
          <span className="mono">{person.code}</span>
        </nav>
        <div className="reader-tags">
          <span className="chip">{person.role}</span>
          <span className="chip mono">{person.code}</span>
          {person.locked && <Stamp tone="red">{t('未解封')}</Stamp>}
        </div>
        <h1 className="reader-title">
          {person.locked ? t('未解封') : person.name}
          {person.alias && <span className="title-alias"> / {person.alias}</span>}
        </h1>
        {person.quote && (
          <p className="reader-lead person-lead">
            “{person.quote.text}”
            {person.quote.cite && <cite> — {person.quote.cite}</cite>}
          </p>
        )}
      </div>
      <div className="reader-layout">
        <article className="paper">
          <span className="paper-stamp">{t('人物')} · {person.code}</span>
          {person.locked ? (
            <div className="locked-body">
              <span className="locked-glyph">
                <IconLock size={22} />
              </span>
              <h2>{t('档案未解封')}</h2>
              <p>{t('这个人物属于角落线。等 2D 的那间房间准备好，档案会出现在主线里。')}</p>
            </div>
          ) : (
            person.body.map((p, i) => <p key={i}>{p}</p>)
          )}
        </article>
        <aside className="reader-aside">
          <div className="aside-card">
            <div className="aside-title">{t('人物')}</div>
            <dl className="kv">
              <div>
                <dt>{t('编号')}</dt>
                <dd>{person.code}</dd>
              </div>
              <div>
                <dt>{t('身份')}</dt>
                <dd>{person.role}</dd>
              </div>
              {person.alias && (
                <div>
                  <dt>{t('别称')}</dt>
                  <dd>{person.alias}</dd>
                </div>
              )}
            </dl>
          </div>
          {related.length > 0 && (
            <div className="aside-card">
              <div className="aside-title">{t('碎片')}</div>
              <div className="aside-list">
                {related.map((f) => (
                  <a key={f.id} className="aside-link" href={`#/fragment/${f.id}`}>
                    <span>{f.title}</span>
                    <em>{f.code} →</em>
                  </a>
                ))}
              </div>
            </div>
          )}
          {entries.length > 0 && (
            <div className="aside-card">
              <div className="aside-title">{t('词条')}</div>
              <div className="aside-list">
                {entries.map((e) => (
                  <a key={e.id} className="aside-link" href={`#/entry/${e.id}`}>
                    <span>{e.title}</span>
                    <em>→</em>
                  </a>
                ))}
              </div>
            </div>
          )}
        </aside>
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
    { value: 'sm', label: '小' },
    { value: 'md', label: '中' },
    { value: 'lg', label: '大' },
  ]
  return (
    <>
      <PageHead
        kicker={t('设置')}
        title={t('设置')}
        desc={t('所有设置与进度只保存在这台设备的浏览器里，不会上传到任何地方。')}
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
                  size: t({ sm: '小', md: '中', lg: '大' }[progress.fontSize]),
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
                中文
              </button>
              <button
                type="button"
                className={progress.locale === 'en' ? 'active' : undefined}
                onClick={() => patchProgress({ locale: 'en' })}
              >
                English
              </button>
            </div>
          </div>
        </section>

        <section className="panel">
          <h3>{t('本地进度')}</h3>
          <p className="panel-desc">{t('阅读与归档状态保存在本机；清除浏览器数据后会丢失。')}</p>
          <div className="row">
            <div className="row-label">
              <b>{t('已读 / 已归档')}</b>
              <span>
                {t('{r} 片已读 · {a} 片已归档', { r: progress.read.length, a: progress.archived.length })}
              </span>
            </div>
          </div>
          <div className="row">
            <div className="row-label">
              <b>{t('清除本地进度')}</b>
              <span>{t('重置已读、归档、剧情进度与上次阅读位置；清除后回到首次进入状态')}</span>
            </div>
            <button
              type="button"
              className={confirmClear ? 'btn btn-danger btn-sm' : 'btn btn-ghost btn-sm'}
              onClick={() => {
                if (confirmClear) {
                  clearProgress()
                  setConfirmClear(false)
                } else {
                  setConfirmClear(true)
                }
              }}
            >
              {confirmClear ? t('再点一次确认清除') : t('清除进度')}
            </button>
          </div>
        </section>

        <section className="panel">
          <h3>{t('键盘')}</h3>
          <p className="panel-desc">{t('界面快捷键。')}</p>
          <div className="key-list">
            <div>
              <kbd>/</kbd>
              <kbd>Ctrl</kbd>+<kbd>K</kbd>
              <span>{t('打开搜索')}</span>
            </div>
            <div>
              <kbd>↑</kbd>
              <kbd>↓</kbd>
              <span>{t('选择搜索结果')}</span>
            </div>
            <div>
              <kbd>Enter</kbd>
              <span>{t('打开选中的档案')}</span>
            </div>
            <div>
              <kbd>Esc</kbd>
              <span>{t('关闭搜索 / 释放 3D 场景鼠标')}</span>
            </div>
          </div>
        </section>

        <section className="panel">
          <h3>{t('关于')}</h3>
          <p className="panel-desc">{t('OverdoseWiki · 千禧像素重构版 v0.3。')}</p>
          <div className="row">
            <div className="row-label">
              <b>{t('档案规模')}</b>
              <span>
                {t('{f} 片碎片 · {e} 个词条 · {p} 位人物', {
                  f: FRAGMENTS.length,
                  e: ENTRIES.length,
                  p: PEOPLE.length,
                })}
              </span>
            </div>
          </div>
          <div className="row">
            <div className="row-label">
              <b>{t('字体')}</b>
              <span>{t('GNU Unifont 16px 子集（正文/界面）· Fusion Pixel 12（小标签）')}</span>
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
      <a className="btn btn-primary" href="#/">
        {t('回到首页 →')}
      </a>
    </div>
  )
}
