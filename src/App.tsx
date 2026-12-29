import { useEffect, useState } from 'react'
import './styles.css'
import './site/scp.css'
import { Footer, Sidebar, SiteHeader, Toast, TopStrip } from './site/chrome'
import { showToast } from './site/toast'
import { getEntry, getFragment, getPerson, setContentLocale } from './site/content'
import { setLocale, t, type Locale } from './site/i18n'
import { ConsentModal, SearchOverlay } from './site/overlays'
import { LoginDialog, type LoginPrefill } from './site/LoginDialog'
import { FriendMail } from './site/FriendMail'
import { DeepMail } from './site/DeepMail'
import {
  EntriesPage,
  EntryReader,
  FragmentReader,
  FragmentsPage,
  HomePage,
  NotFound,
  PeoplePage,
  PersonReader,
  SettingsPage,
} from './site/pages'
import { navigate, useRoute, type Route } from './site/router'
import { DepartmentsPage } from './site/DepartmentsPage'
import { DepartmentPage } from './site/DepartmentPage'
import { IntroPage } from './site/IntroPage'
import { NoticePage, noticeTitle } from './site/NoticePage'
import { NewsPage, newsTitle } from './site/NewsPage'
import { getDepartment } from './site/departments'
import { localizeDepartment } from './site/departments.en'
import { SceneRoute } from './site/SceneRoute'
import { PlayRoute } from './site/story/PlayRoute'
import { OsRoute } from './site/os/OsRoute'
import { clearOdwWindow, minimizeOdwWindow } from './site/os/odwWindow'
import { useBgm } from './site/audio/useBgm'
import { OS_TRACK, WIKI_TRACK } from './site/audio/tracks'
import { useProgress } from './site/store'
import { useOsState } from './site/os/osStore'

function titleFor(route: Route, locale: Locale): string {
  switch (route.name) {
    case 'home':
      return t('OverdoseWiki · 档案站')
    case 'fragments':
      return t('碎片 · OverdoseWiki')
    case 'fragment': {
      const f = getFragment(route.id)
      return `${f ? f.title : t('碎片')} · OverdoseWiki`
    }
    case 'entries':
      return t('词条 · OverdoseWiki')
    case 'entry': {
      const e = getEntry(route.id)
      return `${e ? e.title : t('词条')} · OverdoseWiki`
    }
    case 'people':
      return t('人物 · OverdoseWiki')
    case 'person': {
      const p = getPerson(route.id)
      return `${p ? p.name : t('人物')} · OverdoseWiki`
    }
    case 'departments':
      return t('部门 · OverdoseWiki')
    case 'department': {
      const d = getDepartment(route.id)
      return `${d ? localizeDepartment(d, locale).name : t('部门')} · OverdoseWiki`
    }
    case 'intro':
      return t('简介 · OverdoseWiki')
    case 'notice':
      return `${noticeTitle(route.id, locale)} · OverdoseWiki`
    case 'news':
      return `${newsTitle(route.id, locale)} · OverdoseWiki`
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
  const osRoute = route.name === 'os'
  const siteRoute = route.name !== 'play' && route.name !== 'scene' && !osRoute
  const bgmTrack = siteRoute ? WIKI_TRACK : osRoute && osState.music ? OS_TRACK : null
  const bgmEnabled = siteRoute ? progress.storyMusic : osRoute ? osState.music : false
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
    if (route.name === 'play') {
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
    document.title = titleFor(route, progress.locale)
  }, [route, progress.locale])

  useEffect(() => {
    window.scrollTo(0, 0)
  }, [route.path])

  if (route.name === 'play') {
    return <PlayRoute key={route.path} chapterId={route.id ?? 'prologue'} />
  }

  if (route.name === 'scene') return <SceneRoute />

  if (route.name === 'os') return <OsRoute />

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

  const mq = route.query.medium
  const initialMedium = mq === 'web' || mq === '2d' || mq === '3d' ? mq : undefined

  return (
    <div className="site">
      <div className="scanlines" aria-hidden="true" />
      <TopStrip
        fullscreen={siteFullscreen}
        onMinimize={minimizeSite}
        onToggleMaximize={toggleSiteMaximize}
        onClose={closeSiteToDesktop}
        onLogin={() => setLoginRequest({})}
      />
      <SiteHeader onSearch={() => setSearchOpen(true)} />
      <div className="wiki-body">
        <Sidebar route={route} />
        <main className="wiki-main" key={route.path}>
          {route.name === 'home' && <HomePage />}
          {route.name === 'fragments' && <FragmentsPage initialMedium={initialMedium} />}
          {route.name === 'fragment' && <FragmentReader id={route.id} />}
          {route.name === 'entries' && <EntriesPage initialCat={route.query.cat} />}
          {route.name === 'entry' && <EntryReader id={route.id} />}
          {route.name === 'people' && <PeoplePage />}
          {route.name === 'departments' && <DepartmentsPage />}
          {route.name === 'department' && <DepartmentPage id={route.id} />}
          {route.name === 'person' && <PersonReader id={route.id} />}
          {route.name === 'intro' && <IntroPage />}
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
      <Toast />
    </div>
  )
}
