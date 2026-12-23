import { useMemo } from 'react'
import { asset } from './asset'
import { getDepartment } from './departments'
import { localizeDepartment } from './departments.en'
import { t } from './i18n'
import { NotFound } from './pages'
import { useProgress } from './store'
import './departments.css'

export function DepartmentPage({ id }: { id?: string }) {
  const progress = useProgress()
  const dept = useMemo(() => {
    const found = getDepartment(id)
    return found ? localizeDepartment(found, progress.locale) : undefined
  }, [id, progress.locale])

  if (!dept) return <NotFound title={t('没有这个部门')} />

  return (
    <div className="dept-detail" data-id={dept.id} data-tone={dept.tone}>
      <nav className="reader-crumb" aria-label={t('面包屑')}>
        <a href="#/departments">{t('部门')}</a>
        <span>/</span>
        <span className="mono">{dept.code}</span>
        <span>/</span>
        <span>{dept.name}</span>
      </nav>

      <header className="dept-detail-head">
        <img className="dept-detail-icon" src={asset(dept.icon)} alt="" width={96} height={96} />
        <div className="dept-detail-title">
          <span className="dept-code mono">{dept.code}</span>
          <h1 className="dept-detail-name">{dept.name}</h1>
          <p className="dept-detail-tagline">{dept.tagline}</p>
        </div>
      </header>

      <article className="dept-paper">
        <p className="dept-lead">{dept.summary}</p>
        <h2 className="dept-sec">{t('概述')}</h2>
        {dept.overview.map((p, i) => (
          <p key={i}>{p}</p>
        ))}
        <h2 className="dept-sec">{t('职能')}</h2>
        <ul className="dept-duties">
          {dept.duties.map((item, i) => (
            <li key={i}>{item}</li>
          ))}
        </ul>
      </article>
    </div>
  )
}
