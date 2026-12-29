import { useMemo } from 'react'
import { AccessBadge, AccessBlocked } from './accessUi'
import { canAccess, DEPARTMENT_ACCESS } from './access'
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
  const allowed = canAccess(DEPARTMENT_ACCESS, progress.accessLevel)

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
          <div className="dept-detail-meta">
            <span className="dept-code mono">{dept.code}</span>
            <AccessBadge level={DEPARTMENT_ACCESS} />
          </div>
          <h1 className="dept-detail-name">{dept.name}</h1>
          {allowed && <p className="dept-detail-tagline">{dept.tagline}</p>}
        </div>
      </header>

      <article className="dept-paper">
        {allowed ? (
          <>
            <p className="dept-lead">{dept.summary}</p>
            <h2 className="dept-sec">{t('概述')}</h2>
            {dept.overview.map((p, i) => (
              <p key={i}>{p}</p>
            ))}
            {dept.duties.length > 0 && (
              <>
                <h2 className="dept-sec">{t('职能')}</h2>
                <ul className="dept-duties">
                  {dept.duties.map((item, i) => (
                    <li key={i}>{item}</li>
                  ))}
                </ul>
              </>
            )}
          </>
        ) : (
          <AccessBlocked required={DEPARTMENT_ACCESS} />
        )}
      </article>
    </div>
  )
}
