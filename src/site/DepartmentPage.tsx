import { TEXT } from '../texts/text'
import { useMemo } from 'react'
import { AccessBadge, AccessBlocked } from './accessUi'
import { canAccess, departmentAccessLevel } from './access'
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
  const required = departmentAccessLevel(dept.id)
  const allowed = canAccess(required, progress.accessLevel)
  if (dept.hidden && !allowed) return <NotFound title={t('没有这个部门')} />

  return (
    <div className="dept-detail" data-id={dept.id} data-tone={dept.tone}>
      <nav className="reader-crumb" aria-label={t('面包屑')}>
        <a href="#/departments">{t('部门')}</a>
        <span>{TEXT.DepartmentPage.DepartmentPage}</span>
        <span className="mono">{dept.code}</span>
        <span>{TEXT.DepartmentPage.DepartmentPage}</span>
        <span>{dept.name}</span>
      </nav>

      <header className="dept-detail-head">
        <img className="dept-detail-icon" src={asset(dept.icon)} alt="" width={96} height={96} />
        <div className="dept-detail-title">
          <div className="dept-detail-meta">
            <span className="dept-code mono">{dept.code}</span>
            <AccessBadge level={required} />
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
            {dept.aiStatements && dept.aiStatements.length > 0 && (
              <blockquote className="dept-ai-statement">
                {dept.aiStatements.map((line, i) => (
                  <p key={i}>
                    <strong>{line}</strong>
                  </p>
                ))}
                {dept.aiStatementCite && <cite>{dept.aiStatementCite}</cite>}
              </blockquote>
            )}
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
          <AccessBlocked required={required} />
        )}
      </article>
      {dept.id === 'rationality' && (
        <div className="dept-ai-link">
          <span className="dept-ai-link-label">{t('D-04 留下的链接')}</span>
          <a href="#/terminal">{TEXT.DepartmentPage.DepartmentPage_2}</a>
          {progress.d04.step === 'stopped' && (
            <span className="dept-ai-link-note">{t('D-04 已停止运行。停用事由：[已封存]。')}</span>
          )}
        </div>
      )}
    </div>
  )
}
