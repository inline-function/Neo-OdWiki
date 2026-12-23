import { t } from './i18n'
import { useProgress } from './store'
import { PageHead } from './ui'

interface IntroCopy {
  lead: string
  body: string[]
}

const COPY: Record<'zh' | 'en', IntroCopy> = {
  zh: {
    lead: '你到了。',
    body: [
      '这里是高原的档案站。',
    ],
  },
  en: {
    lead: 'You have arrived.',
    body: [
      'This is the Plateau\u2019s archive.',
    ],
  },
}

export function IntroPage() {
  const progress = useProgress()
  const c = progress.locale === 'en' ? COPY.en : COPY.zh

  return (
    <div className="reader">
      <PageHead kicker={t('简介')} title={t('关于本站')} />
      <div className="reader-layout reader-layout-wide">
        <article className="paper">
          <span className="paper-stamp">{t('简介')}</span>
          <p className="reader-lead">{c.lead}</p>
          {c.body.map((p, i) => (
            <p key={i}>{p}</p>
          ))}
        </article>
      </div>
    </div>
  )
}
