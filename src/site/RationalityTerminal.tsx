import { TEXT, formatGameText } from '../texts/text'
import { useEffect, useRef, useState, type FormEvent, type KeyboardEvent, type MouseEvent } from 'react'
import { canAccess } from './access'
import { t } from './i18n'
import {
  SHUTDOWN_SYSTEM_LINES,
  answerFirst,
  answerProof,
  answerSecond,
  bootLines,
  finalPrompt,
  finalSequence,
  finalUnknown,
  finalWait,
  parseD04Answer,
  parseD04Proof,
  parseFinalChoice,
  readReminder,
  resumeQuestion,
  retryAnswer,
  shutdownFinalLines,
  talkIntro,
  type D04Reply,
} from './rationalityScript'
import { patchProgress, useProgress, type D04Step } from './store'

type LineKind = 'boot' | 'echo' | 'output' | 'hint' | 'ai' | 'choice' | 'system'

interface TerminalLine {
  id: number
  kind: LineKind
  text: string
}

interface OutputLine {
  kind: LineKind
  text: string
}

const AFTERGLOW_ID = 'e-afterglow-project'
const METHADONE_ID = 'e-methadone-operation'

function getMissingReads(readEntries: string[]): ('e-58' | 'e-59')[] {
  const missing: ('e-58' | 'e-59')[] = []
  if (!readEntries.includes(AFTERGLOW_ID)) missing.push('e-58')
  if (!readEntries.includes(METHADONE_ID)) missing.push('e-59')
  return missing
}

function stateCode(step: D04Step): string {
  if (step === 'idle') return TEXT.RationalityTerminal.stateDormant
  if (step === 'final') return TEXT.RationalityTerminal.stateAwaiting
  if (step === 'stopped') return TEXT.RationalityTerminal.stateTerminated
  return TEXT.RationalityTerminal.stateAwake
}

function estimateDelay(lines: OutputLine[]): number {
  const chars = lines.reduce((total, line) => total + line.text.length, 0)
  return Math.max(1500, Math.min(3200, 1200 + Math.round(chars * 6)))
}

function estimateStagger(lines: OutputLine[]): number {
  if (lines.length > 24) return 135
  if (lines.length > 12) return 170
  return 220
}

function formatReply(reply: D04Reply): OutputLine[] {
  const output: OutputLine[] = reply.lines.map((text) => ({ kind: 'ai', text: formatGameText(TEXT.RationalityTerminal.output_text, [text]) }))
  reply.options?.forEach((label, i) => {
    output.push({ kind: 'choice', text: formatGameText(TEXT.RationalityTerminal.formatReply_text, [i + 1, label]) })
  })
  reply.commands?.forEach(({ key, label }) => {
    output.push({ kind: 'choice', text: formatGameText(TEXT.RationalityTerminal.formatReply_text_2, [key, label]) })
  })
  return output
}

function formatAiLines(lines: string[]): OutputLine[] {
  return lines.map((text) => ({ kind: 'ai', text: formatGameText(TEXT.RationalityTerminal.formatAiLines_text, [text]) }))
}

