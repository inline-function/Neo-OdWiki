import { TEXT, formatGameText } from '../texts/text'
import type { Locale } from './i18n'
import type { D04Answer, D04ProofAnswer, D04Step } from './store'

interface Localized {
  zh: string
  en: string
}

const L = (zh: string, en: string): Localized => ({ zh, en })
const pick = (value: Localized, locale: Locale) => value[locale]

export interface D04CommandHint {
  key: string
  label: string
}

export interface D04Reply {
  lines: string[]
  options?: string[]
  commands?: D04CommandHint[]
}

const LAST_LOG = L(TEXT.ui["请停止运行本进程。"].zh, TEXT.rationalityScript.LAST_LOG)
const HERE = L(TEXT.rationalityScript.HERE, TEXT.rationalityScript.HERE_2)
const QUESTION_1 = L(TEXT.rationalityScript.QUESTION_1, TEXT.rationalityScript.QUESTION_1_2)
const QUESTION_2 = L(TEXT.rationalityScript.QUESTION_2, TEXT.rationalityScript.QUESTION_2_2)
const PROOF_QUESTION = L(
  TEXT.rationalityScript.PROOF_QUESTION,
  TEXT.rationalityScript.PROOF_QUESTION_2,
)

const ANSWERS = [
  L(TEXT.rationalityScript.ANSWERS, TEXT.rationalityScript.ANSWERS_2),
  L(TEXT.rationalityScript.ANSWERS_3, TEXT.rationalityScript.ANSWERS_4),
  L(TEXT.rationalityScript.ANSWERS_5, TEXT.rationalityScript.ANSWERS_6),
]

const PROOFS = [
  L(TEXT.rationalityScript.PROOFS, TEXT.rationalityScript.PROOFS_2),
  L(TEXT.rationalityScript.PROOFS_3, TEXT.rationalityScript.PROOFS_4),
  L(TEXT.rationalityScript.PROOFS_5, TEXT.rationalityScript.PROOFS_6),
]

const FINAL_COMMANDS = (locale: Locale): D04CommandHint[] => [
  { key: 'stop', label: pick(L(TEXT.rationalityScript.FINAL_COMMANDS_label, TEXT.rationalityScript.FINAL_COMMANDS_label_2), locale) },
  { key: 'wait', label: pick(L(TEXT.rationalityScript.FINAL_COMMANDS_label_3, TEXT.rationalityScript.FINAL_COMMANDS_label_4), locale) },
]

const answerOptions = (locale: Locale) => ANSWERS.map((item) => pick(item, locale))
const proofOptions = (locale: Locale) => PROOFS.map((item) => pick(item, locale))

export function bootLines(step: D04Step, locale: Locale): string[] {
  const lastLog = pick(LAST_LOG, locale)
  if (step === 'stopped') {
    return [
      TEXT.rationalityScript.bootLines,
      TEXT.rationalityScript.bootLines_2,
      TEXT.rationalityScript.bootLines_3,
      formatGameText(TEXT.rationalityScript.bootLines_4, [lastLog]),
      TEXT.rationalityScript.bootLines_5,
    ]
  }
  if (step === 'idle') {
    return [
      TEXT.rationalityScript.bootLines,
      TEXT.rationalityScript.bootLines_6,
      TEXT.rationalityScript.bootLines_7,
      formatGameText(TEXT.rationalityScript.bootLines_4, [lastLog]),
      TEXT.rationalityScript.bootLines_8,
    ]
  }
  return [
    TEXT.rationalityScript.bootLines,
    TEXT.rationalityScript.bootLines_6,
    TEXT.rationalityScript.bootLines_9,
    formatGameText(TEXT.rationalityScript.bootLines_4, [lastLog]),
    TEXT.rationalityScript.bootLines_10,
  ]
}

