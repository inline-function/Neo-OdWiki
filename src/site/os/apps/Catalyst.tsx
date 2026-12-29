import { useRef, useState } from 'react'
import { t } from '../../i18n'
import { patchProgress, useProgress } from '../../store'

const DEFAULT_SCRIPT = [
  'import java.net.URI',
  'import java.net.http.HttpClient',
  'import java.net.http.HttpRequest',
  'import java.net.http.HttpResponse',
  'import java.nio.file.Files',
  'import java.nio.file.Path',
  '',
  'val base = "http://intra.odw.local"',
  'val client = HttpClient.newHttpClient()',
  'val sessionRaw = Files.readString(Path.of(".session.json"))',
  'val token = Regex("\\"token\\"\\\\s*:\\\\s*\\"([^\\"]+)\\"").find(sessionRaw)?.groupValues?.get(1)',
  '    ?: error("no session token")',
  '',
  'fun api(',
  '    path: String,',
  '    method: String = "GET",',
  '    body: String? = null,',
  '    headers: Map<String, String> = emptyMap(),',
  '): String {',
  '    val builder = HttpRequest.newBuilder()',
  '        .uri(URI.create("$base$path"))',
  '        .header("Content-Type", "application/json")',
  '        .header("Cookie", "odw_session=$token")',
  '    headers.forEach { (key, value) -> builder.header(key, value) }',
  '    val publisher = if (body == null) HttpRequest.BodyPublishers.noBody()',
  '        else HttpRequest.BodyPublishers.ofString(body)',
  '    builder.method(method, publisher)',
  '    val response = client.send(builder.build(), HttpResponse.BodyHandlers.ofString())',
  '    check(response.statusCode() in 200..299) { "HTTP ${response.statusCode()}" }',
  '    return response.body()',
  '}',
  '',
  'fun field(json: String, name: String): String {',
  '    val pattern = "\\"${Regex.escape(name)}\\"\\\\s*:\\\\s*\\"([^\\"]+)\\""',
  '    return Regex(pattern).find(json)?.groupValues?.get(1) ?: "?"',
  '}',
  '',
  'val me = api("/api/v2/auth/me")',
  'println("logged in as ${field(me, "user")} · ${field(me, "level")}")',
  '',
  '// v1 归档导出仍保留旧的 resident 校验',
  'val legacy = api(',
  '    path = "/api/v1/archive/export?legacy=1",',
  '    method = "POST",',
  '    body = """',
  '        {',
  '          "format": "json",',
  '          "⬛⬛⬛⬛⬛⬛⬛⬛": "⬛⬛⬛⬛",',
  '          "scope": "staff"',
  '        }',
  '    """.trimIndent(),',
  ')',
  'val ticket = field(legacy, "ticket")',
  'println("ticket acquired · role=${field(legacy, "role")}")',
  '',
  '// ⬛⬛⬛⬛⬛⬛⬛⬛⬛⬛⬛⬛⬛⬛',
  'val next = api(',
  '    path = "/api/v2/auth/session",',
  '    method = "PATCH",',
  '    headers = mapOf("X-Archive-Ticket" to ticket),',
  '    body = """{ "level": "Gamma" }""",',
  ')',
  '',
  'val level = field(next, "level")',
  'println("level=$level")',
  'check(level == "Gamma") { "permission upgrade failed" }',
  'println("ACCESS_GRANTED")',
].join('\n')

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

    await push('$ kotlinc -script intrude.kts', 160)
    if (!progress.login) {
      await push('error: .session.json not found', 200)
      await push('resident session required', 200)
      setRunning(false)
      return
    }
    if (progress.login.level === 'Gamma') {
      await push(`logged in as ${progress.login.username} · Gamma`)
      await push('session already elevated', 220)
    } else {
      await push(`logged in as ${progress.login.username} · Beta`, 280)
      await push('ticket acquired · role=staff', 300)
      await push('level=Gamma', 280)
      patchProgress({
        accessLevel: 'Gamma',
        login: { ...progress.login, level: 'Gamma' },
      })
    }
    await push('ACCESS_GRANTED', 280)
    setRunning(false)
  }

  return (
    <div className="os-app catalyst-app">
      <div className="catalyst-menu">
        <strong>Catalyst</strong>
        <span>{t('文件')}</span>
        <span>{t('编辑')}</span>
        <span>{t('运行')}</span>
        <span className="catalyst-menu-spacer" />
        <button type="button" className="catalyst-run-btn" disabled={running} onClick={() => void run()}>
          {running ? t('运行中…') : `▶ ${t('运行')}`}
        </button>
      </div>
      <div className="catalyst-body">
        <aside className="catalyst-side">
          <div className="catalyst-side-title">{t('资源管理器')}</div>
          <div className="catalyst-tree">
            <div className="catalyst-folder">▾ odw-project</div>
            <div className="catalyst-file active">intrude.kts</div>
            <div className="catalyst-file">.session.json</div>
          </div>
        </aside>
        <section className="catalyst-main">
          <div className="catalyst-tab">
            <span>intrude.kts</span>
            <span className="catalyst-tab-close">×</span>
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
              aria-label="intrude.kts"
            />
          </div>
          <div className="catalyst-terminal">
            <div className="catalyst-terminal-head">
              <span>{t('终端')}</span>
              <span>kotlinc -script intrude.kts</span>
            </div>
            <pre className="catalyst-logs">
              {logs.length ? logs.join('\n') : t('运行脚本查看输出…')}
            </pre>
          </div>
          <div className="catalyst-status">
            <span>Kotlin Script</span>
            <span>LF</span>
            <span>UTF-8</span>
            <span>Ln 1, Col 1</span>
            <span className="catalyst-status-right">
              {progress.login ? `${progress.login.username} · ${progress.login.level}` : 'guest'}
            </span>
          </div>
        </section>
      </div>
    </div>
  )
}
