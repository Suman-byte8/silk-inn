import { Link } from 'react-router-dom'
import { ArrowUp, Mail, MapPin, Phone } from 'lucide-react'
import Logo from './Logo'
import ButtonLink from './Button'
import { WhatsAppIcon } from './SocialIcons'
import { socialIconMap } from './socialIconMap'
import { footerNav } from '../data/navigation'
import { siteConfig } from '../config/siteConfig'
import { addressLines, directionsUrl, mailtoHref, socialLinks, telHref, whatsappHref } from '../utils/contact'

const YEAR = new Date().getFullYear()

export default function Footer() {
  const { brand, contact } = siteConfig

  return (
    <footer className="relative bg-espresso text-ivory/75">
      <div className="container-luxe">
        <div className="flex flex-col items-start justify-between gap-8 border-b border-ivory/10 py-16 md:flex-row md:items-end md:py-20">
          <h2 className="display-md max-w-xl text-ivory">
            Planning a trip to Malda?
            <span className="block italic text-gold-light">We’ll keep a room ready.</span>
          </h2>
          <ButtonLink to="/enquiry" variant="gold" arrow>
            Book Your Stay
          </ButtonLink>
        </div>

        <div className="grid gap-12 py-16 sm:grid-cols-2 lg:grid-cols-12 lg:gap-8">
          <div className="lg:col-span-4">
            <Logo imgClassName="h-20 md:h-24" />
            <p className="eyebrow mt-6 text-gold-light">Estd. {brand.established}</p>
            <p className="mt-6 max-w-sm text-sm leading-relaxed">{brand.blurb}</p>
            {socialLinks.length > 0 && (
              <ul className="mt-8 flex gap-3">
                {socialLinks.map(({ name, url }) => {
                  const Icon = socialIconMap[name]
                  return (
                    <li key={name}>
                      <a
                        href={url}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={name}
                        className="flex h-11 w-11 items-center justify-center rounded-full border border-ivory/20 transition-colors duration-500 hover:border-gold hover:bg-gold hover:text-espresso"
                      >
                        <Icon size={17} />
                      </a>
                    </li>
                  )
                })}
              </ul>
            )}
          </div>

          {footerNav.map((group) => (
            <nav key={group.title} aria-label={group.title} className="lg:col-span-2">
              <h3 className="eyebrow text-gold-light">{group.title}</h3>
              <ul className="mt-6 space-y-3 text-sm">
                {group.links.map((link) => (
                  <li key={link.to}>
                    <Link to={link.to} className="link-underline hover:text-ivory">
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          ))}

          <div className="sm:col-span-2 lg:col-span-4">
            <h3 className="eyebrow text-gold-light">Contact</h3>
            <ul className="mt-6 space-y-4 text-sm">
              {telHref && (
                <li>
                  <a href={telHref} className="flex items-center gap-3 hover:text-ivory">
                    <Phone size={16} strokeWidth={1.5} className="shrink-0 text-gold" aria-hidden="true" />
                    {contact.phone}
                  </a>
                </li>
              )}
              {whatsappHref() && (
                <li>
                  <a href={whatsappHref()} target="_blank" rel="noopener noreferrer" className="flex items-center gap-3 hover:text-ivory">
                    <WhatsAppIcon size={16} className="shrink-0 text-gold" />
                    WhatsApp us
                  </a>
                </li>
              )}
              {mailtoHref() && (
                <li>
                  <a href={mailtoHref()} className="flex items-center gap-3 break-all hover:text-ivory">
                    <Mail size={16} strokeWidth={1.5} className="shrink-0 text-gold" aria-hidden="true" />
                    {contact.email}
                  </a>
                </li>
              )}
              <li className="flex gap-3">
                <MapPin size={16} strokeWidth={1.5} className="mt-1 shrink-0 text-gold" aria-hidden="true" />
                <address className="not-italic leading-relaxed">
                  {addressLines.map((line) => (
                    <span key={line} className="block">
                      {line}
                    </span>
                  ))}
                  {directionsUrl && (
                    <a href={directionsUrl} target="_blank" rel="noopener noreferrer" className="link-underline mt-2 inline-block text-gold-light">
                      Open in Google Maps
                    </a>
                  )}
                </address>
              </li>
            </ul>
          </div>
        </div>

        <div className="flex flex-col gap-4 border-t border-ivory/10 py-8 text-xs sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {YEAR} {brand.name}. All rights reserved.
          </p>
          <div className="flex items-center gap-6">
            <Link to="/privacy" className="link-underline hover:text-ivory">
              Privacy Policy
            </Link>
            <button
              type="button"
              onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
              className="group flex items-center gap-2 uppercase tracking-[0.2em] hover:text-ivory"
            >
              Back to top
              <ArrowUp size={14} strokeWidth={1.5} className="transition-transform duration-500 group-hover:-translate-y-1" aria-hidden="true" />
            </button>
          </div>
        </div>
      </div>
    </footer>
  )
}
