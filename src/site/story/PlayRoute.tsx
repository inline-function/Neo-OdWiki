import { TEXT, formatGameText } from '../../texts/text'
import { useCallback, useEffect, useMemo, useRef, useState, type MouseEvent } from 'react'
import { asset } from '../asset'
import { ConsentModal } from '../overlays'
import { t } from '../i18n'
import { patchProgress, resetStory, resetStoryChapter, saveStoryChapter, useProgress } from '../store'
import {
  appendLog,
  firstBeatId,
  flattenBeats,
  getChapter,
  getNextChapter,
  lastBeatId,
  locateBeat,
  nextBeatId,
  resolveResumeBeat,
} from './engine'
import { MINI_GAME_REGISTRY, type MiniGameResult } from './mini-games/registry'
import { getStoryBeatText, getStoryChapterMeta, getStorySceneMeta, localizeBeat, localizeSceneInserts } from './localize'
import { CastPreview } from './CastPreview'
import { StoryGate } from './StoryGate'
import { StoryInsertCard } from './StoryInsert'
import { getSpeakerPortrait, PORTRAIT_SPEAKERS } from './cast'
import { useBgm } from '../audio/useBgm'
import { getSceneTrack } from '../audio/tracks'
import { clearAutoContinue, markAutoContinue, peekAutoContinue } from './flow'
import {
  STORY_WHO_NAME,
  STORY_WHO_TONE,
  type StoryChoiceOption,
  type StoryEmote,
  type StoryFilter,
  type StoryFlags,
  type StoryLineBeat,
  type StoryLogEntry,
  type StorySpeaker,
  type StoryWho,
} from './types'
import './story.css'

type Mode = 'cover' | 'stage' | 'end'

const NO_GLITCH_SCENES = new Set(['fin-s2', 'fin-s3'])

const TYPING_MS = 34
const PAUSE_SENTENCE = 190
const PAUSE_CLAUSE = 80
const PAUSE_BREATH = 55

const SPEAKER_AVATAR: Record<Exclude<StoryWho, 'narrator'>, string> = {
  goto: asset('/media/story/av-goto.png'),
  higan: asset('/media/story/av-higan.png'),
  ayaka: asset('/media/story/av-ayaka.png'),
  ayakaSister: asset('/media/story/av-sister.png'),
  sister: asset('/media/story/av-sister.png'),
  police: asset('/media/story/av-police.png'),
  youzai: asset('/media/story/av-youzai.png'),
  xiaoyu: asset('/media/story/av-xiaoyu.png'),
}

const EMOTE_GLYPH: Record<StoryEmote, string> = {
  question: '?',
  exclaim: '!',
  dots: '…',
  heart: '♥',
}

function typingDelay(ch: string, next: string | undefined): number {
  if (ch === '…') return next === '…' ? TYPING_MS : PAUSE_SENTENCE + 40
  if ('。！？.!?'.includes(ch)) return PAUSE_SENTENCE
  if ('，、；：,;:'.includes(ch)) return PAUSE_CLAUSE
  if (ch === '—') return PAUSE_BREATH
  return TYPING_MS
}

function usePrefersReducedMotion(): boolean {
  const [prefers, setPrefers] = useState(() => {
    if (typeof window === 'undefined' || !window.matchMedia) return false
    return window.matchMedia('(prefers-reduced-motion: reduce)').matches
  })
  useEffect(() => {
    if (typeof window === 'undefined' || !window.matchMedia) return
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)')
    const onChange = () => setPrefers(mq.matches)
    mq.addEventListener?.('change', onChange)
    return () => mq.removeEventListener?.('change', onChange)
  }, [])
  return prefers
}

function initialFromSave(
  chapterId: string | undefined,
  save: { at: string; done: boolean; flags: StoryFlags; log: StoryLogEntry[] } | undefined,
) {
  const chapter = chapterId ? getChapter(chapterId) : undefined
  if (!chapter) return { mode: 'cover' as Mode, id: '', flags: {}, log: [] as StoryLogEntry[] }
  if (!save || !save.at) {
    return { mode: 'cover' as Mode, id: firstBeatId(chapter), flags: {}, log: [] as StoryLogEntry[] }
  }
  if (save.done) {
    return {
      mode: 'end' as Mode,
      id: resolveResumeBeat(chapter, save.at),
      flags: save.flags ?? {},
      log: save.log ?? [],
    }
  }
  const id = resolveResumeBeat(chapter, save.at)
  const loc = locateBeat(chapter, id)
  const log = loc?.beat.kind === 'line' ? appendLog(save.log ?? [], { id }) : save.log ?? []
  return { mode: 'stage' as Mode, id, flags: save.flags ?? {}, log }
}

