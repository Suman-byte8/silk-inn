import { useEffect } from 'react'
import { siteConfig } from '../config/siteConfig'
import { imageUrl } from '../utils/image'

function setMeta(attr, key, content) {
  if (!content) return
  let el = document.head.querySelector(`meta[${attr}="${key}"]`)
  if (!el) {
    el = document.createElement('meta')
    el.setAttribute(attr, key)
    document.head.appendChild(el)
  }
  el.setAttribute('content', content)
}

/** Per-page title, description and Open Graph tags. Pages pass their full title; the home page uses brand.seoTitle. */
export function useDocumentMeta({ title, description, image } = {}) {
  useEffect(() => {
    const { name, seoTitle, description: fallback, siteUrl } = siteConfig.brand
    const fullTitle = title || seoTitle
    const desc = description || fallback
    const url = siteUrl ? `${siteUrl.replace(/\/$/, '')}${window.location.pathname}` : window.location.href

    document.title = fullTitle
    setMeta('name', 'description', desc)
    setMeta('property', 'og:title', fullTitle)
    setMeta('property', 'og:description', desc)
    setMeta('property', 'og:url', url)
    setMeta('property', 'og:site_name', name)
    if (image) setMeta('property', 'og:image', new URL(imageUrl(image, 1200), window.location.origin).href)
    setMeta('name', 'twitter:card', 'summary_large_image')
  }, [title, description, image])
}
