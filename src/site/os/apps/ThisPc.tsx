import { TEXT } from '../../../texts/text'
import { useEffect, useMemo, useState } from 'react'
import { asset } from '../../asset'
import { t } from '../../i18n'
import { useProgress } from '../../store'
import { FsGlyph } from '../icons'
import {
  findNodeTrail,
  getFsRoots,
  pick,
  type FsKind,
  type FsNode,
  type OsAppId,
} from '../osData'

function kindLabel(kind: FsKind): string {
  switch (kind) {
    case 'drive':
      return t('磁盘')
    case 'folder':
      return t('文件夹')
    case 'image':
      return t('图片')
    case 'locked':
      return t('受保护')
    case 'app':
      return t('应用程序')
    case 'shortcut':
      return t('快捷方式')
    default:
      return t('文本')
  }
}

function parsePath(value?: string): string[] {
  return value ? value.split('/').filter(Boolean) : []
}

export function ThisPc({
  initialPath,
  pathTick,
  onOpenApp,
}: {
  initialPath?: string
  pathTick?: number
  onOpenApp?: (id: OsAppId) => void
}) {
  const progress = useProgress()
  const locale = progress.locale
  const [path, setPath] = useState<string[]>(() => parsePath(initialPath))
  const [selectedId, setSelectedId] = useState<string | null>(null)
  const roots = useMemo(
    () => getFsRoots(progress.readEntries, progress.ideInstalled, progress.locale),
    [progress.readEntries, progress.ideInstalled, progress.locale],
  )
  const trail = useMemo(() => findNodeTrail(roots, path), [roots, path])
  const current = trail && trail.length > 0 ? trail[trail.length - 1] : null
  const items = current ? current.children ?? [] : roots
  const selected = useMemo(
    () => items.find((node) => node.id === selectedId) ?? null,
    [items, selectedId],
  )

  useEffect(() => {
    if (initialPath === undefined) return
    setPath(parsePath(initialPath))
    setSelectedId(null)
  }, [initialPath, pathTick])

  const goTo = (nextPath: string[]) => {
    setPath(nextPath)
    setSelectedId(null)
  }

  const openNode = (node: FsNode) => {
    if (node.kind === 'shortcut' && node.target) {
      if (node.target.type === 'app') onOpenApp?.(node.target.appId)
      else goTo([...node.target.path])
      return
    }
    if (node.kind === 'app' && node.appId) {
      onOpenApp?.(node.appId)
    }
  }

  const activate = (node: FsNode) => {
    if (node.kind === 'drive' || node.kind === 'folder') {
      goTo([...path, node.id])
      return
    }
    setSelectedId(node.id)
  }

  return (
    <div className="os-app os-fs">
      <div className="os-app-toolbar">
        <button
          type="button"
          className="os-btn os-btn-sm"
          onClick={() => goTo(path.slice(0, -1))}
          disabled={path.length === 0}
          aria-label={t('返回上一级')}
          title={t('返回上一级')}
        >
          {TEXT.os_apps_ThisPc.ThisPc}
        </button>
        <nav className="os-crumbs" aria-label={t('当前位置')}>
          <button type="button" onClick={() => goTo([])}>
            {t('此电脑')}
          </button>
          {trail?.map((node, index) => (
            <span key={node.id} className="os-crumb-group">
              <span className="os-crumb-sep" aria-hidden="true">
                {TEXT.os_apps_ThisPc.ThisPc_2}
              </span>
              <button type="button" onClick={() => goTo(path.slice(0, index + 1))}>
                {pick(node.name, locale)}
              </button>
            </span>
          ))}
        </nav>
      </div>

      <div className="os-fs-main">
        <aside className="os-fs-side" aria-label={t('位置')}>
          <div className="os-fs-side-title">{t('位置')}</div>
          <button
            type="button"
            className={path.length === 0 ? 'active' : ''}
            onClick={() => goTo([])}
          >
            <FsGlyph kind="drive" />
            <span>{t('此电脑')}</span>
          </button>
          {roots.map((drive) => (
            <button
              key={drive.id}
              type="button"
              className={path[0] === drive.id ? 'active' : ''}
              onClick={() => goTo([drive.id])}
            >
              <FsGlyph kind={drive.kind} />
              <span>{pick(drive.name, locale)}</span>
            </button>
          ))}
        </aside>

        <div className="os-fs-list-pane">
          <div className="os-fs-list" role="group" aria-label={t('文件列表')}>
            {items.length === 0 ? (
              <div className="os-empty">
                <p>{t('这个文件夹是空的。')}</p>
              </div>
            ) : (
              items.map((node) => (
                <button
                  key={node.id}
                  type="button"
                  className={`os-fs-row${selectedId === node.id ? ' selected' : ''}`}
                  onClick={() => activate(node)}
                  onDoubleClick={() => {
                    if (node.kind !== 'drive' && node.kind !== 'folder') openNode(node)
                  }}
                  title={pick(node.name, locale)}
                >
                  <FsGlyph kind={node.kind} />
                  <span className="os-fs-name">{pick(node.name, locale)}</span>
                  <span className="os-fs-type">{kindLabel(node.kind)}</span>
                </button>
              ))
            )}
          </div>
        </div>

        <aside className="os-fs-preview" aria-live="polite">
          {selected ? (
            <>
              <h3>
                <FsGlyph kind={selected.kind} />
                {pick(selected.name, locale)}
              </h3>
              {selected.meta && <div className="os-preview-meta">{pick(selected.meta, locale)}</div>}
              {selected.kind === 'image' && selected.src && (
                <img
                  className="os-preview-img"
                  src={asset(selected.src)}
                  alt={selected.alt ? pick(selected.alt, locale) : ''}
                />
              )}
              {selected.kind === 'text' && selected.content && (
                <pre className="os-preview-text">{pick(selected.content, locale)}</pre>
              )}
              {(selected.kind === 'app' || selected.kind === 'shortcut') && (
                <>
                  {selected.content && (
                    <p className="os-preview-text">{pick(selected.content, locale)}</p>
                  )}
                  <button
                    type="button"
                    className="os-btn os-btn-sm"
                    onClick={() => openNode(selected)}
                  >
                    {t('打开')}
                  </button>
                </>
              )}
            </>
          ) : (
            <div className="os-empty">
              <p>{t('选择项目以预览')}</p>
            </div>
          )}
        </aside>
      </div>

      <div className="os-status">
        <span>{t('本地磁盘')}</span>
        <span>{t('{n} 项', { n: items.length })}</span>
      </div>
    </div>
  )
}
