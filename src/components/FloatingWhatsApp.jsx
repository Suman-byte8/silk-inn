import { useState } from 'react'
import { AnimatePresence, motion, useMotionValueEvent, useScroll } from 'framer-motion'
import { WhatsAppIcon } from './SocialIcons'
import { siteConfig } from '../config/siteConfig'
import { whatsappHref } from '../utils/contact'
import { EASE } from '../utils/motion'

/** Quiet WhatsApp shortcut that appears once the visitor starts scrolling. */
export default function FloatingWhatsApp() {
  const { scrollY } = useScroll()
  const [visible, setVisible] = useState(false)
  useMotionValueEvent(scrollY, 'change', (y) => setVisible(y > 600))

  const href = whatsappHref(`Hello ${siteConfig.brand.name}, I would like to know more about staying with you.`)
  if (!href) return null

  return (
    <AnimatePresence>
      {visible && (
        <motion.a
          href={href}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Chat with us on WhatsApp"
          className="group fixed bottom-5 right-5 z-30 flex h-14 items-center gap-3 rounded-full bg-accent pl-4 pr-4 text-charcoal shadow-[0_18px_40px_-14px_rgba(43,27,16,0.6)] transition-colors duration-500 hover:bg-accent-deep md:bottom-8 md:right-8"
          initial={{ opacity: 0, y: 20, scale: 0.9 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 20, scale: 0.9 }}
          transition={{ duration: 0.6, ease: EASE }}
        >
          <WhatsAppIcon size={22} />
          <span className="hidden max-w-0 overflow-hidden whitespace-nowrap text-[0.68rem] font-semibold uppercase tracking-[0.2em] transition-[max-width] duration-700 ease-luxe group-hover:max-w-40 md:inline">
            Chat with us
          </span>
        </motion.a>
      )}
    </AnimatePresence>
  )
}
