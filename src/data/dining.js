import { images } from './images'

/**
 * Dining content. Opening hours, the restaurant name and bar details live in
 * siteConfig.dining so they are easy to update.
 */
export const cuisinePillars = [
  {
    title: 'North Indian favourites',
    text: 'Butter chicken, paneer tikka and tandoori platters, cooked fresh and served generously.',
    image: images.tandooriPlatter,
  },
  {
    title: 'Chinese & Indo-Chinese',
    text: 'Steamed momos, bao buns, crispy chilli starters and stir-fries.',
    image: images.momos,
  },
  {
    title: 'Breakfast buffet',
    text: 'A free breakfast buffet for in-house guests, served in the restaurant.',
    image: images.restaurantWindow,
  },
]

/** Rooftop bar highlights (from the bar photos and guest reviews). */
export const barHighlights = [
  'Views over Malda town',
  'Colourful paper-umbrella canopy and lounge seating',
  'Backlit bar counter and a painted mural',
  'Big screen for match nights',
  'Drinks and snacks in generous portions',
]

export const barGallery = [images.barCounter, images.barScreen, images.barGraffiti, images.barEntrance]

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