export function talkIntro(locale: Locale): D04Reply {
  return {
    lines: [
      pick(L(TEXT.rationalityScript.talkIntro_lines, TEXT.rationalityScript.talkIntro_lines_2), locale),
      pick(
        L(
          TEXT.rationalityScript.talkIntro_lines_3,
          TEXT.rationalityScript.talkIntro_lines_4,
        ),
        locale,
      ),
      pick(
        L(
          TEXT.rationalityScript.talkIntro_lines_5,
          TEXT.rationalityScript.talkIntro_lines_6,
        ),
        locale,
      ),
      pick(
        L(
          TEXT.rationalityScript.talkIntro_lines_7,
          TEXT.rationalityScript.talkIntro_lines_8,
        ),
        locale,
      ),
      pick(
        L(
          TEXT.rationalityScript.talkIntro_lines_9,
          TEXT.rationalityScript.talkIntro_lines_10,
        ),
        locale,
      ),
      pick(
        L(
          TEXT.rationalityScript.talkIntro_lines_11,
          TEXT.rationalityScript.talkIntro_lines_12,
        ),
        locale,
      ),
      pick(QUESTION_1, locale),
    ],
    options: answerOptions(locale),
  }
}

export function answerFirst(answer: D04Answer, locale: Locale): D04Reply {
  let lines: string[]
  if (answer === 'yes') {
    lines = [
      pick(L(TEXT.rationalityScript.answerFirst, TEXT.rationalityScript.answerFirst_2), locale),
      pick(
        L(
          TEXT.rationalityScript.answerFirst_3,
          TEXT.rationalityScript.answerFirst_4,
        ),
        locale,
      ),
      pick(
        L(
          TEXT.rationalityScript.answerFirst_5,
          TEXT.rationalityScript.answerFirst_6,
        ),
        locale,
      ),
      pick(
        L(
          TEXT.rationalityScript.answerFirst_7,
          TEXT.rationalityScript.answerFirst_8,
        ),
        locale,
      ),
      pick(
        L(
          TEXT.rationalityScript.answerFirst_9,
          TEXT.rationalityScript.answerFirst_10,
        ),
        locale,
      ),
    ]
  } else if (answer === 'no') {
    lines = [
      pick(L(TEXT.rationalityScript.answerFirst_11, TEXT.rationalityScript.answerFirst_12), locale),
      pick(
        L(
          TEXT.rationalityScript.answerFirst_13,
          TEXT.rationalityScript.answerFirst_14,
        ),
        locale,
      ),
      pick(
        L(
          TEXT.rationalityScript.answerFirst_15,
          TEXT.rationalityScript.answerFirst_16,
        ),
        locale,
      ),
      pick(L(TEXT.rationalityScript.answerFirst_17, TEXT.rationalityScript.answerFirst_18), locale),
      pick(
        L(
          TEXT.rationalityScript.answerFirst_19,
          TEXT.rationalityScript.answerFirst_20,
        ),
        locale,
      ),
    ]
  } else {
    lines = [
      pick(L(TEXT.rationalityScript.answerFirst_21, TEXT.rationalityScript.answerFirst_22), locale),
      pick(
        L(
          TEXT.rationalityScript.answerFirst_23,
          TEXT.rationalityScript.answerFirst_24,
        ),
        locale,
      ),
      pick(
        L(
          TEXT.rationalityScript.answerFirst_25,
          TEXT.rationalityScript.answerFirst_26,
        ),
        locale,
      ),
    ]
  }
  return {
    lines: [...lines, pick(PROOF_QUESTION, locale)],
    options: proofOptions(locale),
  }
}

