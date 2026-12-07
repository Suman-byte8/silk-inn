import { useState } from 'react'
import { motion } from 'framer-motion'
import { Expand } from 'lucide-react'
import Img from './Img'
import Lightbox from './Lightbox'
import { EASE } from '../utils/motion'

const ratios = { tall: 1.25, wide: 0.667, square: 1 }
const aspect = { tall: 'aspect-[4/5]', wide: 'aspect-[3/2]', square: 'aspect-square' }

/**
 * Masonry gallery with a built-in lightbox.
 * Items may carry `shape` ('tall' | 'wide' | 'square'); otherwise shapes cycle.
 * The hover label shows `caption` when given, else `category`.
 */
export default function GalleryGrid({ items, columns = 'columns-1 xs:columns-2 lg:columns-3', gap = 'gap-4 md:gap-5' }) {
  const [active, setActive] = useState(null)
  const cycle = ['tall', 'wide', 'square', 'wide', 'tall', 'square']

  return (
    <>
      <div className={`${columns} ${gap}`}>
        {items.map((item, i) => {
          const shape = item.shape ?? cycle[i % cycle.length]
          return (
            <motion.button
              key={`${item.id ?? item.src}-${i}`}
              type="button"
              onClick={() => setActive(i)}
              className={`group relative mb-4 block w-full break-inside-avoid overflow-hidden rounded-[3px] bg-sand md:mb-5 ${aspect[shape]}`}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.9, ease: EASE, delay: (i % 3) * 0.08 }}
              aria-label={`View image: ${item.alt}`}
            >
              <Img
                image={item}
                ratio={ratios[shape]}
                sizes="(min-width: 1024px) 31vw, (min-width: 480px) 48vw, 94vw"
                maxWidth={1440}
                className="h-full w-full object-cover transition-transform duration-[1600ms] ease-luxe group-hover:scale-[1.06]"
              />
              <span className="absolute inset-0 flex items-end justify-between bg-gradient-to-t from-black/55 via-transparent to-transparent p-5 text-left text-ivory opacity-0 transition-opacity duration-500 group-hover:opacity-100 group-focus-visible:opacity-100">
                {item.caption ? (
                  <span className="pr-4 text-sm leading-snug">{item.caption}</span>
                ) : (
                  <span className="eyebrow text-[0.6rem]">{item.category ?? 'View'}</span>
                )}
                <Expand size={18} strokeWidth={1.4} aria-hidden="true" />
              </span>
            </motion.button>
          )
        })}
      </div>
      <Lightbox items={items} index={active} onChange={setActive} onClose={() => setActive(null)} />
    </>
  )
}
