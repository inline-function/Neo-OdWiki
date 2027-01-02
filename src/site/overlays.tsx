import { TEXT } from '../texts/text'
import { useEffect, useRef, useState } from 'react'
import { canAccess, type AccessLevel } from './access'
import { t } from './i18n'
import { navigate } from './router'
import { buildPageSearchIndex } from './searchIndex'
import { patchProgress } from './store'
import { IconSearch } from './ui'

const CONSENT_SECTIONS = [
  {
    no: '01',
    title: TEXT.ui["虚构与改编"].zh,
    text: TEXT.ui["本作根据真实文本与故事改编，但和现实不完全一样。人物、对话、情节做过故事化处理，有些药理设定是虚构的。这些话只说一次，之后不再提醒。"].zh,
  },
  {
    no: '02',
    title: TEXT.ui["心理与内容警告"].zh,
    text: TEXT.ui["本作包含精神痛苦、自杀、自残、血腥、药物滥用和死亡的描写，也可能有强暗示、会触发不适的段落。如果你现在状态不太好，先想清楚要不要继续；难受的话，找身边信得过的人说一声。"].zh,
  },
  {
    no: '03',
    title: TEXT.ui["隐私与边界"].zh,
    text: TEXT.ui["这里没有服务器，没有账号，不收集也不上传你输入的东西；进度和设置只留在本机浏览器，清除浏览器数据后会丢。页面上的药名、数字和做法都只是故事，不是让你照着做的指南；这里也不提供获取渠道。"].zh,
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
            <i>{TEXT.overlays.ConsentModal}</i>
            <i>{TEXT.overlays.ConsentModal_2}</i>
            <i>{TEXT.overlays.ConsentModal_3}</i>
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

export function SearchOverlay({
  onClose,
  accessLevel,
}: {
  onClose: () => void
  accessLevel: AccessLevel
}) {
  const [q, setQ] = useState('')
  const [active, setActive] = useState(0)
  const inputRef = useRef<HTMLInputElement>(null)

  const allHits = buildPageSearchIndex().filter((hit) => canAccess(hit.requiredLevel, accessLevel))
  const query = q.trim().toLowerCase()
  const results = query
    ? allHits.filter((h) => h.haystack.includes(query)).slice(0, 14)
    : allHits.filter((h) => h.suggested).slice(0, 5)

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
            {TEXT.overlays.SearchOverlay}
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
              placeholder={t('搜索公告、新闻、部门…')}
              aria-label={t('搜索档案')}
              spellCheck={false}
            />
            <button type="button" className="search-esc" onClick={onClose}>
              {TEXT.overlays.SearchOverlay_2}
            </button>
          </div>
          <div className="search-results" role="listbox">
            {!q.trim() && <div className="search-group-label">{t('从这些页面开始')}</div>}
            {results.length === 0 && (
              <div className="search-empty">
                {t('没找到和「{q}」有关的页面。', { q: q.trim() })}
                <br />
                {t('试试：简介 / 部门 / 公告 / 新闻')}
              </div>
            )}
            {results.map((hit, i) => (
              <button
                key={hit.id}
                type="button"
                role="option"
                aria-selected={i === active}
                className={i === active ? 'search-result active' : 'search-result'}
                onMouseEnter={() => setActive(i)}
                onClick={() => {
                  navigate(hit.to)
                  onClose()
                }}
              >
                <span className="sr-kind">{hit.kindLabel}</span>
                <span className="sr-main">
                  <span className="sr-title">{hit.title}</span>
                  <span className="sr-meta">{hit.meta}</span>
                </span>
                <span className="sr-arrow">{TEXT.overlays.SearchOverlay_3}</span>
              </button>
            ))}
          </div>
          <div className="search-foot">
            <span>
              <kbd>{TEXT.overlays.SearchOverlay_4}</kbd>
              <kbd>{TEXT.overlays.SearchOverlay_5}</kbd> {t('选择')}
            </span>
            <span>
              <kbd>{TEXT.overlays.SearchOverlay_6}</kbd> {t('打开')}
            </span>
            <span>
              <kbd>{TEXT.overlays.SearchOverlay_7}</kbd> {t('关闭')}
            </span>
          </div>
        </div>
      </div>
    </div>
  )
}
