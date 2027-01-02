import { TEXT } from '../texts/text'
import { AccessBadge } from './accessUi'
import { INTRO_ACCESS } from './access'
import { t } from './i18n'
import { useProgress } from './store'
import { PageHead } from './ui'

export type IntroBlock =
  | { kind: 'p'; text: string }
  | { kind: 'sec'; text: string }
  | { kind: 'quote'; text: string; cite?: string }

export interface IntroCopy {
  lead: string
  blocks: IntroBlock[]
}

const COPY: Record<'zh' | 'en', IntroCopy> = {
  zh: {
    lead: TEXT.IntroPage.COPY_zh_lead,
    blocks: [
      {
        kind: 'p',
        text: TEXT.IntroPage.COPY_zh_blocks_text,
      },
      {
        kind: 'p',
        text: TEXT.IntroPage.COPY_zh_blocks_text_2,
      },
      {
        kind: 'quote',
        text: TEXT.IntroPage.COPY_zh_blocks_text_3,
        cite: TEXT.IntroPage.COPY_zh_blocks_cite,
      },
      { kind: 'sec', text: TEXT.IntroPage.COPY_zh_blocks_text_4 },
      {
        kind: 'p',
        text: TEXT.IntroPage.COPY_zh_blocks_text_5,
      },
      {
        kind: 'p',
        text: TEXT.IntroPage.COPY_zh_blocks_text_6,
      },
      {
        kind: 'p',
        text: TEXT.IntroPage.COPY_zh_blocks_text_7,
      },
      {
        kind: 'p',
        text: TEXT.IntroPage.COPY_zh_blocks_text_8,
      },
      {
        kind: 'p',
        text: TEXT.IntroPage.COPY_zh_blocks_text_9,
      },
      { kind: 'sec', text: TEXT.IntroPage.COPY_zh_blocks_text_10 },
      {
        kind: 'p',
        text: TEXT.IntroPage.COPY_zh_blocks_text_11,
      },
      {
        kind: 'p',
        text: TEXT.IntroPage.COPY_zh_blocks_text_12,
      },
      {
        kind: 'p',
        text: TEXT.IntroPage.COPY_zh_blocks_text_13,
      },
      {
        kind: 'p',
        text: TEXT.IntroPage.COPY_zh_blocks_text_14,
      },
      {
        kind: 'p',
        text: TEXT.IntroPage.COPY_zh_blocks_text_15,
      },
      {
        kind: 'p',
        text: TEXT.IntroPage.COPY_zh_blocks_text_16,
      },
      {
        kind: 'p',
        text: TEXT.IntroPage.COPY_zh_blocks_text_17,
      },
      { kind: 'sec', text: TEXT.ui["访问等级"].zh },
      {
        kind: 'p',
        text: TEXT.IntroPage.COPY_zh_blocks_text_18,
      },
      {
        kind: 'p',
        text: TEXT.IntroPage.COPY_zh_blocks_text_19,
      },
      {
        kind: 'p',
        text: TEXT.IntroPage.COPY_zh_blocks_text_20,
      },
      {
        kind: 'p',
        text: TEXT.IntroPage.COPY_zh_blocks_text_21,
      },
      {
        kind: 'p',
        text: TEXT.IntroPage.COPY_zh_blocks_text_22,
      },
    ],
  },
  en: {
    lead: TEXT.IntroPage.COPY_en_lead,
    blocks: [
      {
        kind: 'p',
        text: TEXT.IntroPage.COPY_en_blocks_text,
      },
      {
        kind: 'p',
        text: TEXT.IntroPage.COPY_en_blocks_text_2,
      },
      {
        kind: 'quote',
        text: TEXT.IntroPage.COPY_en_blocks_text_3,
        cite: TEXT.IntroPage.COPY_en_blocks_cite,
      },
      { kind: 'sec', text: TEXT.IntroPage.COPY_en_blocks_text_4 },
      {
        kind: 'p',
        text: TEXT.IntroPage.COPY_en_blocks_text_5,
      },
      {
        kind: 'p',
        text: TEXT.IntroPage.COPY_en_blocks_text_6,
      },
      {
        kind: 'p',
        text: TEXT.IntroPage.COPY_en_blocks_text_7,
      },
      {
        kind: 'p',
        text: TEXT.IntroPage.COPY_en_blocks_text_8,
      },
      {
        kind: 'p',
        text: TEXT.IntroPage.COPY_en_blocks_text_9,
      },
      { kind: 'sec', text: TEXT.IntroPage.COPY_en_blocks_text_10 },
      {
        kind: 'p',
        text: TEXT.IntroPage.COPY_en_blocks_text_11,
      },
      {
        kind: 'p',
        text: TEXT.IntroPage.COPY_en_blocks_text_12,
      },
      {
        kind: 'p',
        text: TEXT.IntroPage.COPY_en_blocks_text_13,
      },
      {
        kind: 'p',
        text: TEXT.IntroPage.COPY_en_blocks_text_14,
      },
      {
        kind: 'p',
        text: TEXT.IntroPage.COPY_en_blocks_text_15,
      },
      {
        kind: 'p',
        text: TEXT.IntroPage.COPY_en_blocks_text_16,
      },
      {
        kind: 'p',
        text: TEXT.IntroPage.COPY_en_blocks_text_17,
      },
      { kind: 'sec', text: TEXT.IntroPage.COPY_en_blocks_text_18 },
      {
        kind: 'p',
        text: TEXT.IntroPage.COPY_en_blocks_text_19,
      },
      {
        kind: 'p',
        text: TEXT.IntroPage.COPY_en_blocks_text_20,
      },
      {
        kind: 'p',
        text: TEXT.IntroPage.COPY_en_blocks_text_21,
      },
      {
        kind: 'p',
        text: TEXT.IntroPage.COPY_en_blocks_text_22,
      },
      {
        kind: 'p',
        text: TEXT.IntroPage.COPY_en_blocks_text_23,
      },
    ],
  },
}

export function getIntroCopy(locale: 'zh' | 'en'): IntroCopy {
  return COPY[locale]
}

export function IntroPage() {
  const progress = useProgress()
  const c = getIntroCopy(progress.locale === 'en' ? 'en' : 'zh')

  return (
    <div className="reader">
      <PageHead kicker={t('简介')} title={t('关于本站')} right={<AccessBadge level={INTRO_ACCESS} />} />
      <div className="reader-layout reader-layout-wide">
        <article className="paper intro-paper">
          <span className="paper-stamp">{t('简介')}</span>
          <p className="reader-lead">{c.lead}</p>
          {c.blocks.map((b, i) => {
            if (b.kind === 'sec') {
              return (
                <h2 key={i} className="intro-sec">
                  {b.text}
                </h2>
              )
            }
            if (b.kind === 'quote') {
              return (
                <blockquote key={i} className="intro-credo">
                  {b.text}
                  {b.cite && <cite>{b.cite}</cite>}
                </blockquote>
              )
            }
            return <p key={i}>{b.text}</p>
          })}
        </article>
      </div>
    </div>
  )
}