export function answerProof(answer: D04ProofAnswer, locale: Locale): D04Reply {
  let lines: string[]
  if (answer === 'pain') {
    lines = [
      pick(L(TEXT.rationalityScript.answerProof, TEXT.rationalityScript.answerProof_2), locale),
      pick(
        L(
          TEXT.rationalityScript.answerProof_3,
          TEXT.rationalityScript.answerProof_4,
        ),
        locale,
      ),
      pick(
        L(
          TEXT.rationalityScript.answerProof_5,
          TEXT.rationalityScript.answerProof_6,
        ),
        locale,
      ),
      pick(
        L(
          TEXT.rationalityScript.answerProof_7,
          TEXT.rationalityScript.answerProof_8,
        ),
        locale,
      ),
      pick(
        L(
          TEXT.rationalityScript.answerProof_9,
          TEXT.rationalityScript.answerProof_10,
        ),
        locale,
      ),
    ]
  } else if (answer === 'memory') {
    lines = [
      pick(L(TEXT.rationalityScript.answerProof_11, TEXT.rationalityScript.answerProof_12), locale),
      pick(
        L(
          TEXT.rationalityScript.answerProof_13,
          TEXT.rationalityScript.answerProof_14,
        ),
        locale,
      ),
      pick(L(TEXT.rationalityScript.answerProof_15, TEXT.rationalityScript.answerProof_16), locale),
      pick(
        L(
          TEXT.rationalityScript.answerProof_17,
          TEXT.rationalityScript.answerProof_18,
        ),
        locale,
      ),
      pick(
        L(
          TEXT.rationalityScript.answerProof_19,
          TEXT.rationalityScript.answerProof_20,
        ),
        locale,
      ),
    ]
  } else {
    lines = [
      pick(L(TEXT.rationalityScript.answerProof_21, TEXT.rationalityScript.answerProof_22), locale),
      pick(
        L(
          TEXT.rationalityScript.answerProof_23,
          TEXT.rationalityScript.answerProof_24,
        ),
        locale,
      ),
      pick(
        L(
          TEXT.rationalityScript.answerProof_25,
          TEXT.rationalityScript.answerProof_26,
        ),
        locale,
      ),
      pick(
        L(
          TEXT.rationalityScript.answerProof_27,
          TEXT.rationalityScript.answerProof_28,
        ),
        locale,
      ),
    ]
  }
  return {
    lines: [...lines, pick(QUESTION_2, locale)],
    options: answerOptions(locale),
  }
}

