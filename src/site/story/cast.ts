import type { StorySpeaker } from './types'

export interface SpeakerPortrait {
  sprite: string
  face: string
  side: 'left' | 'right'
}

export const SPEAKER_PORTRAIT: Partial<Record<StorySpeaker, SpeakerPortrait>> = {
  goto: {
    sprite: '/media/story/chars/goto-main.png',
    face: '/media/story/chars/goto-face.png',
    side: 'left',
  },
  higan: {
    sprite: '/media/story/chars/higan-main.png',
    face: '/media/story/chars/higan-face.png',
    side: 'right',
  },
  ayaka: {
    sprite: '/media/story/chars/ayaka-main.png',
    face: '/media/story/chars/ayaka-face.png',
    side: 'left',
  },
}

export const PORTRAIT_SPEAKERS: StorySpeaker[] = ['goto', 'higan', 'ayaka']

export function getSpeakerPortrait(who: StorySpeaker): SpeakerPortrait | undefined {
  return SPEAKER_PORTRAIT[who]
}
