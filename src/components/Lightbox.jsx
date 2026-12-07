import { useCallback, useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { ChevronLeft, ChevronRight, X } from 'lucide-react'
import { imageSrcSet, imageUrl } from '../utils/image'
import { useScrollLock } from '../hooks/useScrollLock'
import { EASE } from '../utils/motion'

const slide = {
  enter: (dir) => ({ opacity: 0, x: dir * 70 }),
  center: { opacity: 1, x: 0 },
  exit: (dir) => ({ opacity: 0, x: dir * -70 }),
}

/**
 * Full-screen image viewer.
 * Controlled: `index` is the open image (null = closed); `onChange(i)` navigates.
 * Keyboard: Esc closes, ←/→ navigate. Touch: swipe left/right.
 */
export default function Lightbox({ items, index, onChange, onClose }) {
  const open = index !== null && index !== undefined
  const [dir, setDir] = useState(1)
  const closeRef = useRef(null)
  const returnFocus = useRef(null)

  useScrollLock(open)

  const go = useCallback(
    (step) => {
      if (!open) return
      setDir(step)
      onChange((index + step + items.length) % items.length)
    },
    [open, index, items.length, onChange],
  )

  useEffect(() => {
    if (!open) return
    const onKey = (e) => {
      if (e.key === 'Escape') onClose()
      else if (e.key === 'ArrowRight') go(1)
      else if (e.key === 'ArrowLeft') go(-1)
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open, go, onClose])

  // Move focus into the dialog on open and restore it on close.
  useEffect(() => {
    if (!open) return
    returnFocus.current = document.activeElement
    closeRef.current?.focus()
    return () => returnFocus.current?.focus?.()
  }, [open])

  const item = open ? items[index] : null

  return (
    <AnimatePresence>
      {open && item && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-label="Image viewer"
          className="fixed inset-0 z-[60] flex flex-col bg-espresso/[0.97] text-ivory"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.45, ease: EASE }}
        >
          <div className="flex items-center justify-between gap-4 px-5 py-4 md:px-10 md:py-6">
            <p className="eyebrow text-ivory/70" aria-live="polite">
              {String(index + 1).padStart(2, '0')} <span className="text-ivory/35">/ {String(items.length).padStart(2, '0')}</span>
              {item.category && <span className="ml-4 text-gold-light">{item.category}</span>}
            </p>
            <button
              ref={closeRef}
              type="button"
              onClick={onClose}
              aria-label="Close image viewer"
              className="flex h-12 w-12 items-center justify-center rounded-full border border-ivory/20 transition-colors duration-500 hover:bg-ivory hover:text-accent-ink"
            >
              <X size={20} strokeWidth={1.5} />
            </button>
          </div>

          <div className="relative flex min-h-0 flex-1 items-center justify-center overflow-hidden px-4 md:px-24">
            <AnimatePresence initial={false} custom={dir} mode="popLayout">
              <motion.img
                key={index}
                src={imageUrl(item, 1920)}
                srcSet={imageSrcSet(item)}
                sizes="92vw"
                alt={item.alt}
                custom={dir}
                variants={slide}
                initial="enter"
                animate="center"
                exit="exit"
                transition={{ duration: 0.6, ease: EASE }}
                drag="x"
                dragConstraints={{ left: 0, right: 0 }}
                dragElastic={0.25}
                onDragEnd={(_, { offset, velocity }) => {
                  if (offset.x < -80 || velocity.x < -500) go(1)
                  else if (offset.x > 80 || velocity.x > 500) go(-1)
                }}
                className="max-h-full max-w-full cursor-grab select-none rounded-[2px] object-contain active:cursor-grabbing"
                draggable={false}
              />
            </AnimatePresence>

            <button
              type="button"
              onClick={() => go(-1)}
              aria-label="Previous image"
              className="absolute left-3 top-1/2 hidden h-14 w-14 -translate-y-1/2 items-center justify-center rounded-full border border-ivory/20 bg-espresso/40 backdrop-blur transition-colors duration-500 hover:bg-ivory hover:text-accent-ink sm:flex md:left-8"
            >
              <ChevronLeft size={22} strokeWidth={1.4} />
            </button>
            <button
              type="button"
              onClick={() => go(1)}
              aria-label="Next image"
              className="absolute right-3 top-1/2 hidden h-14 w-14 -translate-y-1/2 items-center justify-center rounded-full border border-ivory/20 bg-espresso/40 backdrop-blur transition-colors duration-500 hover:bg-ivory hover:text-accent-ink sm:flex md:right-8"
            >
              <ChevronRight size={22} strokeWidth={1.4} />
            </button>
          </div>

          <div className="flex items-center justify-between gap-6 px-5 py-5 md:px-10 md:py-7">
            <p className="max-w-2xl font-serif text-lg italic text-ivory/80 md:text-xl">{item.alt}</p>
            <div className="flex gap-2 sm:hidden">
              <button type="button" onClick={() => go(-1)} aria-label="Previous image" className="flex h-12 w-12 items-center justify-center rounded-full border border-ivory/20">
                <ChevronLeft size={20} strokeWidth={1.4} />
              </button>
              <button type="button" onClick={() => go(1)} aria-label="Next image" className="flex h-12 w-12 items-center justify-center rounded-full border border-ivory/20">
                <ChevronRight size={20} strokeWidth={1.4} />
              </button>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
