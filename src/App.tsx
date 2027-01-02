import { TEXT, formatGameText } from './texts/text'
import { useEffect, useState } from 'react'
import './styles.css'
import './site/scp.css'
import './site/newyear.css'
import { Footer, Sidebar, SiteHeader, Toast, TopStrip } from './site/chrome'
import { NewYearBar, NewYearSnow } from './site/NewYearTheme'
import { useNewYearTheme } from './site/newYear'
import { showToast } from './site/toast'
import { setLocale, t, type Locale } from './site/i18n'
import { ConsentModal, SearchOverlay } from './site/overlays'
import { LoginDialog, type LoginPrefill } from './site/LoginDialog'
import { FriendMail } from './site/FriendMail'
import { DeepMail } from './site/DeepMail'
import { EntriesPage, EntryReader, HomePage, NotFound, SettingsPage } from './site/pages'
import { getEntry, setContentLocale } from './site/content'
import { navigate, useRoute, type Route } from './site/router'
import { DepartmentsPage } from './site/DepartmentsPage'
import { DepartmentPage } from './site/DepartmentPage'
import { IntroPage } from './site/IntroPage'
import { RationalityTerminal } from './site/RationalityTerminal'
import { NoticePage, noticeTitle } from './site/NoticePage'
import { NewsPage, newsTitle } from './site/NewsPage'
import { canAccess, departmentAccessLevel, type AccessLevel } from './site/access'
import { getDepartment } from './site/departments'
import { localizeDepartment } from './site/departments.en'
import { SceneRoute } from './site/SceneRoute'
import { PlayRoute } from './site/story/PlayRoute'
import { OsRoute } from './site/os/OsRoute'
import { clearOdwWindow, minimizeOdwWindow } from './site/os/odwWindow'
import { useSpringWindWon } from './site/springWind'
import { STORY_CHAPTERS } from './site/story/engine'
import { useBgm } from './site/audio/useBgm'
import { OS_TRACK, WIKI_TRACK } from './site/audio/tracks'
import { useProgress } from './site/store'
import { useOsState } from './site/os/osStore'

function titleFor(route: Route, locale: Locale, accessLevel: AccessLevel): string {
  switch (route.name) {
    case 'home':
      return t('OverdoseWiki · 档案站')
    case 'entries':
      return t('词条 · OverdoseWiki')
    case 'entry': {
      const e = getEntry(route.id)
      return formatGameText(TEXT.app.titleFor, [e ? e.title : t('词条')])
    }
    case 'departments':
      return t('部门 · OverdoseWiki')
    case 'department': {
      const d = getDepartment(route.id)
      if (!d || (d.hidden && !canAccess(departmentAccessLevel(d.id), accessLevel))) {
        return t('404 · OverdoseWiki')
      }
      return formatGameText(TEXT.app.titleFor, [localizeDepartment(d, locale).name])
    }
    case 'intro':
      return t('简介 · OverdoseWiki')
    case 'terminal':
      return canAccess('Gamma', accessLevel) ? t('理性部终端 · OverdoseWiki') : t('404 · OverdoseWiki')
    case 'notice':
      return formatGameText(TEXT.app.titleFor, [noticeTitle(route.id, locale)])
    case 'news':
      return formatGameText(TEXT.app.titleFor, [newsTitle(route.id, locale)])
    case 'settings':
      return t('设置 · OverdoseWiki')
    case 'scene':
      return t('柳岸 · 3D 场景 · OverdoseWiki')
    case 'play':
      return t('剧情 · OverdoseWiki')
    case 'os':
      return t('桌面')
    default:
      return t('404 · OverdoseWiki')
  }
}

