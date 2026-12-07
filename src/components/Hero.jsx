import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion'
import Img from './Img'
import { RevealLines } from './Motion'
import { EASE } from '../utils/motion'

const heights = {
  full: 'min-h-[100svh]',
  tall: 'h-[82svh] min-h-[560px] md:h-[88svh]',
  medium: 'h-[64svh] min-h-[480px] md:h-[70svh]',
}

/**
 * Cinematic page hero: full-bleed image (or video) with a slow settle-in zoom,
 * scroll parallax, gradient overlay and masked headline reveal.
 */
export default function Hero({
  image,
  imagePosition,
  video,
  eyebrow,
  title,
  subtitle,
  size = 'tall',
  align = 'left',
  scrollIndicator = false,
  children,
}) {
  const reduce = useReducedMotion()
  const { scrollY } = useScroll()
  const y = useTransform(scrollY, [0, 900], ['0%', '18%'])
  const contentY = useTransform(scrollY, [0, 600], [0, -60])
  const contentOpacity = useTransform(scrollY, [0, 500], [1, 0])
  const lines = Array.isArray(title) ? title : [title]
  const centered = align === 'center'

  return (
    <section className={`relative isolate flex flex-col overflow-hidden bg-espresso text-ivory ${heights[size]}`}>
      <motion.div className="absolute inset-0 -z-20" style={reduce ? undefined : { y }}>
        <motion.div
          className="h-full w-full"
          initial={{ scale: 1.14 }}
          animate={{ scale: 1 }}
          transition={{ duration: 2.6, ease: EASE }}
        >
          {video ? (
            <video
              className="h-full w-full object-cover"
              src={video.src}
              poster={video.poster}
              autoPlay
              muted
              loop
              playsInline
              aria-hidden="true"
            />
          ) : (
            <Img image={image} priority sizes="100vw" className="h-full w-full object-cover" style={imagePosition ? { objectPosition: imagePosition } : undefined} />
          )}
        </motion.div>
      </motion.div>

      <div className="absolute inset-0 -z-10 bg-gradient-to-b from-black/55 via-black/20 to-black/75" aria-hidden="true" />
      <div
        className={`absolute inset-0 -z-10 ${centered ? 'bg-black/20' : 'bg-gradient-to-r from-black/60 via-black/25 to-transparent'}`}
        aria-hidden="true"
      />

      <motion.div
        style={reduce ? undefined : { y: contentY, opacity: contentOpacity }}
        className={`container-luxe flex flex-1 flex-col pb-16 pt-32 md:pb-24 md:pt-40 ${centered ? 'items-center justify-center text-center' : 'justify-end'}`}
      >
        {eyebrow && (
          <motion.p
            className={`eyebrow flex items-center gap-4 text-gold-light ${centered ? 'justify-center' : ''}`}
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, ease: EASE, delay: 0.35 }}
          >
            <span className="h-px w-10 bg-current" aria-hidden="true" />
            {eyebrow}
          </motion.p>
        )}

        <RevealLines
          as="h1"
          lines={lines}
          delay={0.45}
          className={`${size === 'full' ? 'display-hero max-w-6xl' : 'display-lg max-w-5xl'} mt-6 ${centered ? 'mx-auto' : ''}`}
        />

        {subtitle && (
          <motion.p
            className={`lead mt-7 max-w-xl text-ivory/85 ${centered ? 'mx-auto' : ''}`}
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1.1, ease: EASE, delay: 0.85 }}
          >
            {subtitle}
          </motion.p>
        )}

        {children && (
          <motion.div
            className={`mt-10 flex flex-wrap gap-4 ${centered ? 'justify-center' : ''}`}
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1.1, ease: EASE, delay: 1.05 }}
          >
            {children}
          </motion.div>
        )}
      </motion.div>

      {scrollIndicator && (
        <motion.div
          className="absolute bottom-8 right-5 hidden flex-col items-center gap-4 text-ivory/80 md:right-10 md:flex xl:right-16"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.6, duration: 1 }}
          aria-hidden="true"
        >
          <span className="eyebrow [writing-mode:vertical-rl]">Scroll</span>
          <span className="relative h-16 w-px overflow-hidden bg-ivory/25">
            <motion.span
              className="absolute inset-x-0 top-0 h-1/2 bg-ivory"
              animate={{ y: ['-100%', '200%'] }}
              transition={{ duration: 2.2, ease: 'easeInOut', repeat: Infinity }}
            />
          </span>
        </motion.div>
      )}
    </section>
  )
}
