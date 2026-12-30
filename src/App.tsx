import { useEffect, useState } from 'react'
import { bySlug } from './content'
import { Home, ProjectPage } from './site/Site'

type Route = { view: 'home' | 'project'; slug?: string; anchor?: string }

function parse(hash: string): Route {
  const raw = hash.replace(/^#\/?/, '')
  const [path, anchor] = raw.split('#')
  const parts = path.split('/').filter(Boolean)
  if (parts[0] === 'a') parts.shift() // legacy #/a links
  if (parts[0] === 'p' && parts[1] && bySlug(parts[1])) return { view: 'project', slug: parts[1], anchor }
  return { view: 'home', anchor }
}

export default function App() {
  const [route, setRoute] = useState<Route>(() => parse(window.location.hash))

  useEffect(() => {
    const onHash = () => setRoute(parse(window.location.hash))
    window.addEventListener('hashchange', onHash)
    return () => window.removeEventListener('hashchange', onHash)
  }, [])

  useEffect(() => {
    const parts = window.location.hash.replace(/^#\/?/, '').split('#')[0].split('/').filter(Boolean)
    if (parts[0] === 'a') parts.shift()
    if (parts[0] === 'p' && parts[1] && !bySlug(parts[1])) {
      window.history.replaceState(null, '', `${window.location.pathname}${window.location.search}#/`)
    }
  }, [route])

  useEffect(() => {
    if (route.anchor) {
      const el = document.getElementById(route.anchor)
      if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' })
    } else {
      window.scrollTo(0, 0)
    }
  }, [route])

  return (
    <div className="min-h-screen">
      {route.view === 'project' && route.slug ? <ProjectPage slug={route.slug} /> : <Home />}
    </div>
  )
}
