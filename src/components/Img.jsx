import { imageSrcSet, imageUrl } from '../utils/image'

/**
 * Responsive image. `ratio` (height / width) crops consistently; `priority`
 * loads eagerly for above-the-fold heroes, everything else lazy-loads.
 */
export default function Img({ image, alt, sizes = '100vw', ratio, priority = false, maxWidth, className = '', ...rest }) {
  if (!image) return null
  return (
    <img
      src={imageUrl(image, 1440, ratio ? Math.round(1440 * ratio) : undefined)}
      srcSet={imageSrcSet(image, { ratio, maxWidth })}
      sizes={sizes}
      alt={alt ?? image.alt ?? ''}
      loading={priority ? 'eager' : 'lazy'}
      decoding="async"
      fetchPriority={priority ? 'high' : undefined}
      className={className}
      draggable={false}
      {...rest}
    />
  )
}
