import { useEffect, useState } from 'react'
import './styles.css'
import './site/scp.css'
import { DebugToast, Footer, Sidebar, SiteHeader, TopStrip } from './site/chrome'
import { GATE_TOAST, isDebugMode, showToast } from './site/debug'
import { getEntry, getFragment, getPerson, setContentLocale } from './site/content'
import { setLocale, t, type Locale } from './site/i18n'
import { ConsentModal, SearchOverlay } from './site/overlays'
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
import { useRoute, type Route } from './site/router'
import { DepartmentsPage } from './site/DepartmentsPage'
import { DepartmentPage } from './site/DepartmentPage'
import { IntroPage } from './site/IntroPage'
import { NoticePage, noticeTitle } from './site/NoticePage'
import { NewsPage, newsTitle } from './site/NewsPage'
import { getDepartment } from './site/departments'
import { localizeDepartment } from './site/departments.en'
import { SceneRoute } from './site/SceneRoute'
import { PlayRoute } from './site/story/PlayRoute'
import { useBgm } from './site/audio/useBgm'
import { WIKI_TRACK } from './site/audio/tracks'
import { useProgress } from './site/store'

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
    default:
      return t('404 · OverdoseWiki')
  }
}

export default function App() {
  const route = useRoute()
  const progress = useProgress()
  const [searchOpen, setSearchOpen] = useState(false)
  const siteRoute = route.name !== 'play' && route.name !== 'scene'
  useBgm(siteRoute ? WIKI_TRACK : null, progress.storyMusic)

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
        if (!isDebugMode()) {
          showToast(GATE_TOAST)
          return
        }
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
    document.title = titleFor(route, progress.locale)
  }, [route, progress.locale])

  useEffect(() => {
    window.scrollTo(0, 0)
  }, [route.path])

  // 半成品区块：未开启调试模式时拦截点击并提示
  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      if (isDebugMode()) return
      const target = e.target as Element | null
      const clickable = target?.closest('a, button')
      if (!clickable || !clickable.closest('[data-gated]')) return
      e.preventDefault()
      e.stopPropagation()
      showToast(GATE_TOAST)
    }
    document.addEventListener('click', onClick, true)
    return () => document.removeEventListener('click', onClick, true)
  }, [])

  if (route.name === 'play') {
    return <PlayRoute key={route.path} chapterId={route.id ?? 'prologue'} />
  }

  if (route.name === 'scene') return <SceneRoute />

  const mq = route.query.medium
  const initialMedium = mq === 'web' || mq === '2d' || mq === '3d' ? mq : undefined

  return (
    <div className="site">
      <div className="scanlines" aria-hidden="true" />
      <TopStrip />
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
      {!progress.consent && <ConsentModal />}
      {searchOpen && <SearchOverlay onClose={() => setSearchOpen(false)} />}
      <DebugToast />
    </div>
  )
}
