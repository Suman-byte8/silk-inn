import { useId, useRef, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { CircleAlert, CircleCheck, LoaderCircle, Mail, Minus, Phone, Plus, Send } from 'lucide-react'
import { WhatsAppIcon } from './SocialIcons'
import { siteConfig } from '../config/siteConfig'
import { accommodations } from '../data/accommodations'
import { addDaysISO, availableChannels, submitEnquiry, todayISO, validateEnquiry } from '../utils/enquiry'
import { telHref } from '../utils/contact'
import { EASE } from '../utils/motion'

/**
 * Variants
 *  - full:    dedicated enquiry page (adults/children, accommodation preference)
 *  - contact: contact page (enquiry type, dates, guest count)
 *  - compact: room / event / dining pages (category preset via `defaults`)
 */
const VARIANTS = {
  full: {
    fields: ['name', 'phone', 'email', 'category', 'checkIn', 'checkOut', 'adults', 'children', 'accommodation', 'message'],
    required: ['name', 'phone', 'email', 'category', 'adults'],
    labels: { checkIn: 'Arrival Date', checkOut: 'Departure Date', message: 'Special Requests' },
  },
  contact: {
    fields: ['name', 'phone', 'email', 'category', 'checkIn', 'checkOut', 'guests', 'message'],
    required: ['name', 'phone', 'email', 'category'],
    labels: { checkIn: 'Check-in Date', checkOut: 'Check-out Date', message: 'Message' },
  },
  compact: {
    fields: ['name', 'phone', 'email', 'checkIn', 'checkOut', 'guests', 'message'],
    required: ['name', 'phone', 'email'],
    labels: { checkIn: 'Preferred Date', checkOut: 'Until', message: 'Tell us more' },
  },
}

const BASE_LABELS = {
  name: 'Full Name',
  phone: 'Phone Number',
  email: 'Email Address',
  category: 'Enquiry Type',
  guests: 'Number of Guests',
  adults: 'Adults',
  children: 'Children',
  accommodation: 'Accommodation Preference',
}

// Stay enquiries need dates; other enquiry types may leave them open.
const needsDates = (category) => category === 'Stay Booking'

function Stepper({ id, label, value, min, max, onChange, error }) {
  return (
    <div>
      <span className="field-label" id={`${id}-label`}>
        {label}
      </span>
      <div className="flex min-h-[3rem] items-center justify-between border-b border-charcoal/20" role="group" aria-labelledby={`${id}-label`}>
        <button
          type="button"
          onClick={() => onChange(Math.max(min, value - 1))}
          disabled={value <= min}
          aria-label={`Decrease ${label.toLowerCase()}`}
          className="flex h-10 w-10 items-center justify-center rounded-full text-charcoal transition-colors hover:bg-sand disabled:opacity-30"
        >
          <Minus size={16} strokeWidth={1.5} />
        </button>
        <output id={id} aria-live="polite" className="font-serif text-2xl">
          {value}
        </output>
        <button
          type="button"
          onClick={() => onChange(Math.min(max, value + 1))}
          disabled={value >= max}
          aria-label={`Increase ${label.toLowerCase()}`}
          className="flex h-10 w-10 items-center justify-center rounded-full text-charcoal transition-colors hover:bg-sand disabled:opacity-30"
        >
          <Plus size={16} strokeWidth={1.5} />
        </button>
      </div>
      {error && <p className="field-error">{error}</p>}
    </div>
  )
}

export default function EnquiryForm({ variant = 'contact', defaults = {}, fields, labels, contextLabel, className = '' }) {
  // `fields` replaces the variant field list; `labels` overrides individual field labels.
  const base = VARIANTS[variant]
  const config = { ...base, fields: fields ?? base.fields, labels: { ...base.labels, ...labels } }
  const uid = useId()
  const formRef = useRef(null)
  const has = (f) => config.fields.includes(f)
  const label = (f) => config.labels[f] ?? BASE_LABELS[f]

  const initial = {
    name: '',
    phone: '',
    email: '',
    category: defaults.category ?? (variant === 'compact' ? 'General Enquiry' : ''),
    checkIn: '',
    checkOut: '',
    guests: '',
    adults: 2,
    children: 0,
    accommodation: defaults.accommodation ?? '',
    message: '',
  }

  const [values, setValues] = useState(initial)
  const [attempted, setAttempted] = useState(false)
  const [status, setStatus] = useState({ state: 'idle' })

  const channels = availableChannels()
  const today = todayISO()

  const requiredFields = (category = values.category) => {
    const req = config.required.filter((f) => config.fields.includes(f) || f === 'category')
    if (needsDates(category)) req.push(...['checkIn', 'checkOut'].filter(has))
    return req
  }

  // Values sent with the enquiry: rendered fields plus presets (category, accommodation) that may be hidden.
  const visibleValues = (v) => ({
    ...Object.fromEntries(config.fields.map((f) => [f, v[f]])),
    category: v.category,
    accommodation: v.accommodation,
  })

  // Errors are derived from current values once the guest has tried to submit.
  const errors = attempted ? validateEnquiry(visibleValues(values), requiredFields()) : {}

  const update = (field, value) => {
    // Functional update so rapid consecutive changes (e.g. browser autofill) never overwrite each other.
    setValues((prev) => {
      const next = { ...prev, [field]: value }
      // Keep the departure date after the arrival date.
      if (field === 'checkIn' && next.checkOut && value && next.checkOut <= value) {
        next.checkOut = addDaysISO(value, 1)
      }
      return next
    })
    if (status.state === 'error') setStatus({ state: 'idle' })
  }

  const handleSubmit = async (channel) => {
    setAttempted(true)
    const payload = visibleValues(values)
    const found = validateEnquiry(payload, requiredFields())
    if (Object.keys(found).length) {
      const first = config.fields.find((f) => found[f])
      formRef.current?.querySelector(`[name="${first}"]`)?.focus()
      return
    }

    if (channel === 'endpoint') setStatus({ state: 'loading' })
    try {
      const result = await submitEnquiry(payload, channel)
      setStatus({ state: 'success', ...result })
    } catch (err) {
      setStatus({ state: 'error', message: err.message })
    }
  }

  const reset = () => {
    setValues(initial)
    setAttempted(false)
    setStatus({ state: 'idle' })
  }

  const fieldProps = (f) => ({
    id: `${uid}-${f}`,
    name: f,
    value: values[f],
    onChange: (e) => update(f, e.target.value),
    'aria-invalid': errors[f] ? 'true' : undefined,
    'aria-describedby': errors[f] ? `${uid}-${f}-error` : undefined,
    className: 'field',
  })

  const renderLabel = (f) => (
    <label htmlFor={`${uid}-${f}`} className="field-label">
      {label(f)}
      {requiredFields().includes(f) && <span className="text-gold-deep"> *</span>}
    </label>
  )

  const renderError = (f) =>
    errors[f] ? (
      <p id={`${uid}-${f}-error`} className="field-error">
        {errors[f]}
      </p>
    ) : null

  if (status.state === 'success') {
    const viaApp = status.channel === 'whatsapp' || status.channel === 'email'
    return (
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, ease: EASE }}
        className={`rounded-[3px] border border-forest/15 bg-ivory p-8 md:p-12 ${className}`}
        role="status"
      >
        <CircleCheck size={36} strokeWidth={1.2} className="text-olive" />
        {viaApp ? (
          <>
            <h3 className="mt-6 font-serif text-3xl md:text-4xl">Your enquiry is ready to send</h3>
            <p className="mt-4 max-w-lg text-stone">
              We’ve opened {status.channel === 'whatsapp' ? 'WhatsApp' : 'your email app'} with your enquiry filled in. Press{' '}
              <strong className="font-semibold text-charcoal">Send</strong> there to deliver it to our team. We reply to every message personally.
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-6">
              <a
                href={status.url}
                target={status.channel === 'whatsapp' ? '_blank' : undefined}
                rel="noopener noreferrer"
                className="btn btn-primary"
              >
                {status.channel === 'whatsapp' ? <WhatsAppIcon size={16} /> : <Mail size={16} strokeWidth={1.5} />}
                <span>{status.channel === 'whatsapp' ? 'Open WhatsApp again' : 'Open email again'}</span>
              </a>
              <button type="button" onClick={() => setStatus({ state: 'idle' })} className="link-arrow text-forest">
                Edit enquiry
              </button>
            </div>
          </>
        ) : (
          <>
            <h3 className="mt-6 font-serif text-3xl md:text-4xl">Thank you, {values.name.split(' ')[0]}</h3>
            <p className="mt-4 max-w-lg text-stone">
              Your enquiry has been sent. {siteConfig.contact.responseNote}
            </p>
            <button type="button" onClick={reset} className="link-arrow mt-8 text-forest">
              Send another enquiry
            </button>
          </>
        )}
      </motion.div>
    )
  }

  const loading = status.state === 'loading'

  return (
    <form
      ref={formRef}
      noValidate
      onSubmit={(e) => {
        e.preventDefault()
        handleSubmit(channels[0])
      }}
      className={className}
      aria-busy={loading}
    >
      {contextLabel && (
        <p className="mb-8 inline-flex items-center gap-3 rounded-[2px] bg-sand-light px-4 py-2 text-sm text-charcoal/80">
          <span className="eyebrow text-[0.6rem] text-gold-deep">Enquiring about</span> {contextLabel}
        </p>
      )}

      <div className="grid gap-x-8 gap-y-7 sm:grid-cols-2">
        {has('name') && (
          <div className="sm:col-span-2">
            {renderLabel('name')}
            <input type="text" autoComplete="name" placeholder="Your full name" {...fieldProps('name')} />
            {renderError('name')}
          </div>
        )}
        {has('phone') && (
          <div>
            {renderLabel('phone')}
            <input type="tel" inputMode="tel" autoComplete="tel" placeholder="+91 98765 43210" {...fieldProps('phone')} />
            {renderError('phone')}
          </div>
        )}
        {has('email') && (
          <div>
            {renderLabel('email')}
            <input type="email" inputMode="email" autoComplete="email" placeholder="you@example.com" {...fieldProps('email')} />
            {renderError('email')}
          </div>
        )}
        {has('category') && (
          <div className={has('accommodation') ? '' : 'sm:col-span-2'}>
            {renderLabel('category')}
            <select {...fieldProps('category')}>
              <option value="" disabled>
                Select an enquiry type
              </option>
              {siteConfig.enquiry.categories.map((c) => (
                <option key={c} value={c}>
                  {c}
                </option>
              ))}
            </select>
            {renderError('category')}
          </div>
        )}
        {has('accommodation') && (
          <div>
            {renderLabel('accommodation')}
            <select {...fieldProps('accommodation')}>
              <option value="">No preference</option>
              {accommodations.map((a) => (
                <option key={a.slug} value={a.name}>
                  {a.name}
                </option>
              ))}
            </select>
            {renderError('accommodation')}
          </div>
        )}
        {has('checkIn') && (
          <div>
            {renderLabel('checkIn')}
            <input type="date" min={today} {...fieldProps('checkIn')} />
            {renderError('checkIn')}
          </div>
        )}
        {has('checkOut') && (
          <div>
            {renderLabel('checkOut')}
            <input type="date" min={values.checkIn ? addDaysISO(values.checkIn, 1) : addDaysISO(today, 1)} {...fieldProps('checkOut')} />
            {renderError('checkOut')}
          </div>
        )}
        {has('guests') && (
          <div className="sm:col-span-2">
            {renderLabel('guests')}
            <input type="number" inputMode="numeric" min="1" max="500" placeholder="e.g. 2" {...fieldProps('guests')} />
            {renderError('guests')}
          </div>
        )}
        {has('adults') && (
          <Stepper id={`${uid}-adults`} label="Adults" value={values.adults} min={1} max={30} onChange={(v) => update('adults', v)} error={errors.adults} />
        )}
        {has('children') && (
          <Stepper id={`${uid}-children`} label="Children" value={values.children} min={0} max={20} onChange={(v) => update('children', v)} />
        )}
        {has('message') && (
          <div className="sm:col-span-2">
            {renderLabel('message')}
            <textarea
              rows={4}
              placeholder={variant === 'full' ? 'Celebrations, dietary needs, arrival time…' : 'How can we help?'}
              {...fieldProps('message')}
            />
            {renderError('message')}
          </div>
        )}
      </div>

      <AnimatePresence>
        {status.state === 'error' && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="overflow-hidden"
            role="alert"
          >
            <div className="mt-8 flex gap-3 rounded-[2px] border border-[#a8432f]/30 bg-[#a8432f]/5 p-4 text-sm text-[#7d3123]">
              <CircleAlert size={18} strokeWidth={1.5} className="mt-0.5 shrink-0" />
              <p>
                We couldn’t send your enquiry{status.message ? ` (${status.message})` : ''}. Please try again
                {telHref ? (
                  <>
                    {' '}or call us on{' '}
                    <a href={telHref} className="underline">
                      {siteConfig.contact.phone}
                    </a>
                  </>
                ) : null}
                .
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <div className="mt-10 flex flex-col gap-4 sm:flex-row sm:flex-wrap sm:items-center">
        {channels.length === 0 && (
          <p className="text-sm text-[#7d3123]" role="alert">
            Online enquiries are not configured yet.
            {telHref && (
              <>
                {' '}Please call{' '}
                <a href={telHref} className="underline">
                  {siteConfig.contact.phone}
                </a>
                .
              </>
            )}
          </p>
        )}
        {channels[0] === 'endpoint' && (
          <button type="submit" className="btn btn-primary" disabled={loading}>
            {loading ? <LoaderCircle size={16} className="animate-spin" /> : <Send size={15} strokeWidth={1.6} />}
            <span>{loading ? 'Sending…' : 'Send Enquiry'}</span>
          </button>
        )}
        {channels.includes('whatsapp') && channels[0] !== 'endpoint' && (
          <button
            type={channels[0] === 'whatsapp' ? 'submit' : 'button'}
            onClick={channels[0] === 'whatsapp' ? undefined : () => handleSubmit('whatsapp')}
            className={`btn ${channels[0] === 'whatsapp' ? 'btn-primary' : 'btn-outline'}`}
          >
            <WhatsAppIcon size={17} />
            <span>Send via WhatsApp</span>
          </button>
        )}
        {channels.includes('email') && channels[0] !== 'endpoint' && (
          <button
            type={channels[0] === 'email' ? 'submit' : 'button'}
            onClick={channels[0] === 'email' ? undefined : () => handleSubmit('email')}
            className={`btn ${channels[0] === 'email' ? 'btn-primary' : 'btn-outline'}`}
          >
            <Mail size={16} strokeWidth={1.5} />
            <span>Send via Email</span>
          </button>
        )}
        {telHref && (
          <a href={telHref} className="flex items-center gap-2 text-sm text-stone transition-colors hover:text-forest sm:ml-2">
            <Phone size={15} strokeWidth={1.5} aria-hidden="true" /> or call {siteConfig.contact.phone}
          </a>
        )}
      </div>
      <p className="mt-6 text-xs leading-relaxed text-stone/80">
        Fields marked * are required. Your details are used only to respond to this enquiry.
      </p>
    </form>
  )
}
