import { useEffect } from 'react'
import { ConsentModal } from '../overlays'
import { t } from '../i18n'
import { useProgress } from '../store'
import { STORY_CHAPTERS } from './engine'
import { getStoryChapterMeta } from './localize'
import './story.css'

export function StoryCatalog() {
  const progress = useProgress()
  const saves = progress.story.chapters
  const total = STORY_CHAPTERS.length
  const doneCount = STORY_CHAPTERS.filter((chapter) => saves[chapter.id]?.done).length
  const reading = STORY_CHAPTERS.find((chapter) => {
    const save = saves[chapter.id]
    return !!save && !!save.at && !save.done
  })
  const nextUnread = STORY_CHAPTERS.find((chapter) => !saves[chapter.id]?.done)
  const target = reading ?? nextUnread ?? STORY_CHAPTERS[total - 1]
  const targetMeta = getStoryChapterMeta(target, progress.locale)
  const started = STORY_CHAPTERS.some((chapter) => saves[chapter.id]?.at)

  useEffect(() => {
    const img = new Image()
    img.src = '/media/story/bg-cover.png'
  }, [])

  return (
    <div className="play-root" data-mode="catalog" data-motif="cover">
      <div className="play-art" aria-hidden="true">
        <div className="play-art-img" data-motif="cover" />
        <div className="play-art-shade" />
        <div className="play-art-frame" />
      </div>
      <div className="scanlines" aria-hidden="true" />

      <div className="story-catalog">
        <header className="play-hud">
          <div className="play-hud-inner">
            <a className="play-back" href="#/">
              ← {t('返回档案')}
            </a>
            <div className="play-hud-center">
              <span className="play-hud-pip" aria-hidden="true" />
              <span className="play-hud-title">{t('剧情目录')}</span>
            </div>
            <div className="play-hud-right">
              <span className="play-hud-date">
                {t('已读')} {doneCount} / {total}
              </span>
            </div>
          </div>
        </header>

        <main className="catalog-main">
          <div className="catalog-head">
            <p className="catalog-kicker">
              {t('剧情档案')} · {t('四段式')}
            </p>
            <h1 className="catalog-title">{t('虚数根')}</h1>
            <p className="catalog-desc">{t('从序章到尾声，共 {n} 章。一句一句往下读。', { n: total })}</p>
            <div className="catalog-actions">
              <a className="btn btn-enter btn-enter-lg play-start-btn" href={`#/play/${target.id}`}>
                {started ? t('继续阅读') : t('开始阅读')}
                <span className="play-start-arrow" aria-hidden="true">
                  ▶
                </span>
              </a>
              <span className="catalog-target">
                {targetMeta.numberLabel} · {targetMeta.title}
              </span>
              <a className="play-cover-back" href="#/play/cast">
                {t('立绘预览')}
              </a>
            </div>
          </div>

          <ol className="catalog-list">
            {STORY_CHAPTERS.map((chapter) => {
              const meta = getStoryChapterMeta(chapter, progress.locale)
              const save = saves[chapter.id]
              const status = save?.done ? 'done' : save?.at ? 'reading' : 'unread'
              const statusLabel =
                status === 'done' ? t('已读') : status === 'reading' ? t('阅读中') : t('未读')
              return (
                <li key={chapter.id} className="catalog-item" data-status={status}>
                  <a className="catalog-link" href={`#/play/${chapter.id}`}>
                    <span className="catalog-no">{meta.numberLabel}</span>
                    <span className="catalog-name">{meta.title}</span>
                    <span className="catalog-date">{meta.date}</span>
                    <span className="catalog-status">{statusLabel}</span>
                  </a>
                </li>
              )
            })}
          </ol>
        </main>
      </div>

      {!progress.consent && <ConsentModal />}
    </div>
  )
}
