import { TEXT, formatGameText } from '../../../texts/text'
import { useRef, useState } from 'react'
import { t } from '../../i18n'
import { patchProgress, useProgress } from '../../store'

const DEFAULT_SCRIPT = TEXT.os_apps_Catalyst.DEFAULT_SCRIPT

const sleep = (ms: number) => new Promise<void>((resolve) => window.setTimeout(resolve, ms))

export function Catalyst() {
  const progress = useProgress()
  const [code, setCode] = useState(DEFAULT_SCRIPT)
  const [logs, setLogs] = useState<string[]>([])
  const [running, setRunning] = useState(false)
  const gutterRef = useRef<HTMLPreElement>(null)

  const run = async () => {
    if (running) return
    setRunning(true)
    const lines: string[] = []
    const push = async (line: string, delay = 260) => {
      lines.push(line)
      setLogs([...lines])
      await sleep(delay)
    }

    await push(TEXT.os_apps_Catalyst.run, 160)
    if (!progress.login) {
      await push(TEXT.os_apps_Catalyst.run_2, 200)
      await push(TEXT.os_apps_Catalyst.run_3, 200)
      setRunning(false)
      return
    }
    if (progress.login.level === 'Gamma') {
      await push(formatGameText(TEXT.os_apps_Catalyst.run_4, [progress.login.username]))
      await push(TEXT.os_apps_Catalyst.run_5, 220)
    } else {
      await push(formatGameText(TEXT.os_apps_Catalyst.run_6, [progress.login.username]), 280)
      await push(TEXT.os_apps_Catalyst.run_7, 300)
      await push(TEXT.os_apps_Catalyst.run_8, 280)
      patchProgress({
        accessLevel: 'Gamma',
        login: { ...progress.login, level: 'Gamma' },
      })
    }
    await push(TEXT.os_apps_Catalyst.run_9, 280)
    setRunning(false)
  }

  return (
    <div className="os-app catalyst-app">
      <div className="catalyst-menu">
        <strong>{TEXT.os_apps_Catalyst.Catalyst}</strong>
        <span>{t('文件')}</span>
        <span>{t('编辑')}</span>
        <span>{t('运行')}</span>
        <span className="catalyst-menu-spacer" />
        <button type="button" className="catalyst-run-btn" disabled={running} onClick={() => void run()}>
          {running ? t('运行中…') : formatGameText(TEXT.os_apps_Catalyst.Catalyst_2, [t('运行')])}
        </button>
      </div>
      <div className="catalyst-body">
        <aside className="catalyst-side">
          <div className="catalyst-side-title">{t('资源管理器')}</div>
          <div className="catalyst-tree">
            <div className="catalyst-folder">{TEXT.os_apps_Catalyst.Catalyst_3}</div>
            <div className="catalyst-file active">{TEXT.os_apps_Catalyst.Catalyst_4}</div>
            <div className="catalyst-file">{TEXT.os_apps_Catalyst.Catalyst_5}</div>
          </div>
        </aside>
        <section className="catalyst-main">
          <div className="catalyst-tab">
            <span>{TEXT.os_apps_Catalyst.Catalyst_4}</span>
            <span className="catalyst-tab-close">{TEXT.os_apps_Catalyst.Catalyst_6}</span>
          </div>
          <div className="catalyst-editor">
            <pre ref={gutterRef} className="catalyst-gutter" aria-hidden="true">
              {code.split('\n').map((_, index) => index + 1).join('\n')}
            </pre>
            <textarea
              className="catalyst-code"
              value={code}
              onChange={(e) => setCode(e.target.value)}
              onScroll={(e) => {
                if (gutterRef.current) gutterRef.current.scrollTop = e.currentTarget.scrollTop
              }}
              spellCheck={false}
              aria-label={TEXT.os_apps_Catalyst.Catalyst_aria_label}
            />
          </div>
          <div className="catalyst-terminal">
            <div className="catalyst-terminal-head">
              <span>{t('终端')}</span>
              <span>{TEXT.os_apps_Catalyst.Catalyst_7}</span>
            </div>
            <pre className="catalyst-logs">
              {logs.length ? logs.join('\n') : t('运行脚本查看输出…')}
            </pre>
          </div>
          <div className="catalyst-status">
            <span>{TEXT.os_apps_Catalyst.Catalyst_8}</span>
            <span>{TEXT.os_apps_Catalyst.Catalyst_9}</span>
            <span>{TEXT.os_apps_Catalyst.Catalyst_10}</span>
            <span>{TEXT.os_apps_Catalyst.Catalyst_11}</span>
            <span className="catalyst-status-right">
              {progress.login ? formatGameText(TEXT.os_apps_Catalyst.Catalyst_12, [progress.login.username, progress.login.level]) : TEXT.os_apps_Catalyst.Catalyst_13}
            </span>
          </div>
        </section>
      </div>
    </div>
  )
}