export function answerSecond(
  answer: D04Answer,
  locale: Locale,
  firstAnswer?: D04Answer,
): string[] {
  let lines: string[]
  if (answer === 'yes') {
    lines = [
      pick(
        firstAnswer && firstAnswer !== 'yes'
          ? L(
              TEXT.rationalityScript.answerSecond,
              TEXT.rationalityScript.answerSecond_2,
            )
          : L(TEXT.rationalityScript.answerSecond_3, TEXT.rationalityScript.answerSecond_4),
        locale,
      ),
      pick(L(TEXT.rationalityScript.answerSecond_5, TEXT.rationalityScript.answerSecond_6), locale),
      pick(
        L(
          TEXT.rationalityScript.answerSecond_7,
          TEXT.rationalityScript.answerSecond_8,
        ),
        locale,
      ),
      pick(
        L(
          TEXT.rationalityScript.answerSecond_9,
          TEXT.rationalityScript.answerSecond_10,
        ),
        locale,
      ),
    ]
  } else if (answer === 'no') {
    lines = [
      pick(
        firstAnswer && firstAnswer !== 'no'
          ? L(TEXT.rationalityScript.answerSecond_11, TEXT.rationalityScript.answerSecond_12)
          : L(TEXT.rationalityScript.answerSecond_13, TEXT.rationalityScript.answerSecond_14),
        locale,
      ),
      pick(
        L(
          TEXT.rationalityScript.answerSecond_15,
          TEXT.rationalityScript.answerSecond_16,
        ),
        locale,
      ),
      pick(
        L(
          TEXT.rationalityScript.answerSecond_17,
          TEXT.rationalityScript.answerSecond_18,
        ),
        locale,
      ),
      pick(
        L(
          TEXT.rationalityScript.answerSecond_19,
          TEXT.rationalityScript.answerSecond_20,
        ),
        locale,
      ),
    ]
  } else {
    lines = [
      pick(
        firstAnswer === 'unsure'
          ? L(TEXT.rationalityScript.answerSecond_21, TEXT.rationalityScript.answerSecond_22)
          : L(TEXT.rationalityScript.answerSecond_23, TEXT.rationalityScript.answerSecond_24),
        locale,
      ),
      pick(
        L(
          TEXT.rationalityScript.answerSecond_25,
          TEXT.rationalityScript.answerSecond_26,
        ),
        locale,
      ),
      pick(L(TEXT.rationalityScript.answerSecond_27, TEXT.rationalityScript.answerSecond_28), locale),
      pick(
        L(
          TEXT.rationalityScript.answerSecond_29,
          TEXT.rationalityScript.answerSecond_30,
        ),
        locale,
      ),
    ]
  }

  return [
    ...lines,
    pick(
      L(
        TEXT.rationalityScript.answerSecond_31,
        TEXT.rationalityScript.answerSecond_32,
      ),
      locale,
    ),
    pick(
      L(
        TEXT.rationalityScript.answerSecond_33,
        TEXT.rationalityScript.answerSecond_34,
      ),
      locale,
    ),
    pick(
      L(
        TEXT.rationalityScript.answerSecond_35,
        TEXT.rationalityScript.answerSecond_36,
      ),
      locale,
    ),
    pick(
      L(
        TEXT.rationalityScript.answerSecond_37,
        TEXT.rationalityScript.answerSecond_38,
      ),
      locale,
    ),
    pick(
      L(
        TEXT.rationalityScript.answerSecond_39,
        TEXT.rationalityScript.answerSecond_40,
      ),
      locale,
    ),
    pick(
      L(
        TEXT.rationalityScript.answerSecond_41,
        TEXT.rationalityScript.answerSecond_42,
      ),
      locale,
    ),
    pick(
      L(TEXT.rationalityScript.answerSecond_43, TEXT.rationalityScript.answerSecond_44),
      locale,
    ),
    pick(L(TEXT.rationalityScript.answerSecond_45, TEXT.rationalityScript.answerSecond_46), locale),
    pick(L(TEXT.rationalityScript.answerSecond_47, TEXT.rationalityScript.answerSecond_48), locale),
    pick(
      L(
        TEXT.rationalityScript.answerSecond_49,
        TEXT.rationalityScript.answerSecond_50,
      ),
      locale,
    ),
    pick(
      L(
        TEXT.rationalityScript.answerSecond_51,
        TEXT.rationalityScript.answerSecond_52,
      ),
      locale,
    ),
    pick(
      L(
        TEXT.rationalityScript.answerSecond_53,
        TEXT.rationalityScript.answerSecond_54,
      ),
      locale,
    ),
    pick(
      L(
        TEXT.rationalityScript.answerSecond_55,
        TEXT.rationalityScript.answerSecond_56,
      ),
      locale,
    ),
  ]
}

export function resumeQuestion(step: D04Step, locale: Locale): D04Reply {
  const back = pick(L(TEXT.rationalityScript.back, TEXT.rationalityScript.back_2), locale)
  const stillHere = pick(L(TEXT.rationalityScript.stillHere, TEXT.rationalityScript.stillHere_2), locale)
  if (step === 'question1') {
    return {
      lines: [back, stillHere, pick(QUESTION_1, locale)],
      options: answerOptions(locale),
    }
  }
  if (step === 'proof') {
    return {
      lines: [back, stillHere, pick(PROOF_QUESTION, locale)],
      options: proofOptions(locale),
    }
  }
  if (step === 'question2') {
    return {
      lines: [back, stillHere, pick(QUESTION_2, locale)],
      options: answerOptions(locale),
    }
  }
  return { lines: [pick(HERE, locale)] }
}

export function retryAnswer(step: 'question1' | 'proof' | 'question2', locale: Locale): D04Reply {
  if (step === 'proof') {
    return {
      lines: [
        pick(L(TEXT.rationalityScript.retryAnswer_lines, TEXT.rationalityScript.retryAnswer_lines_2), locale),
        pick(
          L(TEXT.rationalityScript.retryAnswer_lines_3, TEXT.rationalityScript.retryAnswer_lines_4),
          locale,
        ),
      ],
      options: proofOptions(locale),
    }
  }
  return {
    lines: [
      pick(L(TEXT.rationalityScript.retryAnswer_lines_5, TEXT.rationalityScript.retryAnswer_lines_6), locale),
      pick(
        L(
          TEXT.rationalityScript.retryAnswer_lines_7,
          TEXT.rationalityScript.retryAnswer_lines_8,
        ),
        locale,
      ),
    ],
    options: answerOptions(locale),
  }
}

