import { images } from './images'

export const galleryCategories = ['All', 'Property', 'Rooms', 'Dining', 'Events', 'Nature', 'Experiences']

// `shape` controls the crop in the masonry grid: 'tall' (4:5), 'wide' (3:2) or 'square'.
const item = (image, category, shape = 'wide') => ({ ...image, category, shape })

export const galleryItems = [
  item(images.heroPool, 'Property', 'tall'),
  item(images.roomTimber, 'Rooms'),
  item(images.diningTable, 'Dining', 'square'),
  item(images.weddingAisle, 'Events', 'tall'),
  item(images.hillsSunset, 'Nature'),
  item(images.greenhouse, 'Experiences', 'tall'),
  item(images.villaReflection, 'Property'),
  item(images.roomDeck, 'Rooms', 'tall'),
  item(images.colourfulPlates, 'Dining'),
  item(images.barnSunset, 'Nature', 'square'),
  item(images.friendsToast, 'Experiences'),
  item(images.longTable, 'Events'),
  item(images.lodgePool, 'Property', 'square'),
  item(images.roomCurtains, 'Rooms'),
  item(images.brunchSpread, 'Dining', 'tall'),
  item(images.mistyForest, 'Nature'),
  item(images.poolAerial, 'Experiences', 'square'),
  item(images.weddingHands, 'Events', 'square'),
  item(images.gardenPool, 'Property', 'tall'),
  item(images.roomModern, 'Rooms', 'square'),
  item(images.terraceDining, 'Dining'),
  item(images.wildflowers, 'Nature', 'tall'),
  item(images.familySunset, 'Experiences'),
  item(images.tableFlowers, 'Events', 'tall'),
  item(images.poolDeck, 'Property'),
  item(images.roomClassic, 'Rooms', 'tall'),
  item(images.platedFood, 'Dining', 'square'),
  item(images.fieldsSunset, 'Nature'),
  item(images.seedlings, 'Experiences', 'square'),
  item(images.banquet, 'Events'),
  item(images.gardenPath, 'Property', 'square'),
  item(images.roomLounge, 'Rooms'),
  item(images.saladBowl, 'Dining', 'tall'),
  item(images.forestPath, 'Nature', 'square'),
  item(images.coffee, 'Experiences'),
  item(images.balloons, 'Events', 'square'),
]

/** Curated subset for the home page preview. */
export const galleryPreview = [
  images.heroPool,
  images.roomTimber,
  images.weddingAisle,
  images.colourfulPlates,
  images.barnSunset,
  images.poolDeck,
  images.friendsToast,
]
