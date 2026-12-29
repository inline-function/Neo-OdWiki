export type TrackId =
  | '0x16c'
  | 'amantadine'
  | 'aminophylline'
  | 'caffeine'
  | 'codeine'
  | 'dmh-emotion'
  | 'dxm-hbr-tablet'
  | 'dxm-hbr'
  | 'dxm-rearr'
  | 'dxm'
  | 'dimenhydrinate'
  | 'eszolam'
  | 'etizolam'
  | 'may-be-theanine'
  | 'pregabalin'
  | 'tears'
  | 'death-of-amantadine'
  | 'zaleplon'
  | 'zolpidem'
  | 'morphine'
  | 'imprison'
  | 'crucible'
  | 'insomnia'
  | 'nervous'
  | 'meimei'
  | 'shafen'

export interface TrackDef {
  src: string
  volume?: number
}

export const TRACKS: Record<TrackId, TrackDef> = {
  '0x16c': { src: '/media/audio/bgm/0x16c.mp3' },
  aminophylline: { src: '/media/audio/bgm/aminophylline.mp3' },
  // 当前伪桌面 BGM
  amantadine: { src: '/media/audio/bgm/amantadine.mp3' },
  // 曾用作伪桌面 BGM，作者反馈后换曲
  caffeine: { src: '/media/audio/bgm/caffeine.mp3' },
  codeine: { src: '/media/audio/bgm/codeine.mp3' },
  'dmh-emotion': { src: '/media/audio/bgm/dmh-emotion.mp3' },
  'dxm-hbr-tablet': { src: '/media/audio/bgm/dxm-hbr-tablet.mp3' },
  'dxm-hbr': { src: '/media/audio/bgm/dxm-hbr.mp3' },
  'dxm-rearr': { src: '/media/audio/bgm/dxm-rearr.mp3' },
  dxm: { src: '/media/audio/bgm/dxm.mp3' },
  // 听感偏结束曲：标记为结束曲候选，不再用作伪桌面 BGM
  dimenhydrinate: { src: '/media/audio/bgm/dimenhydrinate.mp3' },
  eszolam: { src: '/media/audio/bgm/eszolam.mp3' },
  etizolam: { src: '/media/audio/bgm/etizolam.mp3' },
  'may-be-theanine': { src: '/media/audio/bgm/may-be-theanine.mp3' },
  // 曾用作伪桌面 BGM，作者反馈后换曲
  meimei: { src: '/media/audio/bgm/meimei.mp3' },
  pregabalin: { src: '/media/audio/bgm/pregabalin.mp3' },
  tears: { src: '/media/audio/bgm/tears.mp3' },
  'death-of-amantadine': { src: '/media/audio/bgm/death-of-amantadine.mp3' },
  zaleplon: { src: '/media/audio/bgm/zaleplon.mp3' },
  zolpidem: { src: '/media/audio/bgm/zolpidem.mp3' },
  morphine: { src: '/media/audio/bgm/morphine.mp3' },
  imprison: { src: '/media/audio/bgm/imprison.mp3' },
  crucible: { src: '/media/audio/bgm/crucible.mp3' },
  insomnia: { src: '/media/audio/bgm/insomnia.mp3' },
  nervous: { src: '/media/audio/bgm/nervous.mp3' },
  shafen: { src: '/media/audio/bgm/shafen.mp3' },
}

export const CORE_TRACKS: TrackId[] = ['dxm-rearr', '0x16c', 'may-be-theanine', 'tears', 'dxm-hbr']

export const WIKI_TRACK: TrackId = 'dxm-rearr'

export const OS_TRACK: TrackId = 'amantadine'

export const CHAPTER_TRACK: Record<string, TrackId> = {
  higan: '0x16c',
  ayaka: 'may-be-theanine',
  goto: 'dxm-hbr',
}

export const SCENE_TRACK: Record<string, TrackId> = {
  // 序章：死亡与清晨
  'p-night': '0x16c',
  'p-chat': 'tears',
  'p-police': 'imprison',
  'p-dawn': 'morphine',
  'p-dusk': 'insomnia',

  // 第一幕：默认 0x16c；只留几个明亮/悲伤节点
  'a100-s1': 'etizolam',
  'a100-s2': 'zaleplon',
  'a101-s2': 'may-be-theanine',
  'a102-s1': 'may-be-theanine',
  'a102-s2': 'may-be-theanine',
  'a103-s1': 'insomnia',
  'a103-s2': 'eszolam',
  'a103-s5': 'zaleplon',
  'a103-s6': 'tears',
  'a105-s1': 'tears',
  'a105-s2': 'tears',
  'a105-s3': 'may-be-theanine',
  'a105-s4': 'tears',
  'a104-s2': 'nervous',
  'a104-s4': 'imprison',
  'a105-s5': 'morphine',
  'a105-s6': 'morphine',
  'a105-s7': 'morphine',
  'a105-s8': 'tears',
  'a105-s9': 'tears',
  'a105-s10': 'tears',

  // 第二幕：默认 may-be-theanine；悲伤/余晖节点
  'a201-s1': 'may-be-theanine',
  'a201-s7': 'may-be-theanine',
  'a201-s10': 'tears',
  'a202-s1': 'tears',
  'a202-s3': 'nervous',
  'a202-s4': 'imprison',
  'a202-s5': 'tears',
  'a202-s6': 'may-be-theanine',
  'a202-s7': 'may-be-theanine',
  'a203-s1': 'insomnia',
  'a203-s2': 'dmh-emotion',
  'a203-s6': 'tears',
  'a203-s7': 'tears',
  'a203-s8': 'tears',
  'a203-s9': 'tears',
  'a203-s10': 'tears',
  'a203-s12': 'insomnia',
  'a203-s13': 'tears',
}

export function getSceneTrack(chapterId: string, sceneId?: string): TrackId {
  if (sceneId && SCENE_TRACK[sceneId]) return SCENE_TRACK[sceneId]
  return CHAPTER_TRACK[chapterId] ?? WIKI_TRACK
}
