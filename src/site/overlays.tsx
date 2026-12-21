import { useEffect, useRef, useState } from 'react'
import { ENTRIES, FRAGMENTS, PEOPLE, type Medium } from './content'
import { getLocale, mediumLabel, t } from './i18n'
import { navigate } from './router'
import { patchProgress } from './store'
import { IconSearch } from './ui'

const CONSENT_SECTIONS = [
  {
    no: '01',
    title: '虚构与改编',
    text: '本作根据真实文本与故事改编，但和现实不完全一样。人物、对话、情节做过故事化处理，有些药理设定是虚构的。这些话只说一次，之后不再提醒。',
  },
  {
    no: '02',
    title: '心理与内容警告',
    text: '本作包含精神痛苦、自杀、自残、血腥、药物滥用和死亡的描写，也可能有强暗示、会触发不适的段落。如果你现在状态不太好，先想清楚要不要继续；难受的话，找身边信得过的人说一声。',
  },
  {
    no: '03',
    title: '隐私与边界',
    text: '这里没有服务器，没有账号，不收集也不上传你输入的东西；进度和设置只留在本机浏览器，清除浏览器数据后会丢。页面上的药名、数字和做法都只是故事，不是让你照着做的指南；这里也不提供获取渠道。',
  },
]

export function ConsentModal() {
  const btnRef = useRef<HTMLButtonElement>(null)
  useEffect(() => {
    btnRef.current?.focus()
  }, [])
  return (
    <div className="overlay overlay-consent" role="dialog" aria-modal="true" aria-labelledby="consent-title">
      <div className="win consent-win">
        <div className="win-bar" aria-hidden="true">
          <span className="win-title">{t('ODW // 游玩声明 v1 — odw.local/start')}</span>
          <span className="win-btns">
            <i>_</i>
            <i>□</i>
            <i>×</i>
          </span>
        </div>
        <div className="win-body consent paper">
          <span className="paper-stamp">{t('先读后入 · 仅此一次')}</span>
          <div className="consent-top">
            <span className="consent-kicker">{t('ODW // 游玩声明 v1 · 仅首次进入时出现')}</span>
            <h2 id="consent-title" className="consent-title">
              {t('在被记录之前')}
            </h2>
            <p className="consent-lead">
              {t('进去之前，三件事先看完。这份说明只在第一次进入时出现，之后站内不再提醒。')}
            </p>
          </div>
          <div className="consent-grid">
            {CONSENT_SECTIONS.map((s) => (
              <section key={s.no} className="consent-sec">
                <div className="consent-sec-head">
                  <span className="consent-no">{s.no}</span>
                  <h3>{t(s.title)}</h3>
                </div>
                <p>{t(s.text)}</p>
              </section>
            ))}
          </div>
          <div className="consent-foot">
            <button ref={btnRef} type="button" className="btn btn-ink" onClick={() => patchProgress({ consent: true })}>
              {t('我已知情 · 进入档案 →')}
            </button>
            <span className="consent-note">{t('仅首次进入时出现 · 清除本地存档后会再出现一次 · 进度只留在本机')}</span>
          </div>
        </div>
      </div>
    </div>
  )
}

interface Hit {
  kind: 'fragment' | 'entry' | 'person'
  id: string
  title: string
  meta: string
  haystack: string
  to: string
  medium?: Medium
  locked?: boolean
}

function buildHits(): Hit[] {
  return [
    ...FRAGMENTS.map((f) => ({
      kind: 'fragment' as const,
      id: f.id,
      title: f.title,
      meta: `${f.code} · ${f.date} · ${mediumLabel(f.medium)}`,
      haystack: `${f.code} ${f.title} ${f.summary} ${f.date} ${f.tags.join(' ')} ${mediumLabel(f.medium)}`.toLowerCase(),
      to: `/fragment/${f.id}`,
      medium: f.medium,
      locked: f.locked,
    })),
    ...ENTRIES.map((e) => ({
      kind: 'entry' as const,
      id: e.id,
      title: e.title,
      meta: `${e.code} · ${e.category}`,
      haystack: `${e.code} ${e.title} ${e.summary} ${e.category} ${e.drugMeta ? `${e.drugMeta.code} ${e.drugMeta.schedule}` : ''} ${e.drugTags ? Object.values(e.drugTags).flat().join(' ') : ''}`.toLowerCase(),
      to: `/entry/${e.id}`,
    })),
    ...PEOPLE.map((p) => ({
      kind: 'person' as const,
      id: p.id,
      title: p.name,
      meta: `${p.code} · ${p.role}`,
      haystack: `${p.code} ${p.name} ${p.role} ${p.alias ?? ''}`.toLowerCase(),
      to: `/person/${p.id}`,
      locked: p.locked,
    })),
  ]
}

