import { images } from './images'

/**
 * Dining content. TODO(client): confirm cuisine styles and dining experiences.
 * Opening hours live in siteConfig.dining so they are easy to update.
 */
export const cuisinePillars = [
  {
    title: 'From the garden',
    text: 'Herbs, greens and seasonal vegetables picked close to the kitchen, cooked simply so the flavours lead.',
    image: images.kebabPlatter,
  },
  {
    title: 'Regional flavours',
    text: 'Home-style recipes from the region alongside familiar favourites, cooked fresh and served generously.',
    image: images.tandooriPlatter,
  },
  {
    title: 'Slow breakfasts',
    text: 'Unhurried mornings with fresh bread, fruit, eggs any way and good coffee, on the terrace or your veranda.',
    image: images.brunchSpread,
  },
]

export const diningExperiences = [
  {
    title: 'Poolside Dinners',
    text: 'A private table by the water, lit by lanterns, with a menu planned around you.',
    image: images.poolDusk,
  },
  {
    title: 'Garden Breakfasts',
    text: 'Breakfast laid out under the trees, best with nowhere to be afterwards.',
    image: images.coffee,
  },
  {
    title: 'Celebration Tables',
    text: 'Birthdays, anniversaries and family reunions around one long, beautifully dressed table.',
    image: images.restaurantDrapesWide,
  },
]

export const foodGallery = [
  images.tandooriCloseUp,
  images.mocktail,
  images.momos,
  images.cutlets,
  images.baoBuns,
  images.dessert,
  images.chilliChicken,
  images.layeredShake,
]
