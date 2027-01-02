import { TEXT } from '../texts/text'
import { useEffect, useRef, useState, type FormEvent } from 'react'
import { AccessBadge } from './accessUi'
import { t } from './i18n'
import { patchProgress, useProgress } from './store'
import { showToast } from './toast'

export const DEMO_LOGIN = { username: 'resident_0417', code: '0417' }

export interface LoginPrefill {
  username?: string
  code?: string
}

export function LoginDialog({
  onClose,
  prefill = {},
}: {
  onClose: () => void
  prefill?: LoginPrefill
}) {
  const progress = useProgress()
  const [username, setUsername] = useState(prefill.username ?? '')
  const [code, setCode] = useState(prefill.code ?? '')
  const [error, setError] = useState('')
  const [submitting, setSubmitting] = useState(false)
  const inputRef = useRef<HTMLInputElement>(null)

  useEffect(() => {
    if (!progress.login) inputRef.current?.focus()
  }, [progress.login])

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault()
        onClose()
      }
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [onClose])

  const submit = (e: FormEvent) => {
    e.preventDefault()
    if (submitting) return
    setError('')
    setSubmitting(true)
    window.setTimeout(() => {
      if (username.trim() === DEMO_LOGIN.username && code === DEMO_LOGIN.code) {
        patchProgress({
          accessLevel: 'Beta',
          login: { username: DEMO_LOGIN.username, level: 'Beta' },
          mailStatus: 'dismissed',
        })
        showToast(t('登录成功'))
      } else {
        setError(t('账号或通行码不正确。'))
      }
      setSubmitting(false)
    }, 450)
  }

  const logout = () => {
    patchProgress({ login: null, accessLevel: 'Alpha' })
    showToast(t('已退出登录'))
  }

  return (
    <div
      className="overlay overlay-login"
      role="dialog"
      aria-modal="true"
      aria-labelledby="login-title"
      onMouseDown={onClose}
    >
      <div className="win login-win" onMouseDown={(e) => e.stopPropagation()}>
        <div className="win-bar">
          <span className="win-title">{t('odw.local // 站点登录')}</span>
          <button type="button" className="win-close" onClick={onClose} aria-label={t('关闭登录')}>
            {TEXT.LoginDialog.LoginDialog}
          </button>
        </div>
        <div className="win-body login-panel">
          <span className="paper-stamp">{progress.login ? t('已登录') : t('居民入口')}</span>
          {progress.login ? (
            <>
              <span className="login-kicker">{t('当前身份')}</span>
              <h2 id="login-title" className="login-title">
                {t('居民模式')}
              </h2>
              <p className="login-lead">{t('已登录居民账户，可阅读居民可见档案。')}</p>
              <div className="login-session">
                <div className="login-session-row">
                  <span>{t('账号')}</span>
                  <code>{progress.login.username}</code>
                </div>
                <div className="login-session-row">
                  <span>{t('访问等级')}</span>
                  <AccessBadge level={progress.login.level} />
                </div>
              </div>
              <div className="login-actions">
                <button type="button" className="btn btn-ghost" onClick={onClose}>
                  {t('取消')}
                </button>
                <button type="button" className="btn btn-danger" onClick={logout}>
                  {t('退出登录')}
                </button>
              </div>
            </>
          ) : (
            <>
              <span className="login-kicker">{t('居民入口')}</span>
              <h2 id="login-title" className="login-title">
                {t('登录高原内网')}
              </h2>
              <p className="login-lead">{t('居民账户可进入居民可见档案。访客只能查看公开页面。')}</p>
              <form className="login-form" onSubmit={submit}>
                <label className="login-field">
                  {t('账号')}
                  <input
                    ref={inputRef}
                    value={username}
                    onChange={(e) => setUsername(e.target.value)}
                    placeholder={TEXT.LoginDialog.LoginDialog_placeholder}
                    autoComplete="off"
                    spellCheck={false}
                  />
                </label>
                <label className="login-field">
                  {t('通行码')}
                  <input
                    type="password"
                    value={code}
                    onChange={(e) => setCode(e.target.value)}
                    placeholder={TEXT.LoginDialog.LoginDialog_placeholder_2}
                    autoComplete="off"
                  />
                </label>
                {error && (
                  <p className="login-error" role="alert">
                    {error}
                  </p>
                )}
                <div className="login-actions">
                  <button type="button" className="btn btn-ghost" onClick={onClose}>
                    {t('取消')}
                  </button>
                  <button type="submit" className="btn btn-ink" disabled={submitting}>
                    {submitting ? t('登录中…') : t('登录')}
                  </button>
                </div>
              </form>
            </>
          )}
        </div>
      </div>
    </div>
  )
}
