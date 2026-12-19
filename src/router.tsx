import { useEffect, useState, type AnchorHTMLAttributes } from 'react'

/**
 * A tiny hash router (#/practice?topic=food). No dependency, works on any
 * static host, and every page is linkable.
 */
export interface Route {
  path: string
  params: URLSearchParams
}

function readRoute(): Route {
  if (typeof window === 'undefined') return { path: '/', params: new URLSearchParams() }
  const raw = window.location.hash.replace(/^#/, '') || '/'
  const [path, query = ''] = raw.split('?')
  return { path: path || '/', params: new URLSearchParams(query) }
}

export function useRoute(): Route {
  const [route, setRoute] = useState<Route>(readRoute)
  useEffect(() => {
    const onChange = () => setRoute(readRoute())
    window.addEventListener('hashchange', onChange)
    return () => window.removeEventListener('hashchange', onChange)
  }, [])
  return route
}

export function navigate(to: string) {
  window.location.hash = to
}

interface LinkProps extends Omit<AnchorHTMLAttributes<HTMLAnchorElement>, 'href'> {
  to: string
}

export function Link({ to, ...rest }: LinkProps) {
  return <a href={`#${to}`} {...rest} />
}