function hitKindLabel(kind: Hit['kind']): string {
  if (getLocale() === 'en') {
    return kind === 'fragment' ? 'Fragment' : kind === 'entry' ? 'Entry' : 'Person'
  }
  return kind === 'fragment' ? '碎片' : kind === 'entry' ? '词条' : '人物'
}

export function SearchOverlay({ onClose }: { onClose: () => void }) {
  const [q, setQ] = useState('')
  const [active, setActive] = useState(0)
  const inputRef = useRef<HTMLInputElement>(null)

  const allHits = buildHits()
  const query = q.trim().toLowerCase()
  const results = query
    ? allHits.filter((h) => h.haystack.includes(query)).slice(0, 14)
    : allHits.filter((h) => h.kind === 'fragment' && !h.locked).slice(0, 5)

  useEffect(() => {
    inputRef.current?.focus()
  }, [])

  useEffect(() => {
    setActive(0)
  }, [q])

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault()
        onClose()
      } else if (e.key === 'ArrowDown') {
        e.preventDefault()
        setActive((i) => (results.length ? (i + 1) % results.length : 0))
      } else if (e.key === 'ArrowUp') {
        e.preventDefault()
        setActive((i) => (results.length ? (i - 1 + results.length) % results.length : 0))
      } else if (e.key === 'Enter') {
        const hit = results[active]
        if (hit) {
          e.preventDefault()
          navigate(hit.to)
          onClose()
        }
      }
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [results, active, onClose])

  return (
    <div
      className="overlay overlay-search"
      role="dialog"
      aria-modal="true"
      aria-label={t('搜索档案')}
      onMouseDown={onClose}
    >
      <div className="win search-win" onMouseDown={(e) => e.stopPropagation()}>
        <div className="win-bar">
          <span className="win-title">{t('搜索 — odw.local')}</span>
          <button type="button" className="win-close" onClick={onClose} aria-label={t('关闭搜索')}>
            ×
          </button>
        </div>
        <div className="win-body search-panel">
          <div className="search-bar">
            <IconSearch size={16} />
            <input
              ref={inputRef}
              className="search-input"
              value={q}
              onChange={(e) => setQ(e.target.value)}
              placeholder={t('搜索碎片、词条、人物……')}
              aria-label={t('搜索档案')}
              spellCheck={false}
            />
            <button type="button" className="search-esc" onClick={onClose}>
              ESC
            </button>
          </div>
          <div className="search-results" role="listbox">
            {!q.trim() && <div className="search-group-label">{t('从这些碎片开始')}</div>}
            {results.length === 0 && (
              <div className="search-empty">
                {t('没找到和「{q}」有关的档案。', { q: q.trim() })}
                <br />
                {t('试试：余晖 / 不扩散 / 后藤 / 柳岸')}
              </div>
            )}
            {results.map((hit, i) => (
              <button
                key={hit.kind + hit.id}
                type="button"
                role="option"
                aria-selected={i === active}
                className={i === active ? 'search-result active' : 'search-result'}
                onMouseEnter={() => setActive(i)}
                onClick={() => {
                  navigate(hit.to)
                  onClose()
                }}
                data-medium={hit.medium}
              >
                <span className="sr-kind">{hitKindLabel(hit.kind)}</span>
                <span className="sr-main">
                  <span className="sr-title">
                    {hit.title}
                    {hit.locked && <span className="sr-lock">{t('未解封')}</span>}
                  </span>
                  <span className="sr-meta">{hit.meta}</span>
                </span>
                <span className="sr-arrow">→</span>
              </button>
            ))}
          </div>
          <div className="search-foot">
            <span>
              <kbd>↑</kbd>
              <kbd>↓</kbd> {t('选择')}
            </span>
            <span>
              <kbd>Enter</kbd> {t('打开')}
            </span>
            <span>
              <kbd>Esc</kbd> {t('关闭')}
            </span>
          </div>
        </div>
      </div>
    </div>
  )
}
