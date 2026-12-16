import { useEffect } from 'react'
import { SITE } from './config.js'

// Conversion events. Google Tag Manager reads window.dataLayer once its snippet is added to index.html.
export function track(event, data = {}) {
  window.dataLayer = window.dataLayer || []
  window.dataLayer.push({ event, ...data })
}

export function useSeo(title, description) {
  useEffect(() => {
    document.title = title.includes('Sewa') ? title : `${title} | Sewa Insurance & Financial Solutions`
    document.querySelector('meta[name="description"]')?.setAttribute('content', description)
    const path = window.location.pathname.slice(import.meta.env.BASE_URL.length - 1)
    document.querySelector('link[rel="canonical"]')?.setAttribute('href', SITE.url + path)
  }, [title, description])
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
