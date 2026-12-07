import { imageSrcSet, imageUrl } from '../utils/image'

/**
 * Responsive image. Cropping is done with CSS (object-cover); `ratio` is accepted
 * for call-site documentation only and is not passed to the DOM. `priority`
 * loads eagerly for above-the-fold heroes, everything else lazy-loads.
 */
export default function Img({ image, alt, sizes = '100vw', ratio: _ratio, priority = false, maxWidth, className = '', ...rest }) {
  if (!image) return null
  return (
    <img
      src={imageUrl(image, 1440)}
      srcSet={imageSrcSet(image, { maxWidth })}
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
