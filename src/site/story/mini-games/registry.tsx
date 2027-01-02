import { TEXT } from '../../../texts/text'
import { useEffect, useRef, useState, type ComponentType } from 'react'
import { t } from '../../i18n'
import { STORY_WHO_NAME, STORY_WHO_TONE, type ChatImageConfig, type StoryFlags, type StoryMiniGameBeat } from '../types'

export interface MiniGameResult {
  flags?: StoryFlags
  option: string
}

export interface MiniGameProps<C = unknown> {
  config: C
  flags: StoryFlags
  complete: (result: MiniGameResult) => void
}

function ChatImage({ config, complete }: MiniGameProps<ChatImageConfig>) {
  const [opened, setOpened] = useState(false)
  const cardRef = useRef<HTMLDivElement>(null)
  const firstRef = useRef<HTMLButtonElement>(null)

  useEffect(() => {
    if (opened) cardRef.current?.focus()
    else firstRef.current?.focus()
  }, [opened])

  const tone = STORY_WHO_TONE[config.sender]
  return (
    <div
      ref={cardRef}
      tabIndex={-1}
      className="mini-game mini-chat-image"
      role="group"
      aria-label={t('一张图片')}
    >
      <div className="mini-attach-head">
        <span className="mini-attach-time">{config.time}</span>
        <span className="mini-attach-sender" data-tone={tone}>
          {t(STORY_WHO_NAME[config.sender])}
        </span>
        <span className="mini-attach-tag">{t(config.label)}</span>
      </div>

      {opened ? (
        <>
          <div className="mini-attach-reveal" aria-hidden="true">
            <span className="mini-attach-noise" />
            <span className="mini-attach-scan" />
            <span className="mini-attach-mark">{TEXT.story_mini_games_registry.ChatImage}{t('已折叠')}{TEXT.story_mini_games_registry.ChatImage_2}</span>
          </div>
          <p className="mini-attach-note">{t('图片点开了。雾蒙蒙的一块，看不清里面有什么。')}</p>
          <div className="mini-attach-actions">
            <button
              type="button"
              className="btn btn-ghost btn-sm"
              onClick={() => complete({ flags: { imageChoice: 'opened' }, option: 'opened' })}
            >
              {t('关上')}
            </button>
          </div>
        </>
      ) : (
        <>
          <div className="mini-attach-placeholder" aria-hidden="true">
            <span>{TEXT.story_mini_games_registry.ChatImage_3}</span>
            <em>{t('1 张图片')}</em>
          </div>
          <p className="mini-attach-note">{t('要现在点开吗？')}</p>
          <div className="mini-attach-actions">
            <button
              ref={firstRef}
              type="button"
              className="btn btn-ink btn-sm"
              onClick={() => complete({ flags: { imageChoice: 'closed' }, option: 'closed' })}
            >
              {t('不点开')}
            </button>
            <button type="button" className="btn btn-ghost btn-sm" onClick={() => setOpened(true)}>
              {t('点开')}
            </button>
          </div>
        </>
      )}
    </div>
  )
}

export const MINI_GAME_REGISTRY: Record<StoryMiniGameBeat['game'], ComponentType<MiniGameProps<any>>> = {
  'chat-image': ChatImage,
}