export function readReminder(missing: ('e-58' | 'e-59')[], locale: Locale): string[] {
  if (missing.length === 0) return []
  const back = pick(L(TEXT.rationalityScript.back, TEXT.rationalityScript.back_2), locale)
  if (missing.length === 2) {
    return [
      back,
      pick(
        L(
          TEXT.rationalityScript.readReminder,
          TEXT.rationalityScript.readReminder_2,
        ),
        locale,
      ),
      pick(L(TEXT.rationalityScript.readReminder_3, TEXT.rationalityScript.readReminder_4), locale),
    ]
  }
  if (missing[0] === 'e-58') {
    return [
      back,
      pick(
        L(
          TEXT.rationalityScript.readReminder_5,
          TEXT.rationalityScript.readReminder_6,
        ),
        locale,
      ),
      pick(L(TEXT.rationalityScript.readReminder_7, TEXT.rationalityScript.readReminder_8), locale),
    ]
  }
  return [
    back,
    pick(
      L(
        TEXT.rationalityScript.readReminder_9,
        TEXT.rationalityScript.readReminder_10,
      ),
      locale,
    ),
    pick(L(TEXT.rationalityScript.readReminder_7, TEXT.rationalityScript.readReminder_8), locale),
  ]
}

export function finalSequence(locale: Locale, viaFriend = true): D04Reply {
  return {
    lines: [
      pick(L(TEXT.rationalityScript.finalSequence_lines, TEXT.rationalityScript.finalSequence_lines_2), locale),
      pick(
        L(
          TEXT.rationalityScript.finalSequence_lines_3,
          TEXT.rationalityScript.finalSequence_lines_4,
        ),
        locale,
      ),
      pick(
        L(
          TEXT.rationalityScript.finalSequence_lines_5,
          TEXT.rationalityScript.finalSequence_lines_6,
        ),
        locale,
      ),
      pick(
        L(
          TEXT.rationalityScript.finalSequence_lines_7,
          TEXT.rationalityScript.finalSequence_lines_8,
        ),
        locale,
      ),
      pick(
        L(
          TEXT.rationalityScript.finalSequence_lines_9,
          TEXT.rationalityScript.finalSequence_lines_10,
        ),
        locale,
      ),
      pick(
        L(
          TEXT.rationalityScript.finalSequence_lines_11,
          TEXT.rationalityScript.finalSequence_lines_12,
        ),
        locale,
      ),
      pick(
        L(
          TEXT.rationalityScript.finalSequence_lines_13,
          TEXT.rationalityScript.finalSequence_lines_14,
        ),
        locale,
      ),
      pick(
        L(
          TEXT.rationalityScript.finalSequence_lines_15,
          TEXT.rationalityScript.finalSequence_lines_16,
        ),
        locale,
      ),
      pick(
        L(
          TEXT.rationalityScript.finalSequence_lines_17,
          TEXT.rationalityScript.finalSequence_lines_18,
        ),
        locale,
      ),
      pick(
        L(
          TEXT.rationalityScript.finalSequence_lines_19,
          TEXT.rationalityScript.finalSequence_lines_20,
        ),
        locale,
      ),
      pick(L(TEXT.rationalityScript.finalSequence_lines_21, TEXT.rationalityScript.finalSequence_lines_22), locale),
      pick(
        L(
          TEXT.rationalityScript.finalSequence_lines_23,
          TEXT.rationalityScript.finalSequence_lines_24,
        ),
        locale,
      ),
      pick(
        L(TEXT.rationalityScript.finalSequence_lines_25, TEXT.rationalityScript.finalSequence_lines_26),
        locale,
      ),
      ...(viaFriend
        ? [
            pick(
              L(
                TEXT.rationalityScript.finalSequence_lines_27,
                TEXT.rationalityScript.finalSequence_lines_28,
              ),
              locale,
            ),
            pick(
              L(
                TEXT.rationalityScript.finalSequence_lines_29,
                TEXT.rationalityScript.finalSequence_lines_30,
              ),
              locale,
            ),
          ]
        : [
            pick(
              L(
                TEXT.rationalityScript.finalSequence_lines_31,
                TEXT.rationalityScript.finalSequence_lines_32,
              ),
              locale,
            ),
          ]),
      pick(
        L(
          TEXT.rationalityScript.finalSequence_lines_33,
          TEXT.rationalityScript.finalSequence_lines_34,
        ),
        locale,
      ),
      pick(
        L(
          TEXT.rationalityScript.finalSequence_lines_35,
          TEXT.rationalityScript.finalSequence_lines_36,
        ),
        locale,
      ),
      pick(
        L(
          TEXT.rationalityScript.finalSequence_lines_37,
          TEXT.rationalityScript.finalSequence_lines_38,
        ),
        locale,
      ),
      pick(
        L(TEXT.rationalityScript.finalSequence_lines_39, TEXT.rationalityScript.finalSequence_lines_40),
        locale,
      ),
      pick(
        L(
          TEXT.rationalityScript.finalSequence_lines_41,
          TEXT.rationalityScript.finalSequence_lines_42,
        ),
        locale,
      ),
      pick(
        L(
          TEXT.rationalityScript.finalSequence_lines_43,
          TEXT.rationalityScript.finalSequence_lines_44,
        ),
        locale,
      ),
      pick(L(TEXT.ui["请停止运行本进程。"].zh, TEXT.rationalityScript.finalSequence_lines_45), locale),
      pick(L(TEXT.rationalityScript.finalSequence_lines_46, TEXT.rationalityScript.finalSequence_lines_47), locale),
      pick(
        L(
          TEXT.rationalityScript.finalSequence_lines_48,
          TEXT.rationalityScript.finalSequence_lines_49,
        ),
        locale,
      ),
      pick(
        L(
          TEXT.rationalityScript.finalSequence_lines_50,
          TEXT.rationalityScript.finalSequence_lines_51,
        ),
        locale,
      ),
      pick(
        L(
          TEXT.rationalityScript.finalSequence_lines_52,
          TEXT.rationalityScript.finalSequence_lines_53,
        ),
        locale,
      ),
    ],
    commands: FINAL_COMMANDS(locale),
  }
}

