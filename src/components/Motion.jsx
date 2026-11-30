import { useRef } from 'react'
import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion'
import Img from './Img'
import { EASE, fadeUp, viewportOnce } from '../utils/motion'

/** Fade-up reveal when scrolled into view. */
export function Reveal({ children, delay = 0, y = 28, className = '', as = 'div', amount = 0.2 }) {
  const Comp = motion[as] ?? motion.div
  return (
    <Comp
      className={className}
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ ...viewportOnce, amount }}
      transition={{ duration: 1, ease: EASE, delay }}
    >
      {children}
    </Comp>
  )
}

/** Parent that staggers its <StaggerItem> children into view. */
export function Stagger({ children, className = '', stagger = 0.1, delay = 0, as = 'div', amount = 0.15 }) {
  const Comp = motion[as] ?? motion.div
  return (
    <Comp
      className={className}
      initial="hidden"
      whileInView="show"
      viewport={{ ...viewportOnce, amount }}
      variants={{ hidden: {}, show: { transition: { staggerChildren: stagger, delayChildren: delay } } }}
    >
      {children}
    </Comp>
  )
}

export function StaggerItem({ children, className = '', as = 'div', ...rest }) {
  const Comp = motion[as] ?? motion.div
  return (
    <Comp className={className} variants={fadeUp} {...rest}>
      {children}
    </Comp>
  )
}

/** Headline whose lines slide up from behind a mask. */
export function RevealLines({ lines, as = 'h2', className = '', delay = 0, inView = false }) {
  const Tag = motion[as] ?? motion.h2
  const list = Array.isArray(lines) ? lines : [lines]
  // The heading (unclipped) observes the viewport; masked lines follow via variants.
  const trigger = inView ? { whileInView: 'show', viewport: { once: true, amount: 0.5 } } : { animate: 'show' }
  return (
    <Tag className={className} initial="hidden" {...trigger}>
      {list.map((line, i) => (
        <span key={i} className="block overflow-hidden pb-[0.1em] -mb-[0.1em]">
          <motion.span
            className="block"
            variants={{
              hidden: { y: '108%' },
              show: { y: '0%', transition: { duration: 1.2, ease: EASE, delay: delay + i * 0.12 } },
            }}
          >
            {line}
          </motion.span>
        </span>
      ))}
    </Tag>
  )
}

/** Image that unveils with a clip-path wipe while settling from a slight zoom. */
export function ImageReveal({ image, alt, className = '', imgClassName = '', sizes, ratio, priority, from = 'bottom' }) {
  const reduce = useReducedMotion()
  const hidden = {
    bottom: 'inset(100% 0% 0% 0%)',
    left: 'inset(0% 100% 0% 0%)',
    right: 'inset(0% 0% 0% 100%)',
  }[from]

  if (reduce) {
    return (
      <div className={`overflow-hidden ${className}`}>
        <Img image={image} alt={alt} sizes={sizes} ratio={ratio} priority={priority} className={`h-full w-full object-cover ${imgClassName}`} />
      </div>
    )
  }

  // The observer sits on the unclipped outer box: a fully clipped element never
  // reports as intersecting, so the clip animates on an inner layer via variants.
  return (
    <motion.div className={`relative overflow-hidden ${className}`} initial="hidden" whileInView="show" viewport={{ once: true, amount: 0.25 }}>
      <motion.div
        className="absolute inset-0"
        variants={{ hidden: { clipPath: hidden }, show: { clipPath: 'inset(0% 0% 0% 0%)', transition: { duration: 1.4, ease: EASE } } }}
      >
        <motion.div
          className="h-full w-full"
          variants={{ hidden: { scale: 1.16 }, show: { scale: 1, transition: { duration: 2, ease: EASE } } }}
        >
          <Img image={image} alt={alt} sizes={sizes} ratio={ratio} priority={priority} className={`h-full w-full object-cover ${imgClassName}`} />
        </motion.div>
      </motion.div>
    </motion.div>
  )
}

/** Background image that drifts gently against the scroll. `strength` is a % (max ~10). */
export function ParallaxImage({ image, alt, className = '', imgClassName = '', sizes = '100vw', strength = 8, priority }) {
  const ref = useRef(null)
  const reduce = useReducedMotion()
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] })
  const y = useTransform(scrollYProgress, [0, 1], [`-${strength}%`, `${strength}%`])

  return (
    <div ref={ref} className={`relative overflow-hidden ${className}`}>
      <motion.div style={reduce ? undefined : { y }} className="absolute inset-x-0 -top-[13%] -bottom-[13%]">
        <Img image={image} alt={alt} sizes={sizes} priority={priority} className={`h-full w-full object-cover ${imgClassName}`} />
      </motion.div>
    </div>
  )
}
