import { useEffect, useSyncExternalStore } from 'react'
import { SITE } from './config.js'

// Conversion events. Google Tag Manager reads window.dataLayer once its snippet is added to index.html.
export function track(event, data = {}) {
  window.dataLayer = window.dataLayer || []
  window.dataLayer.push({ event, ...data })
}

// True on phones, where long sections fold up and comparison tables become tabs.
const phone = window.matchMedia('(max-width: 600px)')
const onPhoneChange = (cb) => { phone.addEventListener('change', cb); return () => phone.removeEventListener('change', cb) }
export const useIsPhone = () => useSyncExternalStore(onPhoneChange, () => phone.matches)

export function useSeo(title, description, { canonical = true } = {}) {
  useEffect(() => {
    document.title = title.includes('Sewa') ? title : `${title} | Sewa Insurance & Financial Solutions`
    document.querySelector('meta[name="description"]')?.setAttribute('content', description)
    let link = document.querySelector('link[rel="canonical"]')
    if (!canonical) { link?.remove(); return }
    if (!link) { link = Object.assign(document.createElement('link'), { rel: 'canonical' }); document.head.append(link) }
    link.href = SITE.url + window.location.pathname.slice(import.meta.env.BASE_URL.length - 1).replace(/\/?$/, '/')
  }, [title, description, canonical])
}

// Returns true when the lead was delivered, false in preview mode. Throws if delivery failed.
export async function submitLead(lead) {
  if (!SITE.formEndpoint) return false
  const res = await fetch(SITE.formEndpoint, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
    body: JSON.stringify(lead),
  })
  if (!res.ok) throw new Error(`Lead delivery failed: ${res.status}`)
  return true
}

export const money = (n) => Math.round(n).toLocaleString('en-US', { style: 'currency', currency: 'USD', maximumFractionDigits: 0 })
