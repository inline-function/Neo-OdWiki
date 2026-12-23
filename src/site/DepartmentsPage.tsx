import { useMemo } from 'react'
import { asset } from './asset'
import { DEPARTMENTS } from './departments'
import { localizeDepartments } from './departments.en'
import { t } from './i18n'
import { useProgress } from './store'
import { PageHead } from './ui'
import './departments.css'

export function DepartmentsPage() {
  const progress = useProgress()
  const departments = useMemo(() => localizeDepartments(DEPARTMENTS, progress.locale), [progress.locale])

  return (
    <>
      <PageHead kicker={t('部门')} title={t('站点部门')} />

      <div className="dept-grid" data-gated>
        {departments.map((d) => (
          <a key={d.id} className="dept-card" data-id={d.id} data-tone={d.tone} href={`#/department/${d.id}`}>
            <span className="dept-card-head">
              <img className="dept-icon" src={asset(d.icon)} alt="" width={72} height={72} />
              <span className="dept-heading">
                <span className="dept-code mono">{d.code}</span>
                <span className="dept-name">{d.name}</span>
                <span className="dept-tagline">{d.tagline}</span>
              </span>
            </span>
            <span className="dept-card-summary">{d.summary}</span>
          </a>
        ))}
      </div>
    </>
  )
}