function StoryPlayer({ chapterId = 'higan' }: { chapterId?: string }) {
  const progress = useProgress()
  const chapter = getChapter(chapterId)
  const prefersReduce = usePrefersReducedMotion()
  const reduceMotion = progress.reduceMotion || prefersReduce

  const saved = progress.story.chapters[chapterId]
  const autoStart = useMemo(() => !!chapter && peekAutoContinue(chapterId), []) // eslint-disable-line react-hooks/exhaustive-deps
  const initial = useMemo(() => {
    if (autoStart && chapter) {
      const id = firstBeatId(chapter)
      return { mode: 'stage' as Mode, id, flags: {} as StoryFlags, log: [{ id }] as StoryLogEntry[] }
    }
    return initialFromSave(chapterId, saved)
  }, []) // eslint-disable-line react-hooks/exhaustive-deps

  const [mode, setMode] = useState<Mode>(initial.mode)
  const [currentId, setCurrentId] = useState(initial.id)
  const [flags, setFlags] = useState<StoryFlags>(initial.flags)
  const [log, setLog] = useState<StoryLogEntry[]>(initial.log)
  const [visible, setVisible] = useState(0)
  const [typing, setTyping] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)
  const [backlogOpen, setBacklogOpen] = useState(false)
  const [menuConfirmReset, setMenuConfirmReset] = useState(false)
  const [chapterCut, setChapterCut] = useState(autoStart)

  const timerRef = useRef<number | null>(null)
  const menuFirstRef = useRef<HTMLButtonElement>(null)
  const backlogCloseRef = useRef<HTMLButtonElement>(null)

  const stopTimer = useCallback(() => {
    if (timerRef.current !== null) {
      window.clearTimeout(timerRef.current)
      timerRef.current = null
    }
  }, [])

  const loc = useMemo(() => (chapter ? locateBeat(chapter, currentId) : null), [chapter, currentId])
  const beat = loc?.beat
  const scene = loc?.scene
  const localizedBeat = useMemo(
    () => (chapter && beat ? localizeBeat(chapter.id, beat, progress.locale) : undefined),
    [chapter, beat, progress.locale],
  )
  const sceneInserts = useMemo(
    () => (scene ? localizeSceneInserts(scene, progress.locale) : []),
    [scene, progress.locale],
  )
  const sceneBeatIds = useMemo(() => scene?.beats.map((b) => b.id) ?? [], [scene])
  useBgm(
    chapter && (mode === 'stage' || mode === 'end') ? getSceneTrack(chapter.id, scene?.id) : null,
    progress.storyMusic,
  )
  const currentBeatIndex = sceneBeatIds.indexOf(currentId)
  const activeInsert = useMemo(
    () =>
      sceneInserts.find((ins) => {
        const fromIdx = sceneBeatIds.indexOf(ins.from)
        const toIdx = sceneBeatIds.indexOf(ins.to)
        return fromIdx >= 0 && toIdx >= fromIdx && currentBeatIndex >= fromIdx && currentBeatIndex <= toIdx
      }),
    [sceneInserts, sceneBeatIds, currentBeatIndex],
  )
  const lineText = localizedBeat?.kind === 'line' ? localizedBeat.text : ''
  const chars = useMemo(() => Array.from(lineText), [lineText])
  const fullLineDone = beat?.kind !== 'line' || visible >= chars.length

  const persist = useCallback(
    (nextAt: string, nextDone: boolean, nextFlags: StoryFlags, nextLog: StoryLogEntry[]) => {
      if (!chapter) return
      saveStoryChapter(chapter.id, { at: nextAt, done: nextDone, flags: nextFlags, log: nextLog })
    },
    [chapter],
  )

  useEffect(() => {
    if (!autoStart || !chapter) return
    clearAutoContinue(chapter.id)
    const id = firstBeatId(chapter)
    saveStoryChapter(chapter.id, { at: id, done: false, flags: {}, log: [{ id }] })
  }, []) // eslint-disable-line react-hooks/exhaustive-deps

  useEffect(() => {
    if (!chapterCut) return
    const timer = window.setTimeout(() => setChapterCut(false), 1250)
    return () => window.clearTimeout(timer)
  }, [chapterCut])

  const completeTyping = useCallback(() => {
    stopTimer()
    setVisible(chars.length)
    setTyping(false)
  }, [chars.length, stopTimer])

  // typewriter for the current line (re-runs when the localized text changes, e.g. locale switch)
  useEffect(() => {
    stopTimer()
    if (mode !== 'stage' || !localizedBeat || localizedBeat.kind !== 'line' || chapterCut) {
      setVisible(0)
      setTyping(false)
      return
    }
    if (reduceMotion) {
      setVisible(chars.length)
      setTyping(false)
      return
    }
    setVisible(0)
    setTyping(true)
    let cancelled = false
    let i = 0
    const step = () => {
      if (cancelled) return
      i += 1
      if (i >= chars.length) {
        timerRef.current = null
        setVisible(chars.length)
        setTyping(false)
        return
      }
      setVisible(i)
      timerRef.current = window.setTimeout(step, typingDelay(chars[i - 1], chars[i]))
    }
    timerRef.current = window.setTimeout(step, TYPING_MS)
    return () => {
      cancelled = true
      stopTimer()
    }
  }, [mode, currentId, localizedBeat, chars, reduceMotion, stopTimer, chapterCut])

  // focus management for overlays
  useEffect(() => {
    if (menuOpen) menuFirstRef.current?.focus()
  }, [menuOpen])
  useEffect(() => {
    if (backlogOpen) backlogCloseRef.current?.focus()
  }, [backlogOpen])

  // warm the scene art so scene changes don't flash
  useEffect(() => {
    if (!chapter) return
    const urls = new Set(
      chapter.scenes.filter((s) => s.motif !== 'void').map((s) => asset(`/media/story/bg-${s.motif}.png`)),
    )
    urls.add(asset('/media/story/bg-cover.png'))
    PORTRAIT_SPEAKERS.forEach((speaker) => {
      const p = getSpeakerPortrait(speaker)
      if (p) {
        urls.add(p.sprite)
        urls.add(p.face)
      }
    })
    chapter.scenes.forEach((s) => {
      Object.entries(s.mood ?? {}).forEach(([who, expr]) => {
        if (!expr || who === 'narrator') return
        const p = getSpeakerPortrait(who as StorySpeaker, expr)
        if (p) {
          urls.add(p.sprite)
          urls.add(p.face)
        }
      })
      s.beats.forEach((b) => {
        if (b.kind === 'line' && b.expression && b.who !== 'narrator') {
          const p = getSpeakerPortrait(b.who, b.expression)
          if (p) {
            urls.add(p.sprite)
            urls.add(p.face)
          }
        }
      })
      s.inserts?.forEach((ins) => {
        if (ins.art) urls.add(asset(ins.art))
      })
    })
    urls.forEach((url) => {
      const img = new Image()
      img.src = url
    })
  }, [chapter])

  const beginFromStart = useCallback(() => {
    if (!chapter) return
    const id = firstBeatId(chapter)
    const nextLog: StoryLogEntry[] = [{ id }]
    setFlags({})
    setLog(nextLog)
    setCurrentId(id)
    setVisible(0)
    setTyping(!reduceMotion)
    setMode('stage')
    setMenuOpen(false)
    setBacklogOpen(false)
    saveStoryChapter(chapter.id, { at: id, done: false, flags: {}, log: nextLog })
  }, [chapter, reduceMotion])

  const finishChapter = useCallback(
    (doneAt: string, doneFlags: StoryFlags, doneLog: StoryLogEntry[]) => {
      if (!chapter) return
      persist(doneAt, true, doneFlags, doneLog)
      const next = getNextChapter(chapter.id)
      if (next) {
        markAutoContinue(next.id)
        window.location.hash = `#/play/${next.id}`
        return
      }
      setMode('end')
    },
    [chapter, persist],
  )

  const skipChapter = useCallback(() => {
    if (!chapter || mode !== 'stage') return
    setMenuOpen(false)
    setBacklogOpen(false)
    finishChapter(lastBeatId(chapter), flags, log)
  }, [chapter, mode, flags, log, finishChapter])

  const advance = useCallback(() => {
    if (!chapter || mode !== 'stage' || !beat || menuOpen || backlogOpen || chapterCut) return
    if (beat.kind === 'miniGame') return
    if (beat.kind === 'choice') return
    if (!fullLineDone) {
      completeTyping()
      return
    }
    const nextId = nextBeatId(chapter, beat.id)
    if (!nextId) {
      finishChapter(beat.id, flags, log)
      return
    }
    const nextLoc = locateBeat(chapter, nextId)
    const nextLog = nextLoc?.beat.kind === 'line' ? appendLog(log, { id: nextId }) : log
    setLog(nextLog)
    setCurrentId(nextId)
    setVisible(0)
    setTyping(nextLoc?.beat.kind === 'line' && !reduceMotion)
    persist(nextId, false, flags, nextLog)
  }, [
    chapter,
    mode,
    beat,
    menuOpen,
    backlogOpen,
    chapterCut,
    fullLineDone,
    completeTyping,
    flags,
    log,
    persist,
    reduceMotion,
    finishChapter,
  ])

  const completeMiniGame = useCallback(
    (result: MiniGameResult) => {
      if (!chapter || !beat || beat.kind !== 'miniGame') return
      const nextFlags = { ...flags, ...(result.flags ?? {}) }
      const nextLog = appendLog(log, { id: beat.id, option: result.option })
      setFlags(nextFlags)
      const nextId = nextBeatId(chapter, beat.id)
      if (!nextId) {
        setLog(nextLog)
        finishChapter(beat.id, nextFlags, nextLog)
        return
      }
      const nextLoc = locateBeat(chapter, nextId)
      const logAfter = nextLoc?.beat.kind === 'line' ? appendLog(nextLog, { id: nextId }) : nextLog
      setLog(logAfter)
      setCurrentId(nextId)
      setVisible(0)
      setTyping(nextLoc?.beat.kind === 'line' && !reduceMotion)
      persist(nextId, false, nextFlags, logAfter)
    },
    [chapter, beat, flags, log, persist, reduceMotion, finishChapter],
  )

  const chooseOption = useCallback(
    (option: StoryChoiceOption) => {
      if (!chapter || !beat || beat.kind !== 'choice' || menuOpen || backlogOpen) return
      const nextFlags = { ...flags, ...(option.flags ?? {}) }
      const nextLog = appendLog(log, { id: beat.id, option: option.id })
      setFlags(nextFlags)
      const nextId = nextBeatId(chapter, beat.id)
      if (!nextId) {
        setLog(nextLog)
        finishChapter(beat.id, nextFlags, nextLog)
        return
      }
      const nextLoc = locateBeat(chapter, nextId)
      const logAfter = nextLoc?.beat.kind === 'line' ? appendLog(nextLog, { id: nextId }) : nextLog
      setLog(logAfter)
      setCurrentId(nextId)
      setVisible(0)
      setTyping(nextLoc?.beat.kind === 'line' && !reduceMotion)
      persist(nextId, false, nextFlags, logAfter)
    },
    [chapter, beat, menuOpen, backlogOpen, flags, log, persist, reduceMotion, finishChapter],
  )

  const openMenu = useCallback(() => {
    if (beat?.kind === 'line' && !fullLineDone) completeTyping()
    setMenuConfirmReset(false)
    setMenuOpen(true)
  }, [beat, fullLineDone, completeTyping])

  const restartWholeStory = useCallback(() => {
    resetStory()
    setMenuOpen(false)
    setBacklogOpen(false)
    setMenuConfirmReset(false)
    markAutoContinue('higan')
    window.location.hash = '#/play/higan?restart=1'
  }, [])

  const restartChapter = useCallback(() => {
    if (!chapter) return
    resetStoryChapter(chapter.id)
    beginFromStart()
  }, [chapter, beginFromStart])


  // auto-advance: wait for the line to finish typing, then move on by itself
  useEffect(() => {
    if (!progress.storyAuto || mode !== 'stage' || menuOpen || backlogOpen || chapterCut) return
    if (!beat || beat.kind !== 'line' || !fullLineDone) return
    const delay = Math.min(4600, 1300 + chars.length * 30)
    const timer = window.setTimeout(() => advance(), delay)
    return () => window.clearTimeout(timer)
  }, [progress.storyAuto, mode, menuOpen, backlogOpen, beat, fullLineDone, chars.length, advance, chapterCut])

  // keyboard: Esc menu/backlog, Space/Enter advance (skip interactive targets)
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.defaultPrevented) return
      const target = e.target as HTMLElement | null
      const interactive = !!target?.closest('button, a, input, select, textarea, [contenteditable="true"]')
      if (e.key === 'Escape') {
        if (backlogOpen) {
          e.preventDefault()
          setBacklogOpen(false)
          return
        }
        if (menuOpen) {
          e.preventDefault()
          setMenuOpen(false)
          return
        }
        if (mode === 'stage' && beat?.kind !== 'miniGame') {
          e.preventDefault()
          openMenu()
        }
        return
      }
      if (mode !== 'stage' || menuOpen || backlogOpen) return
      if (e.key === ' ' || e.key === 'Enter') {
        if (interactive) return
        e.preventDefault()
        advance()
      }
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [mode, menuOpen, backlogOpen, beat, advance, openMenu])

  const onDialogueClick = useCallback(
    (e: MouseEvent<HTMLDivElement>) => {
      const el = e.target as HTMLElement
      if (el.closest('button, a, input, select, textarea, .mini-game, .story-overlay')) return
      advance()
    },
    [advance],
  )

  if (!chapter) {
    return (
      <div className="play-root" data-mode="unavailable" data-motif="cover">
        <div className="play-art" aria-hidden="true">
          <div className="play-art-img" data-motif="cover" />
          <div className="play-art-shade" />
          <div className="play-art-frame" />
        </div>
        <div className="scanlines" aria-hidden="true" />
        <div className="play-unavailable">
          <header className="play-hud">
            <div className="play-hud-inner">
              <a className="play-back" href="#/home">
                {TEXT.story_PlayRoute.StoryPlayer}{t('返回档案')}
              </a>
              <div className="play-hud-center">
                <span className="play-hud-pip" aria-hidden="true" />
                <span className="play-hud-title">{t('剧情')}</span>
              </div>
              <div className="play-hud-right" />
            </div>
          </header>
          <main className="play-end-body">
            <div className="play-end-card play-unavailable-card">
              <p className="play-end-kicker">{t('剧情')}</p>
              <h1 className="play-end-title">{t('本章尚未开放')}</h1>
              <div className="play-cover-rule" aria-hidden="true" />
              <div className="play-end-actions">
                <a className="btn btn-enter" href="#/play">
                  {t('返回标题')}
                </a>
                <a className="btn btn-ghost" href="#/home">
                  {t('返回档案')}
                </a>
              </div>
            </div>
          </main>
        </div>
      </div>
    )
  }

  const chapterMeta = getStoryChapterMeta(chapter, progress.locale)
  const chapterLabel = `${chapterMeta.numberLabel} · ${chapterMeta.title}`
  const sceneMeta = scene ? getStorySceneMeta(chapter.id, scene, progress.locale) : null
  const nextChapter = getNextChapter(chapter.id)
  const nextChapterMeta = nextChapter ? getStoryChapterMeta(nextChapter, progress.locale) : null

  const finalLine = (() => {
    const all = flattenBeats(chapter)
    for (let i = all.length - 1; i >= 0; i--) {
      if (all[i].beat.kind === 'line') return all[i].beat as StoryLineBeat
    }
    return null
  })()
  const finalLineText = finalLine ? getStoryBeatText(chapter.id, finalLine, progress.locale) : ''

  const backlogItems = log
    .map((entry, i) => {
      const itemLoc = locateBeat(chapter, entry.id)
      if (!itemLoc) return null
      const b = itemLoc.beat
      if (b.kind === 'line') {
        return {
          key: `${entry.id}-${i}`,
          kind: b.mode,
          who: b.who,
          text: getStoryBeatText(chapter.id, b, progress.locale),
          meta: b.meta,
        }
      }
      if (b.kind === 'miniGame') {
        const text =
          entry.option === 'opened'
            ? t('你点开了那张图片')
            : entry.option === 'closed'
              ? t('你没有点开')
              : t('一张图片')
        return { key: `${entry.id}-${i}`, kind: 'system', who: 'narrator' as const, text, meta: undefined }
      }
      if (b.kind === 'choice') {
        const localized = localizeBeat(chapter.id, b, progress.locale)
        const opt = localized.kind === 'choice' ? localized.options.find((o) => o.id === entry.option) : undefined
        if (!opt) return null
        return {
          key: `${entry.id}-${i}`,
          kind: 'choice',
          who: 'narrator' as const,
          text: opt.label,
          meta: undefined,
        }
      }
      return null
    })
    .filter(Boolean) as {
    key: string
    kind: string
    who: StoryWho
    text: string
    meta?: string
  }[]

  const echo =
    flags.imageChoice === 'opened'
      ? t('你点开了那张图片')
      : flags.imageChoice === 'closed'
        ? t('你没有点开')
        : ''

  const motif = mode === 'cover' ? 'cover' : scene?.motif ?? 'dusk'
  const stageTone =
    localizedBeat?.kind === 'line' && localizedBeat.who !== 'narrator'
      ? STORY_WHO_TONE[localizedBeat.who]
      : undefined
  const sceneIndex = loc?.sceneIndex ?? 0
  const beatKind = beat?.kind ?? 'line'
  const activeSpeaker: StorySpeaker | undefined =
    localizedBeat?.kind === 'line' &&
    localizedBeat.mode === 'dialogue' &&
    localizedBeat.who !== 'narrator'
      ? localizedBeat.who
      : undefined
  const activeExpression =
    localizedBeat?.kind === 'line' &&
    localizedBeat.mode === 'dialogue' &&
    localizedBeat.who !== 'narrator'
      ? localizedBeat.expression ?? scene?.mood?.[localizedBeat.who] ?? 'main'
      : 'main'
  const activeEmote =
    localizedBeat?.kind === 'line' &&
    localizedBeat.mode === 'dialogue' &&
    localizedBeat.who !== 'narrator'
      ? localizedBeat.emote
      : undefined
  const beatFilter: StoryFilter | undefined =
    localizedBeat?.kind === 'line' ? localizedBeat.filter : undefined
  const afterglowScene = chapter.id === 'goto' && !!scene && NO_GLITCH_SCENES.has(scene.id)
  const stageFilter: StoryFilter | undefined =
    mode === 'stage'
      ? afterglowScene
        ? 'anti'
        : beatFilter ?? scene?.filter ?? (chapter.id === 'goto' ? 'unstable' : undefined)
      : undefined
  const glitchLevel = useMemo(() => {
    if (!chapter || mode !== 'stage' || chapter.id !== 'goto' || !scene || NO_GLITCH_SCENES.has(scene.id)) {
      return 0
    }
    const all = flattenBeats(chapter)
    const idx = all.findIndex((loc) => loc.beat.id === currentId)
    const ratio = idx >= 0 ? idx / Math.max(1, all.length) : 0
    if (ratio < 0.1) return 1
    if (ratio < 0.19) return 2
    if (ratio < 0.58) return 3
    if (ratio < 0.78) return 4
    return 5
  }, [chapter, mode, scene, currentId])
  const sceneCast = (scene?.cast ?? []).filter((who) => getSpeakerPortrait(who))
  const castList: StorySpeaker[] =
    sceneCast.length > 0
      ? sceneCast
      : activeSpeaker && getSpeakerPortrait(activeSpeaker)
        ? [activeSpeaker]
        : []

  const renderHud = () => (
    <header className="play-hud">
      <div className="play-hud-inner">
        <a className="play-back" href="#/home">
          {TEXT.story_PlayRoute.renderHud}{t('返回档案')}
        </a>
        <div className="play-hud-center">
          <span className="play-hud-pip" aria-hidden="true" />
          <span className="play-hud-title">{chapterLabel}</span>
        </div>
        <div className="play-hud-right">
          {mode === 'stage' && sceneMeta && (
            <span className="play-hud-scene">
              {sceneMeta.time && (
                <>
                  <span className="play-hud-time">{sceneMeta.time}</span>
                  <span className="play-hud-sep" aria-hidden="true">
                    {TEXT.story_PlayRoute.renderHud_2}
                  </span>
                </>
              )}
              <span>{sceneMeta.label}</span>
            </span>
          )}
          {mode === 'stage' ? (
            <button type="button" className="play-menu-btn" onClick={openMenu}>
              {t('菜单')}
            </button>
          ) : (
            <span className="play-hud-date">{chapterMeta.date}</span>
          )}
        </div>
      </div>
      {mode === 'stage' && (
        <div className="play-progress" aria-hidden="true">
          {chapter.scenes.map((s, i) => (
            <span
              key={s.id}
              className={
                i < sceneIndex ? 'play-seg done' : i === sceneIndex ? 'play-seg active' : 'play-seg'
              }
            />
          ))}
        </div>
      )}
    </header>
  )

  const renderBeat = () => {
    if (!localizedBeat) return null
    if (localizedBeat.kind === 'miniGame') {
      const Game = MINI_GAME_REGISTRY[localizedBeat.game]
      return <Game config={localizedBeat.config} flags={flags} complete={completeMiniGame} />
    }
    if (localizedBeat.kind === 'choice') {
      return (
        <div className="story-beat story-choice">
          {localizedBeat.prompt && <p className="story-line-text">{localizedBeat.prompt}</p>}
          <div className="choice-row">
            {localizedBeat.options.map((opt, idx) => (
              <button
                key={opt.id}
                type="button"
                className="choice-opt"
                onClick={() => chooseOption(opt)}
                autoFocus={idx === 0}
              >
                {opt.label}
              </button>
            ))}
          </div>
        </div>
      )
    }
    const shown = chars.slice(0, visible).join('')
    const typed = (
      <>
        <span aria-hidden="true">
          {shown}
          {typing && (
            <span className="story-caret" aria-hidden="true">
              {TEXT.story_PlayRoute.typed}
            </span>
          )}
        </span>
        <span className="sr-only" aria-live="polite">
          {localizedBeat.text}
        </span>
      </>
    )

    if (localizedBeat.mode === 'narration' || localizedBeat.who === 'narrator') {
      return (
        <div className="story-beat story-beat-narration">
          <p className={`story-line-text${localizedBeat.effect ? ` is-${localizedBeat.effect}` : ''}`}>{typed}</p>
        </div>
      )
    }

    return (
      <div className="story-beat story-beat-dialogue">
        <p className={`story-line-text${localizedBeat.effect ? ` is-${localizedBeat.effect}` : ''}`}>{typed}</p>
      </div>
    )
  }

  const renderSpeakerBar = () => {
    if (!localizedBeat || localizedBeat.kind !== 'line') return null
    if (localizedBeat.mode === 'narration' || localizedBeat.who === 'narrator') {
      return (
        <div key={`speaker-${currentId}`} className="play-speaker-bar play-speaker-bar-narr" onClick={onDialogueClick}>
          <span className="story-narration-tag">{t('旁白')}</span>
        </div>
      )
    }
    const speaker = localizedBeat.who
    const isMessage = localizedBeat.mode === 'message'
    const expr = localizedBeat.expression ?? scene?.mood?.[speaker] ?? 'main'
    const portrait = isMessage ? undefined : getSpeakerPortrait(speaker, expr)
    const avatarSrc = portrait?.face ?? SPEAKER_AVATAR[speaker]
    return (
      <div key={`speaker-${currentId}`} className="play-speaker-bar" data-who={speaker} onClick={onDialogueClick}>
        <div className="play-speaker-avatar">
          <img src={avatarSrc} alt="" draggable={false} />
        </div>
        <div className="play-speaker-name">
          <span className="story-speaker">{t(STORY_WHO_NAME[speaker])}</span>
          {isMessage && localizedBeat.meta && <span className="story-line-meta">{localizedBeat.meta}</span>}
          {isMessage && <span className="story-msg-tag">{t('群消息')}</span>}
        </div>
      </div>
    )
  }

  return (
    <div
      className="play-root"
      data-mode={mode}
      data-motif={motif}
      data-tone={stageTone}
      data-filter={stageFilter}
      data-chapter={chapter.id}
      data-glitch={glitchLevel || undefined}
    >
      <div className="play-art" aria-hidden="true">
        <div className="play-art-img" key={`${mode}-${motif}`} data-motif={motif} />
        <div className="play-art-shade" />
        <div className="play-art-frame" />
      </div>
      <div className="scanlines" aria-hidden="true" />

      {chapterCut && mode === 'stage' && (
        <div className="play-chapter-cut" aria-hidden="true">
          <div className="play-chapter-cut-card">
            <span className="play-chapter-cut-no">{chapterMeta.numberLabel}</span>
            <span className="play-chapter-cut-title">{chapterMeta.title}</span>
          </div>
        </div>
      )}

      {mode === 'cover' && (
        <div className="play-cover">
          {renderHud()}
          <main className="play-cover-body">
            <div className="play-cover-block">
              <p className="play-cover-kicker">
                {t('剧情档案')}{TEXT.story_PlayRoute.StoryPlayer_2}{chapterMeta.numberLabel}
              </p>
              <h1 className={`play-cover-title${Array.from(chapterMeta.title).length > 5 ? ' is-long' : ''}`}>
                {chapterMeta.title}
              </h1>
              <div className="play-cover-rule" aria-hidden="true" />
              <div className="play-cover-meta">
                <span className="play-cover-date">{chapterMeta.date}</span>
                <span className="play-cover-desc">{t('一句一句往下读。点击、空格或回车继续。')}</span>
              </div>
              <div className="play-cover-actions">
                <button
                  type="button"
                  className="btn btn-enter btn-enter-lg play-start-btn"
                  onClick={beginFromStart}
                  autoFocus
                >
                  {t('开始阅读')}
                  <span className="play-start-arrow" aria-hidden="true">
                    {TEXT.story_PlayRoute.StoryPlayer_3}
                  </span>
                </button>
                <a className="play-cover-back" href="#/home">
                  {t('返回档案')}
                </a>
              </div>
            </div>
          </main>
        </div>
      )}

      {mode === 'end' && (
        <div className="play-end">
          {renderHud()}
          <main className="play-end-body">
            <div className="play-end-card">
              <div className="play-end-seal" aria-hidden="true">
                {t('终')}
              </div>
              <p className="play-end-kicker">
                {chapterMeta.numberLabel}{TEXT.story_PlayRoute.StoryPlayer_4}{t('终')}
              </p>
              <h1 className="play-end-title">{chapterMeta.title}</h1>
              <div className="play-cover-rule" aria-hidden="true" />
              {finalLine && <p className="play-end-line">{finalLineText}</p>}
              {echo && <p className="play-end-echo">{echo}</p>}
              <div className="play-end-actions">
                {nextChapter && nextChapterMeta && (
                  <a className="btn btn-enter play-end-next-btn" href={`#/play/${nextChapter.id}`}>
                    {t('下一章')}{TEXT.story_PlayRoute.StoryPlayer_4}{nextChapterMeta.title}
                    <span aria-hidden="true">{TEXT.story_PlayRoute.StoryPlayer_5}</span>
                  </a>
                )}
                {!nextChapter && (
                  <>
                    <button type="button" className="btn btn-enter" onClick={restartWholeStory}>
                      {t('重读')}
                    </button>
                    <span className="play-end-fin">{t('全书完')}</span>
                  </>
                )}
                {nextChapter && (
                  <button type="button" className="btn btn-ghost" onClick={restartChapter}>
                    {t('重看本章')}
                  </button>
                )}
                <a className="btn btn-ghost" href="#/home">
                  {t('返回档案')}
                </a>
              </div>
            </div>
          </main>
        </div>
      )}

      {mode === 'stage' && (
        <div className="play-stage">
          <div className="play-top-actions">
            <button
              type="button"
              className="play-top-btn"
              aria-pressed={progress.storyMusic}
              onClick={() => patchProgress({ storyMusic: !progress.storyMusic })}
            >
              {t('音乐')}
            </button>
            <button
              type="button"
              className="play-top-btn"
              aria-pressed={progress.storyAuto}
              onClick={() => patchProgress({ storyAuto: !progress.storyAuto })}
            >
              {t('自动')}
            </button>
            <button type="button" className="play-top-btn" onClick={skipChapter}>
              {t('快进')}
            </button>
            <button type="button" className="play-top-btn" onClick={openMenu}>
              {t('菜单')}
            </button>
          </div>

          {castList.length > 0 && (
            <div className="play-cast" aria-hidden="true">
              {castList.map((who) => {
                const expr = who === activeSpeaker ? activeExpression : scene?.mood?.[who] ?? 'main'
                const p = getSpeakerPortrait(who, expr)
                if (!p) return null
                const isActive = who === activeSpeaker
                const emote = isActive ? activeEmote : undefined
                return (
                  <div
                    key={`${who}-${p.side}-${expr}`}
                    className="play-cast-slot"
                    data-who={who}
                    data-side={p.side}
                    data-active={isActive ? 'true' : 'false'}
                  >
                    <img className="play-cast-item" src={p.sprite} alt="" draggable={false} />
                    {emote && (
                      <span
                        key={`${currentId}-${emote}`}
                        className={`play-emote play-emote-${emote}`}
                        aria-hidden="true"
                      >
                        {EMOTE_GLYPH[emote]}
                      </span>
                    )}
                  </div>
                )
              })}
            </div>
          )}

          {stageFilter && <div key={`fx-${scene?.id ?? 'scene'}-${stageFilter}`} className="play-fx" aria-hidden="true" />}

          <div className="play-scene-space">
            <div className="play-scene-chip" key={scene?.id ?? 'scene'} aria-hidden="true">
              <span className="play-scene-no">
                {t('场景')} {String(sceneIndex + 1).padStart(2, '0')}
              </span>
              <span className="play-scene-name">{sceneMeta?.label}</span>
              {sceneMeta?.time && <span className="play-scene-time">{sceneMeta.time}</span>}
            </div>
          </div>

          <div
            className="play-scene-cut"
            key={`cut-${chapter.id}-${scene?.id ?? 'scene'}`}
            data-filter={stageFilter ?? 'none'}
            aria-hidden="true"
          />

          {activeInsert && (
            <div className="play-insert-layer">
              <StoryInsertCard key={activeInsert.id} insert={activeInsert} beatIds={sceneBeatIds} beatId={currentId} />
            </div>
          )}

          <div className="play-dock" data-kind={beatKind}>
            {renderSpeakerBar()}
            <div className="play-dialogue" data-kind={beatKind} onClick={onDialogueClick}>
              <div className="play-dialogue-inner" key={currentId}>
                {renderBeat()}
              </div>
            </div>
          </div>
        </div>
      )}

      {menuOpen && (
        <div
          className="story-overlay"
          role="dialog"
          aria-modal="true"
          aria-label={t('菜单')}
          onClick={() => setMenuOpen(false)}
        >
          <div className="story-menu" onClick={(e) => e.stopPropagation()}>
            <div className="story-overlay-head">
              <span>{t('菜单')}</span>
              <button
                type="button"
                className="story-overlay-close"
                onClick={() => setMenuOpen(false)}
                aria-label={t('关闭')}
              >
                {TEXT.story_PlayRoute.StoryPlayer_6}
              </button>
            </div>
            <div className="story-menu-chapter">{chapterLabel}</div>
            {menuConfirmReset ? (
              <div className="story-menu-confirm" role="alertdialog" aria-label={t('重读')}>
                <p>{t('重读会清空当前全部进度，从序章第一句重新开始。')}</p>
                <div className="story-menu-confirm-actions">
                  <button type="button" className="btn btn-danger" onClick={restartWholeStory}>
                    {t('确认重读')}
                  </button>
                  <button
                    type="button"
                    className="btn btn-ghost"
                    onClick={() => setMenuConfirmReset(false)}
                  >
                    {t('取消')}
                  </button>
                </div>
              </div>
            ) : (
              <div className="story-menu-body">
                <button
                  ref={menuFirstRef}
                  type="button"
                  className="btn btn-ghost btn-block"
                  onClick={() => setMenuOpen(false)}
                >
                  {t('继续阅读')}
                </button>
                <button
                  type="button"
                  className="btn btn-ghost btn-block"
                  onClick={() => {
                    setMenuOpen(false)
                    setBacklogOpen(true)
                  }}
                >
                  {t('回顾')}
                </button>
                <div className="story-menu-row">
                  <span>{t('字号')}</span>
                  <div className="seg" role="group" aria-label={t('字号')}>
                    {(['sm', 'md', 'lg'] as const).map((size) => (
                      <button
                        key={size}
                        type="button"
                        className={progress.fontSize === size ? 'active' : undefined}
                        onClick={() => patchProgress({ fontSize: size })}
                      >
                        {t(size === 'sm' ? TEXT.ui["小"].zh : size === 'md' ? TEXT.ui["中"].zh : TEXT.ui["大"].zh)}
                      </button>
                    ))}
                  </div>
                </div>
                <button
                  type="button"
                  className="btn btn-ghost btn-block story-menu-toggle"
                  aria-pressed={progress.reduceMotion}
                  onClick={() => patchProgress({ reduceMotion: !progress.reduceMotion })}
                >
                  <span>{t('减少动态效果')}</span>
                  <span>{progress.reduceMotion ? t('开') : t('关')}</span>
                </button>
                <button
                  type="button"
                  className="btn btn-ghost btn-block"
                  onClick={() => setMenuConfirmReset(true)}
                >
                  {t('重读')}
                </button>
                <a className="btn btn-ghost btn-block" href="#/settings">
                  {t('站点设置')}
                </a>
                <a className="btn btn-ghost btn-block" href="#/home">
                  {t('返回档案')}
                </a>
              </div>
            )}
          </div>
        </div>
      )}

      {backlogOpen && (
        <div
          className="story-overlay"
          role="dialog"
          aria-modal="true"
          aria-label={t('回顾')}
          onClick={() => setBacklogOpen(false)}
        >
          <div className="story-backlog" onClick={(e) => e.stopPropagation()}>
            <div className="story-overlay-head">
              <span>{t('回顾')}</span>
              <button
                ref={backlogCloseRef}
                type="button"
                className="story-overlay-close"
                onClick={() => setBacklogOpen(false)}
                aria-label={t('关闭')}
              >
                {TEXT.story_PlayRoute.StoryPlayer_6}
              </button>
            </div>
            <div className="story-backlog-body">
              {backlogItems.map((item) => (
                <div
                  key={item.key}
                  className={`story-log-item story-log-${item.kind}`}
                  data-tone={item.who === 'narrator' ? undefined : STORY_WHO_TONE[item.who]}
                >
                  {item.who !== 'narrator' ? (
                    <span className="story-log-who">
                      {item.meta ? formatGameText(TEXT.story_PlayRoute.StoryPlayer_7, [item.meta]) : ''}
                      {t(STORY_WHO_NAME[item.who])}
                    </span>
                  ) : (
                    <span className="story-log-who story-log-who-narr">
                      {item.kind === 'choice' ? t('选项') : t('旁白')}
                    </span>
                  )}
                  <span className="story-log-text">{item.text}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {!progress.consent && <ConsentModal />}
    </div>
  )
}

export function PlayRoute({ chapterId = 'gate' }: { chapterId?: string }) {
  if (chapterId === 'gate' || chapterId === 'catalog') return <StoryGate />
  if (chapterId === 'cast') return <CastPreview />
  return <StoryPlayer chapterId={chapterId} />
}
