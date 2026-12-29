// ODW 主站在访客桌面任务栏里的最小化状态（只存在当前标签页会话中）
const KEY = 'odw.window.v1'

interface OdwWindowState {
  minimized: boolean
  returnPath: string
}

function read(): OdwWindowState | null {
  try {
    const raw = sessionStorage.getItem(KEY)
    if (!raw) return null
    const parsed = JSON.parse(raw) as Partial<OdwWindowState>
    if (!parsed.minimized || typeof parsed.returnPath !== 'string') return null
    return { minimized: true, returnPath: parsed.returnPath }
  } catch {
    return null
  }
}

export function isOdwMinimized(): boolean {
  return read() !== null
}

export function getOdwReturnPath(): string {
  return read()?.returnPath || '/'
}

export function minimizeOdwWindow(returnPath: string) {
  try {
    sessionStorage.setItem(KEY, JSON.stringify({ minimized: true, returnPath }))
  } catch {
    // 存储不可用时最小化仍跳转到桌面，只是无法从任务栏还原
  }
}

export function clearOdwWindow() {
  try {
    sessionStorage.removeItem(KEY)
  } catch {
    // 忽略存储不可用
  }
}
