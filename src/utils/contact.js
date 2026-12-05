import { siteConfig } from '../config/siteConfig'

const { contact, address, location, social, brand } = siteConfig

export const digitsOnly = (value = '') => String(value).replace(/\D/g, '')

/** A number made only of a country code followed by zeros is treated as a placeholder. */
const isPlaceholderNumber = (value) => /^\d{0,3}0{6,}$/.test(digitsOnly(value))

export const hasPhone = Boolean(digitsOnly(contact.phone))
export const hasWhatsApp = Boolean(digitsOnly(contact.whatsapp))
export const hasEmail = Boolean(contact.email)

/** International dialling digits: a leading trunk 0 (e.g. 093320 08620) becomes the India code 91. */
const dialDigits = (value) => {
  const d = digitsOnly(value)
  return d.startsWith('0') ? `91${d.replace(/^0+/, '')}` : d
}

export const telHref = hasPhone ? `tel:+${dialDigits(contact.phone)}` : null

export function whatsappHref(message = '') {
  if (!hasWhatsApp) return null
  const base = `https://wa.me/${digitsOnly(contact.whatsapp)}`
  return message ? `${base}?text=${encodeURIComponent(message)}` : base
}

export function mailtoHref(subject = '', body = '') {
  if (!hasEmail) return null
  const params = []
  if (subject) params.push(`subject=${encodeURIComponent(subject)}`)
  if (body) params.push(`body=${encodeURIComponent(body)}`)
  return `mailto:${contact.email}${params.length ? `?${params.join('&')}` : ''}`
}

export const addressLines = [
  address.line1,
  address.line2,
  [address.city, address.state].filter(Boolean).join(', ') + (address.postalCode ? ` ${address.postalCode}` : ''),
  address.country,
].filter((line) => line && line.trim())

export const fullAddress = addressLines.join(', ')

const coordString = location.coordinates ? `${location.coordinates.lat},${location.coordinates.lng}` : ''
const mapTarget = coordString || location.mapQuery

export const mapEmbedUrl = mapTarget
  ? `https://www.google.com/maps?q=${encodeURIComponent(mapTarget)}&z=14&output=embed`
  : null

export const directionsUrl =
  location.googleMapsUrl ||
  (mapTarget ? `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(mapTarget)}` : null)

export const socialLinks = [
  { name: 'Instagram', url: social.instagram },
  { name: 'Facebook', url: social.facebook },
  { name: 'YouTube', url: social.youtube },
].filter((s) => s.url)

/** Lists placeholder / missing configuration. Shown only in development. */
export function getMissingConfig() {
  const missing = []
  if (!hasPhone || isPlaceholderNumber(contact.phone)) missing.push('Phone number')
  if (!hasWhatsApp || isPlaceholderNumber(contact.whatsapp)) missing.push('WhatsApp number')
  if (!hasEmail || /\.example$/i.test(contact.email)) missing.push('Email address')
  if (/^property address line$/i.test(address.line1) || /^0+$/.test(address.postalCode)) missing.push('Property address')
  if (!mapTarget) missing.push('Map location (coordinates or mapQuery)')
  if (!socialLinks.length) missing.push('Social media links')
  if (!brand.siteUrl) missing.push('Production site URL')
  return missing
}
