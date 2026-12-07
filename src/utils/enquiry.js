import { siteConfig } from '../config/siteConfig'
import { digitsOnly, hasEmail, hasWhatsApp, mailtoHref, whatsappHref } from './contact'

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/
const PHONE_CHARS_RE = /^\+?[\d\s().-]+$/

/** Today's date as YYYY-MM-DD in the visitor's local timezone. */
export function todayISO() {
  const d = new Date()
  d.setMinutes(d.getMinutes() - d.getTimezoneOffset())
  return d.toISOString().slice(0, 10)
}

export function addDaysISO(iso, days) {
  const [y, m, d] = iso.split('-').map(Number)
  const date = new Date(Date.UTC(y, m - 1, d + days))
  return date.toISOString().slice(0, 10)
}

const nightsBetween = (from, to) => Math.round((Date.parse(to) - Date.parse(from)) / 86_400_000)

export function formatDate(iso) {
  if (!iso) return ''
  const [y, m, d] = iso.split('-').map(Number)
  return new Date(y, m - 1, d).toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' })
}

/**
 * Validate enquiry values. `required` lists the field names that must be filled.
 * Returns an object of { fieldName: message }; empty when valid.
 */
export function validateEnquiry(values, required = []) {
  const errors = {}
  const isEmpty = (v) => v === undefined || v === null || String(v).trim() === ''

  required.forEach((field) => {
    if (isEmpty(values[field])) errors[field] = 'This field is required'
  })

  if (!errors.name && values.name && values.name.trim().length < 2) errors.name = 'Please enter your full name'

  if (!errors.phone && !isEmpty(values.phone)) {
    const count = digitsOnly(values.phone).length
    if (!PHONE_CHARS_RE.test(values.phone.trim()) || count < 7 || count > 15) {
      errors.phone = 'Please enter a valid phone number'
    }
  }

  if (!errors.email && !isEmpty(values.email) && !EMAIL_RE.test(values.email.trim())) {
    errors.email = 'Please enter a valid email address'
  }

  const today = todayISO()
  if (!errors.checkIn && values.checkIn && values.checkIn < today) errors.checkIn = 'Arrival cannot be in the past'
  if (!errors.checkOut && values.checkOut) {
    if (values.checkIn && values.checkOut <= values.checkIn) errors.checkOut = 'Departure must be after arrival'
    else if (values.checkOut < today) errors.checkOut = 'Departure cannot be in the past'
  }

  if ('adults' in values && required.includes('adults') && Number(values.adults) < 1) {
    errors.adults = 'At least one adult is required'
  }
  if (!errors.guests && required.includes('guests') && Number(values.guests) < 1) {
    errors.guests = 'Please enter the number of guests'
  }

  return errors
}

/** Human-readable enquiry message for WhatsApp / email. Only filled fields are included. */
export function buildEnquiryMessage(values) {
  const lines = [`Hello ${siteConfig.brand.name}, I would like to make an enquiry.`, '']
  const add = (label, value) => {
    if (value !== undefined && value !== null && String(value).trim() !== '') lines.push(`${label}: ${value}`)
  }

  add('Enquiry', values.category)
  add('Name', values.name)
  add('Phone', values.phone)
  add('Email', values.email)
  add('Check-in', formatDate(values.checkIn))
  if (values.checkIn && values.checkOut) {
    const n = nightsBetween(values.checkIn, values.checkOut)
    add('Check-out', `${formatDate(values.checkOut)} (${n} night${n === 1 ? '' : 's'})`)
  } else {
    add('Check-out', formatDate(values.checkOut))
  }

  if (values.adults !== undefined) {
    const adults = Number(values.adults) || 0
    const children = Number(values.children) || 0
    const parts = [`${adults} adult${adults === 1 ? '' : 's'}`]
    if (children) parts.push(`${children} child${children === 1 ? '' : 'ren'}`)
    add('Guests', parts.join(', '))
  } else {
    add('Guests', values.guests)
  }

  add('Message', values.message)
  return lines.join('\n')
}

/** Which delivery channels are available, in order of preference. */
export function availableChannels() {
  const { method, endpoint, allowEmail } = siteConfig.enquiry
  if (method === 'endpoint' && endpoint) return ['endpoint']
  const emailOk = hasEmail && allowEmail
  const channels = []
  if (method === 'email') {
    if (emailOk) channels.push('email')
    if (hasWhatsApp) channels.push('whatsapp')
  } else {
    if (hasWhatsApp) channels.push('whatsapp')
    if (emailOk) channels.push('email')
  }
  return channels
}

/**
 * Deliver an enquiry through the chosen channel.
 * - endpoint: real network submission; throws on failure
 * - whatsapp / email: opens the guest's app with the message pre-filled and
 *   returns the URL so the UI can offer a manual fallback link
 */
export async function submitEnquiry(values, channel) {
  const message = buildEnquiryMessage(values)
  const subject = `${values.category || 'Enquiry'} — ${values.name || 'Website enquiry'}`

  if (channel === 'endpoint') {
    const res = await fetch(siteConfig.enquiry.endpoint, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
      body: JSON.stringify({ ...values, subject, message, source: window.location.href }),
    })
    if (!res.ok) throw new Error(`Submission failed (${res.status})`)
    return { channel }
  }

  if (channel === 'whatsapp') {
    const url = whatsappHref(message)
    if (!url) throw new Error('WhatsApp is not configured')
    window.open(url, '_blank', 'noopener,noreferrer')
    return { channel, url }
  }

  if (channel === 'email') {
    const url = mailtoHref(subject, message)
    if (!url) throw new Error('Email is not configured')
    window.location.href = url
    return { channel, url }
  }

  throw new Error('No enquiry channel is configured')
}
