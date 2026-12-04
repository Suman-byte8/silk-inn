import { useEffect, useState } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import { AnimatePresence, motion, useMotionValueEvent, useScroll } from 'framer-motion'
import { ArrowUpRight, Mail, Phone } from 'lucide-react'
import Logo from './Logo'
import Img from './Img'
import { WhatsAppIcon } from './SocialIcons'
import { mainNav } from '../data/navigation'
import { accommodations } from '../data/accommodations'
import { siteConfig } from '../config/siteConfig'
import { mailtoHref, telHref, whatsappHref } from '../utils/contact'
import { useScrollLock } from '../hooks/useScrollLock'
import { EASE } from '../utils/motion'

function AccommodationDropdown() {
  return (
    <div className="pointer-events-none invisible absolute left-1/2 top-full z-10 -translate-x-1/2 pt-5 opacity-0 transition-all duration-500 ease-luxe group-hover/dd:pointer-events-auto group-hover/dd:visible group-hover/dd:opacity-100 group-focus-within/dd:pointer-events-auto group-focus-within/dd:visible group-focus-within/dd:opacity-100">
      <div className="grid w-[34rem] grid-cols-[1fr_11rem] overflow-hidden rounded-[3px] bg-ivory text-charcoal shadow-[0_30px_80px_-30px_rgba(15,41,33,0.45)]">
        <ul className="p-3">
          {accommodations.map((a) => (
            <li key={a.slug}>
              <Link
                to={`/accommodation/${a.slug}`}
                className="group/item flex items-center justify-between rounded-[2px] px-4 py-3 transition-colors duration-300 hover:bg-sand-light"
              >
                <span>
                  <span className="block font-serif text-xl leading-tight">{a.name}</span>
                  <span className="text-xs text-stone">
                    {a.category} · {a.capacity.label}
                  </span>
                </span>
                <ArrowUpRight size={16} strokeWidth={1.5} className="text-gold-deep opacity-0 transition-opacity group-hover/item:opacity-100" />
              </Link>
            </li>
          ))}
          <li className="mt-1 border-t border-charcoal/10 px-4 pt-3 pb-1">
            <Link to="/accommodation" className="link-arrow text-forest">
              View all stays
            </Link>
          </li>
        </ul>
        <div className="relative">
          <Img image={accommodations[0].hero} alt="" sizes="176px" maxWidth={480} className="absolute inset-0 h-full w-full object-cover" />
        </div>
      </div>
    </div>
  )
}

function MobileMenu({ onClose }) {
  const { contact } = siteConfig
  return (
    <motion.div
      id="mobile-menu"
      role="dialog"
      aria-modal="true"
      aria-label="Site menu"
      className="fixed inset-0 z-40 bg-forest-deep text-ivory xl:hidden"
      initial={{ clipPath: 'inset(0% 0% 100% 0%)' }}
      animate={{ clipPath: 'inset(0% 0% 0% 0%)' }}
      exit={{ clipPath: 'inset(0% 0% 100% 0%)', transition: { duration: 0.6, ease: EASE, delay: 0.1 } }}
      transition={{ duration: 0.8, ease: EASE }}
    >
      <div className="container-luxe flex h-full flex-col overflow-y-auto pt-28 pb-8">
        <nav aria-label="Mobile">
          <ul className="space-y-1">
            {mainNav.map((item, i) => (
              <motion.li
                key={item.to}
                initial={{ opacity: 0, y: 28 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 12, transition: { duration: 0.25 } }}
                transition={{ duration: 0.8, ease: EASE, delay: 0.2 + i * 0.05 }}
              >
                <NavLink
                  to={item.to}
                  end={item.to === '/'}
                  onClick={onClose}
                  className={({ isActive }) =>
                    `group flex items-baseline gap-4 py-1.5 font-serif text-[2.35rem] leading-tight transition-colors sm:text-5xl ${isActive ? 'text-gold-light' : 'hover:text-gold-light'}`
                  }
                >
                  <span className="w-7 font-sans text-[0.65rem] tracking-[0.2em] text-ivory/45">{String(i + 1).padStart(2, '0')}</span>
                  {item.label}
                </NavLink>
              </motion.li>
            ))}
          </ul>
        </nav>

        <motion.div
          className="mt-auto pt-10"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0, transition: { duration: 0.2 } }}
          transition={{ duration: 0.8, delay: 0.55 }}
        >
          <Link to="/enquiry" onClick={onClose} className="btn btn-gold w-full sm:w-auto">
            Enquire Now
          </Link>
          <div className="mt-8 grid gap-4 border-t border-ivory/10 pt-6 text-sm text-ivory/75 sm:grid-cols-3">
            {telHref && (
              <a href={telHref} className="flex items-center gap-3 hover:text-ivory">
                <Phone size={16} strokeWidth={1.5} aria-hidden="true" /> {contact.phone}
              </a>
            )}
            {whatsappHref() && (
              <a href={whatsappHref()} target="_blank" rel="noopener noreferrer" className="flex items-center gap-3 hover:text-ivory">
                <WhatsAppIcon size={16} /> WhatsApp us
              </a>
            )}
            {mailtoHref() && (
              <a href={mailtoHref()} className="flex items-center gap-3 break-all hover:text-ivory">
                <Mail size={16} strokeWidth={1.5} aria-hidden="true" /> {contact.email}
              </a>
            )}
          </div>
        </motion.div>
      </div>
    </motion.div>
  )
}