export default function App() {
  const route = useRoute()
  const progress = useProgress()
  const [searchOpen, setSearchOpen] = useState(false)
  const [loginRequest, setLoginRequest] = useState<LoginPrefill | null>(null)
  const [siteFullscreen, setSiteFullscreen] = useState(false)
  const osState = useOsState()
  const springWindWon = useSpringWindWon()
  const osRoute = route.name === 'os'
  const siteRoute = route.name !== 'play' && route.name !== 'scene' && !osRoute
  const newYearTheme = useNewYearTheme()
  const mainStoryDone = STORY_CHAPTERS.every((chapter) => !!progress.story.chapters[chapter.id]?.done)
  const showEndingNote = progress.accessLevel === 'Delta' && mainStoryDone && springWindWon
  const bgmTrack = siteRoute ? WIKI_TRACK : osRoute && osState.music ? OS_TRACK : null
  const bgmEnabled = osRoute ? osState.music : progress.storyMusic
  useBgm(bgmTrack, bgmEnabled)

  // 同步模块级语言状态，保证子组件渲染时 t() 与内容集合已是当前语言
  setLocale(progress.locale)
  setContentLocale(progress.locale)

  useEffect(() => {
    const root = document.documentElement
    root.dataset.font = progress.fontSize
    if (progress.reduceMotion) root.dataset.reduceMotion = 'true'
    else delete root.dataset.reduceMotion
  }, [progress.fontSize, progress.reduceMotion])

  useEffect(() => {
    if (route.name === 'play' || route.name === 'terminal') {
      setSearchOpen(false)
      return
    }
    const onKey = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement | null
      const typing =
        !!target && (target.tagName === 'INPUT' || target.tagName === 'TEXTAREA' || target.isContentEditable)
      const openSearch = () => {
        setSearchOpen(true)
      }
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault()
        openSearch()
      } else if (e.key === '/' && !typing && !searchOpen) {
        e.preventDefault()
        openSearch()
      }
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [searchOpen, route.name])

  useEffect(() => {
    const onFullscreenChange = () => setSiteFullscreen(!!document.fullscreenElement)
    document.addEventListener('fullscreenchange', onFullscreenChange)
    return () => document.removeEventListener('fullscreenchange', onFullscreenChange)
  }, [])

  useEffect(() => {
    // 主站重新显示时，任务栏上的最小化项自然消失
    if (siteRoute) clearOdwWindow()
  }, [siteRoute])

  useEffect(() => {
    const hash = window.location.hash
    if (!hash || hash === '#' || hash === '#/') {
      window.history.replaceState(null, '', '#/os')
    }
  }, [])

  useEffect(() => {
    document.title = titleFor(route, progress.locale, progress.accessLevel)
  }, [route, progress.locale, progress.accessLevel])

  useEffect(() => {
    window.scrollTo(0, 0)
  }, [route.path])

  if (route.name === 'play') {
    return <PlayRoute key={route.path} chapterId={route.id ?? 'prologue'} />
  }

  if (route.name === 'scene') return <SceneRoute />

  if (route.name === 'os') return <OsRoute />

  if (route.name === 'terminal' && canAccess('Gamma', progress.accessLevel)) {
    return <RationalityTerminal />
  }

  const minimizeSite = () => {
    minimizeOdwWindow(window.location.hash.slice(1) || '/')
    navigate('/os')
  }

  const toggleSiteMaximize = async () => {
    try {
      if (document.fullscreenElement) await document.exitFullscreen()
      else await document.documentElement.requestFullscreen()
    } catch {
      showToast(t('当前环境无法进入全屏'))
    }
  }

  const closeSiteToDesktop = () => {
    clearOdwWindow()
    navigate('/os')
  }

  return (
    <div className="site" data-newyear={newYearTheme ? 'true' : undefined}>
      <div className="scanlines" aria-hidden="true" />
      {newYearTheme && <NewYearSnow />}
      <TopStrip
        fullscreen={siteFullscreen}
        onMinimize={minimizeSite}
        onToggleMaximize={toggleSiteMaximize}
        onClose={closeSiteToDesktop}
        onLogin={() => setLoginRequest({})}
      />
      {newYearTheme && <NewYearBar />}
      <SiteHeader onSearch={() => setSearchOpen(true)} />
      <div className="wiki-body">
        <Sidebar route={route} />
        <main className="wiki-main" key={route.path}>
          {route.name === 'home' && <HomePage />}
          {route.name === 'entries' && <EntriesPage initialCat={route.query.cat} />}
          {route.name === 'entry' && <EntryReader id={route.id} />}
          {route.name === 'departments' && <DepartmentsPage />}
          {route.name === 'department' && <DepartmentPage id={route.id} />}
          {route.name === 'intro' && <IntroPage />}
          {route.name === 'terminal' && <NotFound title={t('没有这个部门')} />}
          {route.name === 'notice' && <NoticePage id={route.id} />}
          {route.name === 'news' && <NewsPage id={route.id} />}
          {route.name === 'settings' && <SettingsPage />}
          {route.name === 'notfound' && <NotFound />}
        </main>
      </div>
      <Footer />
      <FriendMail onCloseSite={closeSiteToDesktop} />
      <DeepMail onCloseSite={closeSiteToDesktop} />
      {!progress.consent && <ConsentModal />}
      {searchOpen && (
        <SearchOverlay onClose={() => setSearchOpen(false)} accessLevel={progress.accessLevel} />
      )}
      {loginRequest && (
        <LoginDialog prefill={loginRequest} onClose={() => setLoginRequest(null)} />
      )}
      {showEndingNote && (
        <div className="site-ending-note" role="status">
          {t('药圈的故事已结束，感谢您游玩demo')}
        </div>
      )}
      <Toast />
    </div>
  )
}
