import { TEXT } from '../../texts/text'
import { asset } from '../asset'
import type { StorySpeaker } from './types'

export interface SpeakerPortrait {
  sprite: string
  face: string
  side: 'left' | 'right'
  expressions?: Record<string, { sprite: string; face: string }>
}

const CHARS = asset('/media/story/chars')

export const SPEAKER_PORTRAIT: Partial<Record<StorySpeaker, SpeakerPortrait>> = {
  goto: {
    sprite: `${CHARS}/goto-main.png`,
    face: `${CHARS}/goto-face.png`,
    side: 'left',
    expressions: {
      soft: { sprite: `${CHARS}/goto-soft.png`, face: `${CHARS}/goto-face-soft.png` },
      tired: { sprite: `${CHARS}/goto-tired.png`, face: `${CHARS}/goto-face-tired.png` },
    },
  },
  higan: {
    sprite: `${CHARS}/higan-main.png?v=2`,
    face: `${CHARS}/higan-face.png`,
    side: 'right',
    expressions: {
      soft: { sprite: `${CHARS}/higan-soft.png?v=2`, face: `${CHARS}/higan-face-soft.png?v=2` },
      intense: { sprite: `${CHARS}/higan-intense.png?v=2`, face: `${CHARS}/higan-face-intense.png` },
      tired: { sprite: `${CHARS}/higan-tired.png?v=2`, face: `${CHARS}/higan-face-tired.png` },
    },
  },
  ayaka: {
    sprite: `${CHARS}/ayaka-main.png`,
    face: `${CHARS}/ayaka-face.png`,
    side: 'right',
    expressions: {
      sad: { sprite: `${CHARS}/ayaka-sad.png?v=2`, face: `${CHARS}/ayaka-face-sad.png?v=2` },
      scared: { sprite: `${CHARS}/ayaka-scared.png?v=2`, face: `${CHARS}/ayaka-face-scared.png` },
      blank: { sprite: `${CHARS}/ayaka-blank.png?v=2`, face: `${CHARS}/ayaka-face-blank.png` },
    },
  },
}

export const PORTRAIT_SPEAKERS: StorySpeaker[] = ['goto', 'higan', 'ayaka']

export const EXPRESSION_LABEL: Record<string, string> = {
  main: TEXT.ui["默认"].zh,
  soft: TEXT.ui["温和"].zh,
  intense: TEXT.ui["执拗"].zh,
  tired: TEXT.ui["疲惫"].zh,
  sad: TEXT.ui["难过"].zh,
  scared: TEXT.ui["害怕"].zh,
  blank: TEXT.ui["空洞"].zh,
}

export function getSpeakerExpressions(who: StorySpeaker): string[] {
  const p = SPEAKER_PORTRAIT[who]
  return p ? ['main', ...Object.keys(p.expressions ?? {})] : []
}

export function getSpeakerPortrait(who: StorySpeaker, expression?: string): SpeakerPortrait | undefined {
  const p = SPEAKER_PORTRAIT[who]
  if (!p) return undefined
  const variant = expression && expression !== 'main' ? p.expressions?.[expression] : undefined
  if (!variant) return p
  return { ...p, sprite: variant.sprite, face: variant.face }
}
