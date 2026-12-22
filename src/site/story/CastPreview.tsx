import { useEffect, useState } from 'react'
import { ConsentModal } from '../overlays'
import { t } from '../i18n'
import { useProgress } from '../store'
import { getSpeakerPortrait, PORTRAIT_SPEAKERS } from './cast'
import { STORY_WHO_NAME, STORY_WHO_TONE, type StorySpeaker } from './types'
import './story.css'

const PREVIEW_LINES: Partial<Record<StorySpeaker, string>> = {
  goto: '来得及。总是来得及的。',
  higan: '老师，你还好吗？今天都没回我。',
  ayaka: '大大，你居然就是群里的后藤老师。（崇拜ing）',
}

export function CastPreview() {
  const progress = useProgress()
  const [who, setWho] = useState<StorySpeaker>('goto')
  const portrait = getSpeakerPortrait(who) ?? getSpeakerPortrait('goto')!
  const tone = STORY_WHO_TONE[who]
  const line = PREVIEW_LINES[who] ?? ''

  useEffect(() => {
    PORTRAIT_SPEAKERS.forEach((speaker) => {
      const p = getSpeakerPortrait(speaker)
      if (!p) return
      for (const src of [p.sprite, p.face]) {
        const img = new Image()
        img.src = src
      }
    })
  }, [])

  return (
    <div className="play-root" data-mode="cast" data-motif="dusk" data-tone={tone}>
      <div className="play-art" aria-hidden="true">
        <div className="play-art-shade" />
        <div className="play-art-frame" />
      </div>
      <div className="scanlines" aria-hidden="true" />

      <div className="play-stage play-stage-cast">
        <header className="play-hud">
          <div className="play-hud-inner">
            <a className="play-back" href="#/">
              ← {t('返回档案')}
            </a>
            <div className="play-hud-center">
              <span className="play-hud-pip" aria-hidden="true" />
              <span className="play-hud-title">{t('立绘预览')}</span>
            </div>
            <div className="play-hud-right">
              <a className="play-back" href="#/play">
                {t('剧情目录')} →
              </a>
            </div>
          </div>
        </header>

        <div className="play-scene-space">
          <div className="cast-picker" role="group" aria-label={t('选择角色')}>
            {PORTRAIT_SPEAKERS.map((speaker) => {
              const p = getSpeakerPortrait(speaker)
              if (!p) return null
              const active = speaker === who
              return (
                <button
                  key={speaker}
                  type="button"
                  className={`cast-picker-btn${active ? ' is-active' : ''}`}
                  data-tone={STORY_WHO_TONE[speaker]}
                  aria-pressed={active}
                  onClick={() => setWho(speaker)}
                >
                  <img src={p.face} alt="" draggable={false} />
                  <span>{t(STORY_WHO_NAME[speaker])}</span>
                </button>
              )
            })}
          </div>
        </div>

        <div className="play-cast" aria-hidden="true">
          <img
            key={who}
            className="play-cast-item"
            data-side={portrait.side}
            data-active="true"
            src={portrait.sprite}
            alt=""
            draggable={false}
          />
        </div>

        <div className="play-dock" data-kind="preview">
          <div className="play-dialogue play-dialogue-static" data-kind="preview">
            <div className="play-dialogue-inner" key={`line-${who}`}>
              <div className="story-beat story-beat-dialogue">
                <div className="story-portrait" aria-hidden="true">
                  <img src={portrait.face} alt="" draggable={false} />
                </div>
                <div className="story-body">
                  <div className="story-line-head">
                    <span className="story-speaker">{t(STORY_WHO_NAME[who])}</span>
                  </div>
                  <p className="story-line-text">{line}</p>
                </div>
              </div>
            </div>
          </div>
          <div className="play-controls">
            <span className="play-hint">
              <span className="play-hint-pip" aria-hidden="true" />
              {t('选择角色查看立绘')}
            </span>
            <div className="play-controls-btns">
              <a className="play-btn play-btn-backlog" href="#/">
                {t('返回档案')}
              </a>
            </div>
          </div>
        </div>
      </div>

      {!progress.consent && <ConsentModal />}
    </div>
  )
}
