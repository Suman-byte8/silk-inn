const UNSPLASH = 'https://images.unsplash.com/photo-'
const WIDTHS = [480, 768, 1080, 1440, 1920, 2400]

/** Build a single URL for an image entry at the requested width (and optional height). */
export function imageUrl(image, width = 1440, height) {
  if (!image) return ''
  if (image.src) return image.src
  const params = new URLSearchParams({ auto: 'format', fit: 'crop', w: String(width), q: '75' })
  if (height) params.set('h', String(height))
  return `${UNSPLASH}${image.id}?${params.toString()}`
}

/**
 * Responsive srcset. `ratio` (height / width) crops consistently across sizes.
 * `maxWidth` caps the largest candidate for small slots.
 */
export function imageSrcSet(image, { ratio, maxWidth = 2400 } = {}) {
  if (!image || image.src) return undefined
  return WIDTHS.filter((w) => w <= maxWidth)
    .map((w) => `${imageUrl(image, w, ratio ? Math.round(w * ratio) : undefined)} ${w}w`)
    .join(', ')
}
