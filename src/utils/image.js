const UNSPLASH = 'https://images.unsplash.com/photo-'
const WIDTHS = [480, 768, 1080, 1440, 1920, 2400]

/** Build a single URL for an image entry at the requested width (and optional height). */
export function imageUrl(image, width = 1440, height) {
  if (!image) return ''
  if (image.variants) return pickVariant(image.variants, width).url
  if (image.src) return image.src
  const params = new URLSearchParams({ auto: 'format', fit: 'crop', w: String(width), q: '75' })
  if (height) params.set('h', String(height))
  return `${UNSPLASH}${image.id}?${params.toString()}`
}

/**
 * Responsive srcset. `ratio` (height / width) crops consistently across sizes.
 * `maxWidth` caps the largest candidate for small slots.
 * Local photos (with `variants`) list their pre-sized WebP files; cropping is left to CSS.
 */
export function imageSrcSet(image, { ratio, maxWidth = 2400 } = {}) {
  if (!image) return undefined
  if (image.variants) {
    const fits = image.variants.filter((v) => v.w <= maxWidth)
    const list = fits.length ? fits : image.variants.slice(0, 1)
    return list.map((v) => `${v.url} ${v.w}w`).join(', ')
  }
  if (image.src) return undefined
  return WIDTHS.filter((w) => w <= maxWidth)
    .map((w) => `${imageUrl(image, w, ratio ? Math.round(w * ratio) : undefined)} ${w}w`)
    .join(', ')
}

/** Smallest variant at least `width` wide, else the largest available. */
function pickVariant(variants, width) {
  return variants.find((v) => v.w >= width) ?? variants[variants.length - 1]
}