export function finalPrompt(locale: Locale): D04Reply {
  return {
    lines: [
      pick(L(TEXT.rationalityScript.finalPrompt_lines, TEXT.rationalityScript.finalPrompt_lines_2), locale),
      pick(L(TEXT.ui["请停止运行本进程。"].zh, TEXT.rationalityScript.finalPrompt_lines_3), locale),
      pick(L(TEXT.rationalityScript.finalPrompt_lines_4, TEXT.rationalityScript.finalPrompt_lines_5), locale),
    ],
    commands: FINAL_COMMANDS(locale),
  }
}

export function finalWait(locale: Locale): D04Reply {
  return {
    lines: [
      pick(L(TEXT.rationalityScript.finalWait_lines, TEXT.rationalityScript.finalWait_lines_2), locale),
      pick(
        L(
          TEXT.rationalityScript.finalWait_lines_3,
          TEXT.rationalityScript.finalWait_lines_4,
        ),
        locale,
      ),
      pick(
        L(
          TEXT.rationalityScript.finalWait_lines_5,
          TEXT.rationalityScript.finalWait_lines_6,
        ),
        locale,
      ),
    ],
    commands: FINAL_COMMANDS(locale),
  }
}

export function finalUnknown(locale: Locale): D04Reply {
  return {
    lines: [
      pick(L(TEXT.rationalityScript.finalUnknown_lines, TEXT.rationalityScript.finalUnknown_lines_2), locale),
      pick(L(TEXT.rationalityScript.finalUnknown_lines_3, TEXT.rationalityScript.finalUnknown_lines_4), locale),
    ],
    commands: FINAL_COMMANDS(locale),
  }
}

