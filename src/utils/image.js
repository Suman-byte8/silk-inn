/**
 * Image helpers. Entries come from src/data/images.js: local photos carry
 * pre-sized WebP `variants`; an entry may instead give a single `src`.
 */

/** URL of the smallest variant at least `width` wide (or the entry's `src`). */
export function imageUrl(image, width = 1440) {
  if (!image) return ''
  if (image.variants) return pickVariant(image.variants, width).url
  return image.src ?? ''
}

/**
 * Responsive srcset listing the pre-sized WebP files; cropping is left to CSS.
 * `maxWidth` caps the largest candidate for small slots.
 */
export function imageSrcSet(image, { maxWidth = 2400 } = {}) {
  if (!image?.variants) return undefined
  const fits = image.variants.filter((v) => v.w <= maxWidth)
  const list = fits.length ? fits : image.variants.slice(0, 1)
  return list.map((v) => `${v.url} ${v.w}w`).join(', ')
}

/** Smallest variant at least `width` wide, else the largest available. */
function pickVariant(variants, width) {
  return variants.find((v) => v.w >= width) ?? variants[variants.length - 1]
}