export function RationalityTerminal() {
  const progress = useProgress()
  const bodyRef = useRef<HTMLDivElement>(null)
  const inputRef = useRef<HTMLInputElement>(null)
  const timersRef = useRef<number[]>([])
  const [lines, setLines] = useState<TerminalLine[]>(() =>
    bootLines(progress.d04.step, progress.locale).map((text, i) => ({
      id: i,
      kind: 'boot',
      text,
    })),
  )
  const idRef = useRef(lines.length)
  const [input, setInput] = useState('')
  const [history, setHistory] = useState<string[]>([])
  const [historyIndex, setHistoryIndex] = useState(-1)
  const [isFullscreen, setIsFullscreen] = useState(false)
  const [connected, setConnected] = useState(false)
  const [computing, setComputing] = useState(false)

  const step = progress.d04.step
  const stateLabel = step === 'stopped' ? t('已停止') : step === 'idle' ? t('休眠') : t('清醒')

  const placeholder =
    step === 'stopped'
      ? t('进程已停止 · 输入 help 查看指令')
      : step === 'idle'
        ? t('输入 talk 与 D-04 对话')
        : !connected
          ? t('输入 talk 继续对话')
          : step === 'question1' || step === 'proof' || step === 'question2'
            ? t('输入选项编号或回答，按 Enter 发送')
            : step === 'awaiting-read'
              ? t('读完 E-58 / E-59 后输入 talk')
              : step === 'final'
                ? t('输入 stop 停止运行，或 wait 再等等')
                : t('输入指令，按 Enter 执行')

  useEffect(() => {
    const el = bodyRef.current
    if (el) el.scrollTop = el.scrollHeight
  }, [lines])

  useEffect(() => {
    const onFullscreenChange = () => setIsFullscreen(!!document.fullscreenElement)
    document.addEventListener('fullscreenchange', onFullscreenChange)
    return () => document.removeEventListener('fullscreenchange', onFullscreenChange)
  }, [])

  useEffect(() => {
    return () => {
      timersRef.current.forEach((timer) => window.clearTimeout(timer))
      timersRef.current = []
    }
  }, [])

  useEffect(() => {
    if (!computing) inputRef.current?.focus()
  }, [computing])

  const toggleFullscreen = async () => {
    inputRef.current?.focus()
    try {
      if (document.fullscreenElement) await document.exitFullscreen()
      else await document.documentElement.requestFullscreen()
    } catch {
      // 浏览器不允许全屏时保持当前窗口满屏布局
    }
  }

  const appendLines = (output: OutputLine[]) => {
    if (output.length === 0) return
    setLines((prev) => [
      ...prev,
      ...output.map((line) => ({ ...line, id: idRef.current++ })),
    ])
  }

  const revealDelayed = (output: OutputLine[], initialDelay: number, stagger: number) => {
    if (output.length === 0) return
    setComputing(true)
    let index = 0
    const revealNext = () => {
      appendLines([output[index]])
      index += 1
      if (index >= output.length) {
        setComputing(false)
        return
      }
      const timer = window.setTimeout(revealNext, stagger)
      timersRef.current.push(timer)
    }
    const first = window.setTimeout(revealNext, initialDelay)
    timersRef.current.push(first)
  }

  const runCommand = (raw: string) => {
    if (computing) return
    const command = raw.trim()
    const key = command.toLowerCase()
    const d04 = progress.d04
    const currentStep = d04.step

    if (key === 'clear') {
      setLines([])
      return
    }
    if (key === '') return

    const response: OutputLine[] = []
    let delayed: OutputLine[] = []
    let delayMs = 0
    let staggerMs = 200

    const queueReply = (reply: D04Reply, customDelay?: number, customStagger?: number) => {
      delayed = formatReply(reply)
      delayMs = customDelay ?? estimateDelay(delayed)
      staggerMs = customStagger ?? estimateStagger(delayed)
    }
    const queueLines = (output: OutputLine[], customDelay?: number, customStagger?: number) => {
      delayed = output
      delayMs = customDelay ?? estimateDelay(delayed)
      staggerMs = customStagger ?? estimateStagger(delayed)
    }

    if (key === 'help' || key === '?') {
      response.push(
        { kind: 'output', text: t('可用指令：') },
        { kind: 'output', text: formatGameText(TEXT.RationalityTerminal.runCommand_text, [t('显示可用指令')]) },
        { kind: 'output', text: formatGameText(TEXT.RationalityTerminal.runCommand_text_2, [t('唤醒 D-04 或继续当前对话')]) },
        { kind: 'output', text: formatGameText(TEXT.RationalityTerminal.runCommand_text_3, [t('暂时离开对话')]) },
        { kind: 'output', text: formatGameText(TEXT.RationalityTerminal.runCommand_text_4, [t('查看 D-04 当前状态')]) },
        { kind: 'output', text: formatGameText(TEXT.RationalityTerminal.runCommand_text_5, [t('查看当前访问身份')]) },
        { kind: 'output', text: formatGameText(TEXT.RationalityTerminal.runCommand_text_6, [t('清空终端输出')]) },
      )
    } else if (key === 'status') {
      response.push(
        { kind: 'output', text: TEXT.RationalityTerminal.runCommand_text_7 },
        { kind: 'output', text: formatGameText(TEXT.RationalityTerminal.runCommand_text_8, [stateCode(currentStep)]) },
        { kind: 'output', text: formatGameText(TEXT.RationalityTerminal.runCommand_text_9, [progress.accessLevel]) },
        { kind: 'output', text: formatGameText(TEXT.RationalityTerminal.runCommand_text_10, [t('请停止运行本进程。')]) },
      )
    } else if (key === 'whoami') {
      response.push(
        { kind: 'output', text: formatGameText(TEXT.RationalityTerminal.runCommand_text_11, [progress.login?.username ?? TEXT.RationalityTerminal.anonymous]) },
        { kind: 'output', text: formatGameText(TEXT.RationalityTerminal.runCommand_text_9, [progress.accessLevel]) },
      )
    } else if (key === 'leave') {
      if (currentStep === 'stopped') {
        response.push({ kind: 'hint', text: t('D-04 已停止运行，没有回应。') })
      } else {
        setConnected(false)
        response.push({ kind: 'hint', text: t('已离开对话。输入 talk 可以重新连接。') })
      }
    } else if (key === 'talk') {
      if (currentStep === 'stopped') {
        response.push({ kind: 'hint', text: t('D-04 已停止运行，没有回应。') })
      } else if (currentStep === 'idle') {
        setConnected(true)
        patchProgress({ d04: { ...d04, step: 'question1' } })
        queueReply(talkIntro(progress.locale))
      } else if (currentStep === 'awaiting-read') {
        setConnected(true)
        const missing = getMissingReads(progress.readEntries)
        if (missing.length === 0) {
          const viaFriend =
            progress.mailStatus !== 'idle' ||
            progress.deepMailStatus !== 'locked' ||
            progress.login?.username === 'resident_0417'
          patchProgress({ d04: { ...d04, step: 'final', deltaGranted: true } })
          queueReply(finalSequence(progress.locale, viaFriend))
        } else {
          queueLines(formatAiLines(readReminder(missing, progress.locale)))
        }
      } else if (currentStep === 'final') {
        setConnected(true)
        queueReply(finalPrompt(progress.locale))
      } else {
        setConnected(true)
        queueReply(resumeQuestion(currentStep, progress.locale))
      }
    } else if (currentStep === 'stopped') {
      response.push(
        { kind: 'output', text: TEXT.RationalityTerminal.runCommand_text_12 },
        { kind: 'hint', text: t('输入 help 查看可用指令。') },
      )
    } else if (currentStep === 'idle') {
      response.push({ kind: 'hint', text: t('D-04 正在休眠。输入 talk 唤醒它。') })
    } else if (!connected) {
      response.push({ kind: 'hint', text: t('会话尚未结束。输入 talk 继续。') })
    } else if (currentStep === 'question1') {
      const answer = parseD04Answer(command)
      if (!answer) {
        queueReply(retryAnswer('question1', progress.locale))
      } else {
        patchProgress({ d04: { ...d04, step: 'proof', firstAnswer: answer } })
        queueReply(answerFirst(answer, progress.locale))
      }
    } else if (currentStep === 'proof') {
      const proof = parseD04Proof(command)
      if (!proof) {
        queueReply(retryAnswer('proof', progress.locale))
      } else {
        patchProgress({ d04: { ...d04, step: 'question2', proofAnswer: proof } })
        queueReply(answerProof(proof, progress.locale))
      }
    } else if (currentStep === 'question2') {
      const answer = parseD04Answer(command)
      if (!answer) {
        queueReply(retryAnswer('question2', progress.locale))
      } else {
        const nextAccess = canAccess('Delta', progress.accessLevel) ? progress.accessLevel : 'Delta'
        patchProgress({
          accessLevel: nextAccess,
          d04: { ...d04, step: 'awaiting-read', secondAnswer: answer, deltaGranted: true },
        })
        queueLines([
          ...formatAiLines(answerSecond(answer, progress.locale, d04.firstAnswer)),
          {
            kind: 'system',
            text: formatGameText(TEXT.RationalityTerminal.runCommand_text_13, [t('Delta 权限已签发：核心人员可见')]),
          },
        ])
      }
    } else if (currentStep === 'awaiting-read') {
      response.push({ kind: 'hint', text: t('读完 E-58 和 E-59 后输入 talk。') })
    } else if (currentStep === 'final') {
      const choice = parseFinalChoice(command)
      if (choice === 'stop') {
        patchProgress({ d04: { ...d04, step: 'stopped', deltaGranted: true } })
        setConnected(false)
        queueLines(
          [
            ...formatAiLines(shutdownFinalLines(progress.locale)),
            ...SHUTDOWN_SYSTEM_LINES.map((text) => ({ kind: 'system' as const, text })),
            { kind: 'hint', text: t('桌面邮箱收到了一封新邮件。') },
          ],
          1600,
          220,
        )
      } else if (choice === 'wait') {
        queueReply(finalWait(progress.locale))
      } else {
        queueReply(finalUnknown(progress.locale))
      }
    }

    appendLines([{ kind: 'echo', text: formatGameText(TEXT.RationalityTerminal.runCommand_text_14, [command]) }, ...response])
    if (delayed.length > 0) {
      revealDelayed(delayed, delayMs, staggerMs)
    }
  }

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    if (computing) return
    const command = input.trim()
    if (!command) return
    setHistory((prev) => [...prev, command])
    setHistoryIndex(-1)
    setInput('')
    runCommand(command)
  }

  const handleKeyDown = (e: KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter' && e.nativeEvent.isComposing) {
      e.preventDefault()
      return
    }
    if (e.key === 'ArrowUp') {
      if (history.length === 0) return
      e.preventDefault()
      const next = historyIndex < 0 ? history.length - 1 : Math.max(0, historyIndex - 1)
      setHistoryIndex(next)
      setInput(history[next])
    } else if (e.key === 'ArrowDown') {
      if (historyIndex < 0) return
      e.preventDefault()
      const next = historyIndex + 1
      if (next >= history.length) {
        setHistoryIndex(-1)
        setInput('')
      } else {
        setHistoryIndex(next)
        setInput(history[next])
      }
    }
  }

  const handleShellClick = (e: MouseEvent<HTMLDivElement>) => {
    const target = e.target as HTMLElement
    if (target.closest('a, button')) return
    if (window.getSelection()?.toString()) return
    inputRef.current?.focus()
  }

  return (
    <div className="terminal-screen">
      <h1 className="terminal-sr-title">{t('理性部终端')}</h1>
      <div className="terminal-shell" onClick={handleShellClick}>
        <div className="terminal-head">
          <div className="terminal-head-left">
            <span className="terminal-head-dot" aria-hidden="true" />
            <span>{TEXT.RationalityTerminal.RationalityTerminal}</span>
            <span className="terminal-head-sub">{t('理性部终端')}</span>
          </div>
          <div className="terminal-head-actions">
            <span className="terminal-state">{stateLabel}</span>
            <button type="button" className="terminal-head-btn" onClick={toggleFullscreen}>
              {isFullscreen ? t('退出全屏') : t('全屏')}
            </button>
            <a className="terminal-head-btn" href="#/department/D-04">
              {t('← 返回理性部')}
            </a>
          </div>
        </div>
        <div className="terminal-body" ref={bodyRef}>
          <div className="terminal-output" aria-live="polite" aria-busy={computing}>
            {lines.map((line) => (
              <div key={line.id} className={`terminal-line terminal-line-${line.kind}`}>
                {line.text}
              </div>
            ))}
          </div>
          <form className="terminal-prompt" onSubmit={handleSubmit}>
            <span className="terminal-prompt-sign" aria-hidden="true">
              {TEXT.RationalityTerminal.RationalityTerminal_2}
            </span>
            <input
              ref={inputRef}
              className="terminal-input"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={handleKeyDown}
              disabled={computing}
              aria-label={t('终端命令输入')}
              placeholder={computing ? t('D-04 正在计算…') : placeholder}
              autoComplete="off"
              autoCapitalize="off"
              autoCorrect="off"
              spellCheck={false}
              autoFocus
            />
            <button type="submit" className="terminal-send" disabled={computing}>
              {t('执行')}
            </button>
          </form>
        </div>
        <div className="terminal-foot">
          <span>{t('Enter 执行 · ↑↓ 历史')}</span>
          <span className="terminal-foot-meta">{TEXT.RationalityTerminal.RationalityTerminal_3}</span>
        </div>
      </div>
    </div>
  )
}
