import { TEXT } from '../../texts/text'
import { useEffect, useState } from 'react'
import { asset } from '../asset'
import { ConsentModal } from '../overlays'
import { t } from '../i18n'
import { resetStory, useProgress } from '../store'
import { STORY_CHAPTERS } from './engine'
import { getStoryChapterMeta } from './localize'
import { markAutoContinue } from './flow'
import { useBgm } from '../audio/useBgm'
import { WIKI_TRACK } from '../audio/tracks'
import './story.css'

export function StoryGate() {
  const progress = useProgress()
  const [confirmReset, setConfirmReset] = useState(false)
  useBgm(WIKI_TRACK, progress.storyMusic)
  const saves = progress.story.chapters
  const active = STORY_CHAPTERS.find((chapter) => {
    const save = saves[chapter.id]
    return !!save && !!save.at && !save.done
  })
  const lastRead = [...STORY_CHAPTERS].reverse().find((chapter) => saves[chapter.id]?.at)
  const resume = active ?? lastRead
  const resumeMeta = resume ? getStoryChapterMeta(resume, progress.locale) : null

  useEffect(() => {
    const img = new Image()
    img.src = asset('/media/story/bg-cover.png')
  }, [])

  const startFresh = () => {
    resetStory()
    markAutoContinue('higan')
    window.location.hash = '#/play/higan?restart=1'
  }

  return (
    <div className="play-root" data-mode="gate" data-motif="cover">
      <div className="play-art" aria-hidden="true">
        <div className="play-art-img" data-motif="cover" />
        <div className="play-art-shade" />
        <div className="play-art-frame" />
      </div>
      <div className="scanlines" aria-hidden="true" />

      <div className="story-gate">
        <header className="play-hud">
          <div className="play-hud-inner">
            <a className="play-back" href="#/home">
              {TEXT.story_StoryGate.StoryGate}{t('返回档案')}
            </a>
            <div className="play-hud-center">
              <span className="play-hud-pip" aria-hidden="true" />
              <span className="play-hud-title">{t('剧情')}</span>
            </div>
            <div className="play-hud-right" />
          </div>
        </header>

        <main className="gate-body">
          <div className="gate-card">
            <p className="catalog-kicker">
              {t('剧情档案')}{TEXT.story_StoryGate.StoryGate_2}{t('四段式')}
            </p>
            <h1 className="catalog-title">{t('虚数根')}</h1>
            <div className="play-cover-rule" aria-hidden="true" />

            {resume && resumeMeta ? (
              <>
                <p className="gate-resume">
                  {resumeMeta.numberLabel}{TEXT.story_StoryGate.StoryGate_2}{resumeMeta.title}
                </p>
                <div className="play-cover-actions">
                  <a className="btn btn-enter btn-enter-lg play-start-btn" href={`#/play/${resume.id}`}>
                    {t('继续')}
                    <span className="play-start-arrow" aria-hidden="true">
                      {TEXT.story_StoryGate.StoryGate_3}
                    </span>
                  </a>
                  {!confirmReset && (
                    <button
                      type="button"
                      className="play-cover-back gate-reread-btn"
                      onClick={() => setConfirmReset(true)}
                    >
                      {t('重读')}
                    </button>
                  )}
                </div>
                {confirmReset && (
                  <div className="gate-confirm" role="alertdialog" aria-label={t('重读')}>
                    <p>{t('重读会清空当前全部进度，从序章第一句重新开始。')}</p>
                    <div className="gate-confirm-actions">
                      <button type="button" className="btn btn-danger" onClick={startFresh}>
                        {t('确认重读')}
                      </button>
                      <button type="button" className="btn btn-ghost" onClick={() => setConfirmReset(false)}>
                        {t('取消')}
                      </button>
                    </div>
                  </div>
                )}
              </>
            ) : (
              <>
                <p className="gate-resume">{t('从序章开始，一句一句往下读。')}</p>
                <div className="play-cover-actions">
                  <button type="button" className="btn btn-enter btn-enter-lg play-start-btn" onClick={startFresh}>
                    {t('开始阅读')}
                    <span className="play-start-arrow" aria-hidden="true">
                      {TEXT.story_StoryGate.StoryGate_3}
                    </span>
                  </button>
                  <a className="play-cover-back" href="#/home">
                    {t('返回档案')}
                  </a>
                </div>
              </>
            )}
          </div>
        </main>
      </div>

      {!progress.consent && <ConsentModal />}
    </div>
  )
}