export default function Navbar() {
  const { pathname } = useLocation()
  const { scrollY } = useScroll()
  const [scrolled, setScrolled] = useState(false)
  const [hidden, setHidden] = useState(false)
  const [open, setOpen] = useState(false)
  const [lastPath, setLastPath] = useState(pathname)

  // Close the drawer whenever the route changes.
  if (pathname !== lastPath) {
    setLastPath(pathname)
    setOpen(false)
    setHidden(false)
  }

  useMotionValueEvent(scrollY, 'change', (y) => {
    const prev = scrollY.getPrevious() ?? 0
    setScrolled(y > 40)
    setHidden(y > prev && y > 480)
  })

  useScrollLock(open)

  useEffect(() => {
    if (!open) return
    const onKey = (e) => e.key === 'Escape' && setOpen(false)
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open])

  const solid = scrolled && !open

  return (
    <>
      <motion.header
        className={`fixed inset-x-0 top-0 z-50 transition-[background-color,color,box-shadow] duration-500 ${
          solid ? 'bg-ivory/90 text-charcoal shadow-[0_1px_0_rgba(34,35,31,0.08)] backdrop-blur-md' : 'text-ivory'
        }`}
        animate={{ y: hidden && !open ? '-100%' : '0%' }}
        transition={{ duration: 0.55, ease: EASE }}
      >
        {!solid && !open && (
          <div className="pointer-events-none absolute inset-0 -z-10 h-36 bg-gradient-to-b from-black/35 to-transparent" aria-hidden="true" />
        )}
        <div className={`container-luxe flex items-center justify-between gap-6 transition-[height] duration-500 ${solid ? 'h-[4.5rem]' : 'h-[5.5rem] md:h-24'}`}>
          <Logo tone={solid ? 'dark' : 'light'} onClick={() => setOpen(false)} />

          <nav aria-label="Main" className="hidden xl:block">
            <ul className="flex items-center gap-7 2xl:gap-9">
              {mainNav.map((item) => (
                <li key={item.to} className={item.dropdown ? 'group/dd relative' : undefined}>
                  <NavLink
                    to={item.to}
                    end={item.to === '/'}
                    className={({ isActive }) =>
                      `link-underline py-2 text-[0.7rem] font-semibold uppercase tracking-[0.2em] ${isActive ? 'is-active' : ''}`
                    }
                  >
                    {item.label}
                  </NavLink>
                  {item.dropdown === 'accommodation' && <AccommodationDropdown />}
                </li>
              ))}
            </ul>
          </nav>

          <div className="flex items-center gap-3">
            <Link
              to="/enquiry"
              className={`btn hidden min-h-[2.85rem] px-5 sm:inline-flex ${solid ? 'btn-primary' : 'btn-glass'}`}
            >
              Enquire Now
            </Link>
            <button
              type="button"
              onClick={() => setOpen((v) => !v)}
              aria-expanded={open}
              aria-controls="mobile-menu"
              aria-label={open ? 'Close menu' : 'Open menu'}
              className="relative -mr-2 flex h-12 w-12 items-center justify-center xl:hidden"
            >
              <span className="relative block h-3 w-7">
                <span
                  className={`absolute left-0 h-px w-full bg-current transition-all duration-500 ease-luxe ${open ? 'top-1/2 rotate-45' : 'top-0'}`}
                />
                <span
                  className={`absolute left-0 h-px bg-current transition-all duration-500 ease-luxe ${open ? 'top-1/2 w-full -rotate-45' : 'top-full w-4/6'}`}
                />
              </span>
            </button>
          </div>
        </div>
      </motion.header>

      <AnimatePresence>{open && <MobileMenu onClose={() => setOpen(false)} />}</AnimatePresence>
    </>
  )
}
