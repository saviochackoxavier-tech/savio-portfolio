import { useEffect } from 'react'
import { useLocation } from 'react-router'

import { seoFor, seoMeta } from '../../data/seo'

// The worker already renders the right tags for the URL someone landed on. This
// keeps them honest once the router moves without a reload.
function setMeta(attr: 'name' | 'property', key: string, value: string) {
  let tag = document.head.querySelector<HTMLMetaElement>(`meta[${attr}="${key}"]`)
  if (!tag) {
    tag = document.createElement('meta')
    tag.setAttribute(attr, key)
    document.head.appendChild(tag)
  }
  tag.setAttribute('content', value)
}

export function Seo() {
  const { pathname } = useLocation()

  useEffect(() => {
    const seo = seoFor(pathname)

    document.title = seo.title

    let canonical = document.head.querySelector<HTMLLinkElement>('link[rel="canonical"]')
    if (!canonical) {
      canonical = document.createElement('link')
      canonical.rel = 'canonical'
      document.head.appendChild(canonical)
    }
    canonical.href = seo.canonical

    for (const { attr, key, value } of seoMeta(seo)) setMeta(attr, key, value)

    let script = document.head.querySelector<HTMLScriptElement>('script[data-route-jsonld]')
    if (!script) {
      script = document.createElement('script')
      script.type = 'application/ld+json'
      script.dataset.routeJsonld = ''
      document.head.appendChild(script)
    }
    script.textContent = JSON.stringify(seo.jsonLd)
  }, [pathname])

  return null
}
