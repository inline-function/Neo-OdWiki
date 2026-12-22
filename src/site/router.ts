import { useMemo, useSyncExternalStore } from 'react'

export type RouteName =
  | 'home'
  | 'fragments'
  | 'fragment'
  | 'entries'
  | 'entry'
  | 'people'
  | 'person'
  | 'departments'
  | 'department'
  | 'settings'
  | 'intro'
  | 'scene'
  | 'play'
  | 'notfound'

export interface Route {
  name: RouteName
  id?: string
  path: string
  query: Record<string, string>
}

export function parseRoute(hash: string): Route {
  const rawFull = hash.replace(/^#/, '') || '/'
  const qIndex = rawFull.indexOf('?')
  const raw = qIndex >= 0 ? rawFull.slice(0, qIndex) : rawFull
  const query: Record<string, string> = {}
  if (qIndex >= 0) {
    new URLSearchParams(rawFull.slice(qIndex + 1)).forEach((v, k) => {
      query[k] = v
    })
  }
  const suffix = qIndex >= 0 ? rawFull.slice(qIndex) : ''
  const withQ = (base: string) => base + suffix
  const parts = raw
    .split('/')
    .filter(Boolean)
    .map((p) => {
      try {
        return decodeURIComponent(p)
      } catch {
        return p
      }
    })
  if (parts.length === 0) return { name: 'home', path: withQ('/'), query }
  const [a, b] = parts
  switch (a) {
    case 'fragments':
      return { name: 'fragments', path: withQ('/fragments'), query }
    case 'fragment':
      return b
        ? { name: 'fragment', id: b, path: withQ(`/fragment/${b}`), query }
        : { name: 'fragments', path: withQ('/fragments'), query }
    case 'entries':
      return { name: 'entries', path: withQ('/entries'), query }
    case 'entry':
      return b
        ? { name: 'entry', id: b, path: withQ(`/entry/${b}`), query }
        : { name: 'entries', path: withQ('/entries'), query }
    case 'people':
      return { name: 'people', path: withQ('/people'), query }
    case 'person':
      return b
        ? { name: 'person', id: b, path: withQ(`/person/${b}`), query }
        : { name: 'people', path: withQ('/people'), query }
    case 'departments':
      return b
        ? { name: 'department', id: b, path: withQ(`/departments/${b}`), query }
        : { name: 'departments', path: withQ('/departments'), query }
    case 'department':
      return b
        ? { name: 'department', id: b, path: withQ(`/department/${b}`), query }
        : { name: 'departments', path: withQ('/departments'), query }
    case 'intro':
      return { name: 'intro', path: withQ('/intro'), query }
    case 'settings':
      return { name: 'settings', path: withQ('/settings'), query }
    case 'scene':
      return { name: 'scene', id: b ?? 'willow', path: withQ(`/scene/${b ?? 'willow'}`), query }
    case 'play':
      return b
        ? { name: 'play', id: b, path: withQ(`/play/${b}`), query }
        : { name: 'play', id: 'gate', path: withQ('/play'), query }
    default:
      return { name: 'notfound', path: withQ('/' + raw), query }
  }
}

function subscribe(cb: () => void) {
  window.addEventListener('hashchange', cb)
  return () => window.removeEventListener('hashchange', cb)
}

export function useRoute(): Route {
  const hash = useSyncExternalStore(
    subscribe,
    () => window.location.hash,
    () => '#/',
  )
  return useMemo(() => parseRoute(hash), [hash])
}

export function navigate(path: string) {
  if (window.location.hash === '#' + path) return
  window.location.hash = path
}
