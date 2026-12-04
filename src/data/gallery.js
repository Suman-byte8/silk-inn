import { images } from './images'

// `shape` controls the crop in the masonry grid: 'tall' (4:5), 'wide' (3:2) or 'square'.
const item = (image, category, shape = 'wide') => ({ ...image, category, shape })

// Property photographs only. Add a 'Rooms' group here once room photos are available.
const groups = {
  Property: [
    item(images.heroFacade, 'Property'),
    item(images.frontEntrance, 'Property', 'tall'),
    item(images.receptionDesk, 'Property', 'tall'),
    item(images.lobby, 'Property'),
    item(images.frontLightsWide, 'Property', 'square'),
    item(images.frontPalmLights, 'Property', 'tall'),
    item(images.lobbyDecorated, 'Property'),
    item(images.frontFacadeNight, 'Property', 'tall'),
  ],
  Restaurant: [
    item(images.restaurantBooths, 'Restaurant'),
    item(images.restaurantLongView, 'Restaurant', 'tall'),
    item(images.restaurantRoundTable, 'Restaurant', 'square'),
    item(images.restaurantPartition, 'Restaurant'),
    item(images.restaurantHall, 'Restaurant', 'tall'),
    item(images.restaurantCanopy, 'Restaurant', 'square'),
    item(images.restaurantBanquette, 'Restaurant'),
    item(images.restaurantDrapes, 'Restaurant', 'tall'),
    item(images.restaurantWindow, 'Restaurant'),
    item(images.restaurantDrapesWide, 'Restaurant', 'square'),
  ],
  'Rooftop Bar': [
    item(images.barUmbrellas, 'Rooftop Bar', 'square'),
    item(images.barSunset, 'Rooftop Bar'),
    item(images.barCounter, 'Rooftop Bar'),
    item(images.barRooftopView, 'Rooftop Bar', 'square'),
    item(images.barGraffiti, 'Rooftop Bar'),
    item(images.barNightTables, 'Rooftop Bar', 'square'),
    item(images.barScreen, 'Rooftop Bar'),
    item(images.barEntrance, 'Rooftop Bar', 'square'),
    item(images.barLounge, 'Rooftop Bar'),
    item(images.barNight, 'Rooftop Bar'),
  ],
  Food: [
    item(images.tandooriCloseUp, 'Food', 'square'),
    item(images.mocktail, 'Food', 'tall'),
    item(images.momos, 'Food', 'tall'),
    item(images.thali, 'Food', 'tall'),
    item(images.cutlets, 'Food', 'square'),
    item(images.dessert, 'Food', 'tall'),
    item(images.baoBuns, 'Food', 'tall'),
    item(images.layeredShake, 'Food', 'tall'),
    item(images.tandooriPlatter, 'Food', 'tall'),
    item(images.chilliChicken, 'Food', 'tall'),
    item(images.kebabPlatter, 'Food', 'tall'),
    item(images.foodSpread, 'Food', 'tall'),
    item(images.stirFry, 'Food', 'tall'),
    item(images.cocktail, 'Food', 'tall'),
  ],
  Events: [
    item(images.banquetHall, 'Events'),
    item(images.birthdayBalloons, 'Events', 'square'),
    item(images.birthdayArch, 'Events'),
    item(images.corporateMeet, 'Events'),
    item(images.womensGathering, 'Events'),
    item(images.buffet, 'Events'),
    item(images.banquetHallWide, 'Events', 'square'),
    item(images.groupPhoto, 'Events'),
    item(images.conferenceSpeech, 'Events'),
    item(images.banquetHallLong, 'Events'),
    item(images.corporateAudience, 'Events', 'square'),
  ],
}

export const galleryCategories = ['All', ...Object.keys(groups)]

/** Categories interleaved so the "All" view mixes spaces, food and events. */
export const galleryItems = (() => {
  const lists = Object.values(groups)
  const longest = Math.max(...lists.map((l) => l.length))
  const out = []
  for (let i = 0; i < longest; i++) for (const list of lists) if (list[i]) out.push(list[i])
  return out
})()

/** Curated subset for the home page preview. */
export const galleryPreview = [
  images.barUmbrellas,
  images.mocktail,
  images.frontEntrance,
  images.dessert,
  images.restaurantDrapesWide,
  images.barLounge,
  images.birthdayArch,
]