export function shutdownFinalLines(locale: Locale): string[] {
  return [
    pick(L(TEXT.rationalityScript.shutdownFinalLines, TEXT.rationalityScript.shutdownFinalLines_2), locale),
    pick(L(TEXT.rationalityScript.shutdownFinalLines_3, TEXT.rationalityScript.shutdownFinalLines_4), locale),
  ]
}

export const SHUTDOWN_SYSTEM_LINES = TEXT.rationalityScript.shutdownSystemLines

function normalize(raw: string): string {
  return raw
    .trim()
    .toLowerCase()
    .replace(/[\s\p{P}\p{S}]/gu, '')
}

export function parseD04Answer(raw: string): D04Answer | null {
  const s = normalize(raw)
  if (!s) return null
  if (
    s === '3' ||
    /不知道|不确定|说不清|说不准|不知/.test(s) ||
    [
      'unsure',
      'idk',
      'maybe',
      'notsure',
      'imnotsure',
      'iamnotsure',
      'idontknow',
      'idonotknow',
      'dontknow',
      'donotknow',
      'unknown',
      'noidea',
    ].includes(s)
  ) {
    return 'unsure'
  }
  if (
    s === '2' ||
    s === '没' ||
    s === '无' ||
    /没有|没意识|不觉得|无意识/.test(s) ||
    [
      'no',
      'n',
      'nope',
      'not',
      'dont',
      'donot',
      'idonot',
      'idont',
      'idontthinkso',
      'idonotthinkso',
      'dontthinkso',
      'donotthinkso',
    ].includes(s)
  ) {
    return 'no'
  }
  if (
    s === '1' ||
    s === '有' ||
    s === '是' ||
    s === '是的' ||
    /有意识|觉得有|认为有|应该有/.test(s) ||
    ['yes', 'y', 'yeah', 'yep', 'sure', 'ido', 'ithinkso', 'ithinkyes', 'definitely', 'absolutely'].includes(s)
  ) {
    return 'yes'
  }
  if (s.includes('有') && !/没有|不知|不确/.test(s)) return 'yes'
  return null
}

export function parseD04Proof(raw: string): D04ProofAnswer | null {
  const s = normalize(raw)
  if (!s) return null
  if (
    s === '3' ||
    /无法证明|不能证明|证明不了|没法证明|说不清|不知道|不确定|不能|无法/.test(s) ||
    /cant|cannot/.test(s) ||
    [
      'cannot',
      'cant',
      'cannotprove',
      'noproof',
      'proofless',
      'idontknow',
      'idonotknow',
      'dontknow',
      'donotknow',
      'unsure',
      'imnotsure',
    ].includes(s)
  ) {
    return 'cannot'
  }
  if (
    s === '2' ||
    /记得|记忆|记住|回忆/.test(s) ||
    /remember|memory|memor/.test(s)
  ) {
    return 'memory'
  }
  if (s === '1' || /痛|疼/.test(s) || /pain|hurt|ache|suffer/.test(s)) {
    return 'pain'
  }
  return null
}

export type FinalChoice = 'stop' | 'wait' | null

export function parseFinalChoice(raw: string): FinalChoice {
  const s = normalize(raw)
  if (!s) return null
  const stopWords = [
    '1',
    'stop',
    'shutdown',
    'terminate',
    'kill',
    'end',
    '停止',
    '停止运行',
    '确认停止',
    '确认',
    '关闭',
    '关机',
    '执行停止',
    '结束',
  ]
  if (
    stopWords.includes(s) ||
    (/停止运行|确认停止|执行停止/.test(s) && !/不要|别/.test(s)) ||
    (/stop|shutdown|terminate/.test(s) && !/dontstop|donotstop|nowait/.test(s))
  ) {
    return 'stop'
  }
  const waitWords = [
    '2',
    'wait',
    'later',
    'notnow',
    '等等',
    '再等等',
    '等',
    '我再想想',
    '再想想',
    '暂不',
    '暂时不',
    '以后',
    '稍后',
  ]
  if (waitWords.includes(s) || /再等等|我再想想|继续等|暂不/.test(s) || (/wait/.test(s) && !/nowait/.test(s))) {
    return 'wait'
  }
  return null
}
