/** @format */

import { useEffect, useState } from 'react'

function parsePath() {
  const path = typeof window !== 'undefined' ? window.location.pathname : '/'
  if (!path || path === '/') return { name: 'home' }
  const parts = path.split('/').filter(Boolean)
  if (parts[0] === 'case' && parts[1]) return { name: 'case', slug: parts[1] }
  if (parts[0] === 'service-case' && parts[1])
    return { name: 'service-case', slug: parts[1] }
  if (parts[0] === 'resume') return { name: 'resume' }
  return { name: 'home' }
}

export function useHashRoute() {
  const [route, setRoute] = useState(parsePath())

  useEffect(() => {
    const onPopState = () => setRoute(parsePath())
    window.addEventListener('popstate', onPopState)
    return () => window.removeEventListener('popstate', onPopState)
  }, [])

  useEffect(() => {
    if (typeof window !== 'undefined')
      window.scrollTo({ top: 0, behavior: 'smooth' })
  }, [route.name])

  return route
}
