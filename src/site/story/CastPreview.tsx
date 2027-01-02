import { TEXT } from '../../texts/text'
import { useEffect, useState } from 'react'
import { ConsentModal } from '../overlays'
import { t } from '../i18n'
import { useProgress } from '../store'
import { getSpeakerExpressions, getSpeakerPortrait, EXPRESSION_LABEL, PORTRAIT_SPEAKERS } from './cast'
import { STORY_WHO_NAME, STORY_WHO_TONE, type StorySpeaker } from './types'
import { useBgm } from '../audio/useBgm'
import { WIKI_TRACK } from '../audio/tracks'
import './story.css'

const PREVIEW_LINES: Partial<Record<StorySpeaker, Record<string, string>>> = {
  goto: {
    main: TEXT.ui["来得及。总是来得及的。"].zh,
    soft: TEXT.ui["来得及。总是来得及的。"].zh,
    tired: TEXT.ui["今天怎么样？吃了没？明天继续。"].zh,
  },
  higan: {
    main: TEXT.ui["老师，你还好吗？今天都没回我……"].zh,
    soft: TEXT.ui["好舒服……像夏天舒爽的微风轻轻抚过身体。"].zh,
    intense: TEXT.ui["老师，如果我死了，你会难过多久？"].zh,
    tired: TEXT.ui["老师……我撑不住了。这次不用来找我了。"].zh,
  },
  ayaka: {
    main: TEXT.ui["大大！你居然就是群里的后藤老师！（崇拜ing）"].zh,
    sad: TEXT.ui["对不起……我不配。"].zh,
    scared: TEXT.ui["波奇，我房间里好多虫子……全是碎玻璃。"].zh,
    blank: TEXT.ui["我是疯子。（结论）"].zh,
  },
}

export function CastPreview() {
  const progress = useProgress()
  useBgm(WIKI_TRACK, progress.storyMusic)
  const [who, setWho] = useState<StorySpeaker>('goto')
  const [expr, setExpr] = useState('main')
  const portrait = getSpeakerPortrait(who, expr) ?? getSpeakerPortrait('goto', 'main')!
  const tone = STORY_WHO_TONE[who]
  const line = PREVIEW_LINES[who]?.[expr] ?? ''

  useEffect(() => {
    PORTRAIT_SPEAKERS.forEach((speaker) => {
      getSpeakerExpressions(speaker).forEach((e) => {
        const p = getSpeakerPortrait(speaker, e)
        if (!p) return
        for (const src of [p.sprite, p.face]) {
          const img = new Image()
          img.src = src
        }
      })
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
            <a className="play-back" href="#/home">
              {TEXT.story_CastPreview.CastPreview}{t('返回档案')}
            </a>
            <div className="play-hud-center">
              <span className="play-hud-pip" aria-hidden="true" />
              <span className="play-hud-title">{t('立绘预览')}</span>
            </div>
            <div className="play-hud-right">
              <a className="play-back" href="#/play">
                {t('返回标题')}{TEXT.story_CastPreview.CastPreview_2}
              </a>
            </div>
          </div>
        </header>

        <div className="play-scene-space">
          <div className="cast-picker-stack">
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
                    onClick={() => {
                      setWho(speaker)
                      setExpr('main')
                    }}
                  >
                    <img src={p.face} alt="" draggable={false} />
                    <span>{t(STORY_WHO_NAME[speaker])}</span>
                  </button>
                )
              })}
            </div>
            <div className="cast-picker cast-expr-picker" role="group" aria-label={t('选择表情')}>
              {getSpeakerExpressions(who).map((e) => {
                const active = e === expr
                return (
                  <button
                    key={e}
                    type="button"
                    className={`cast-picker-btn${active ? ' is-active' : ''}`}
                    aria-pressed={active}
                    onClick={() => setExpr(e)}
                  >
                    <span>{t(EXPRESSION_LABEL[e] ?? e)}</span>
                  </button>
                )
              })}
            </div>
          </div>
        </div>

        <div className="play-cast" aria-hidden="true">
          <div className="play-cast-slot" data-side={portrait.side} data-active="true">
            <img
              key={`${who}-${expr}`}
              className="play-cast-item"
              src={portrait.sprite}
              alt=""
              draggable={false}
            />
          </div>
        </div>

        <div className="play-dock" data-kind="preview">
          <div className="play-speaker-bar" key={`speaker-${who}-${expr}`}>
            <div className="play-speaker-avatar">
              <img src={portrait.face} alt="" draggable={false} />
            </div>
            <div className="play-speaker-name">
              <span className="story-speaker">{t(STORY_WHO_NAME[who])}</span>
            </div>
          </div>
          <div className="play-dialogue play-dialogue-static" data-kind="preview">
            <div className="play-dialogue-inner" key={`line-${who}-${expr}`}>
              <div className="story-beat story-beat-dialogue">
                <p className="story-line-text">{t(line)}</p>
              </div>
            </div>
          </div>
          <div className="play-controls">
            <span className="play-hint">
              <span className="play-hint-pip" aria-hidden="true" />
              {t('选择角色查看立绘')}
            </span>
            <div className="play-controls-btns">
              <a className="play-btn play-btn-backlog" href="#/home">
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
