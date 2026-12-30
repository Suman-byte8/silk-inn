/**
 * Centralised image library. Every component reads images from here.
 *
 * PROPERTY PHOTOS are web-sized WebP files in src/assets/optimized/<folder>/,
 * named <folder>-NN-<width>.webp at 640 / 1280 / 1920px wide (the full-size
 * originals are not kept in the project). To add a photo, export it at those
 * widths with the same naming (e.g. bar-12-640.webp, bar-12-1280.webp…) and
 * reference it below with photo('bar-12', 'Alt text').
 *
 * TODO-SILKINN: there are no room photos yet. Add them here (e.g. 'rooms-01')
 * and use them on the Rooms page, the About property grid and the gallery.
 */

// Event banners are single files without a width suffix, imported directly by EventBanner.
const optimized = import.meta.glob(['../assets/optimized/**/*.webp', '!../assets/optimized/banner/**'], { eager: true, import: 'default' })

/** name ('bar-13') → [{ w, url }] sorted by width */
const variantsByName = {}
for (const [path, url] of Object.entries(optimized)) {
  const [, name, w] = path.match(/([^/]+)-(\d+)\.webp$/)
  ;(variantsByName[name] ??= []).push({ w: Number(w), url })
}
for (const list of Object.values(variantsByName)) list.sort((a, b) => a.w - b.w)

function photo(name, alt) {
  const variants = variantsByName[name]
  if (!variants) throw new Error(`images.js: no optimized copies found for "${name}" in src/assets/optimized`)
  return { id: name, variants, alt }
}

export const images = {
  heroFacade: photo('silk-inn-hero', 'Silk Inn at dusk, with views of the lobby, a twin room and the restaurant'),

  // Front & exterior
  frontPalmLights: photo('front-01', 'Silk Inn entrance beside a palm wrapped in lights'),
  frontEntrance: photo('front-02', 'The illuminated Silk Inn entrance and porch at night'),
  frontPalmNight: photo('front-03', 'Silk Inn at night, framed by palm fronds'),
  frontFacadeNight: photo('front-04', 'The lit facade and front steps of Silk Inn'),
  frontFestive: photo('front-05', 'Silk Inn dressed in lights for a celebration'),
  frontLightsWide: photo('front-06', 'Silk Inn covered in fairy lights for a wedding evening'),
  frontLightsTall: photo('front-07', 'The Silk Inn building glowing with festive lights'),

  // Reception & lobby
  receptionDesk: photo('reception-01', 'The Silk Inn front desk'),
  lobby: photo('reception-02', 'Lobby lounge with teal armchairs and marble floors'),
  lobbyDecorated: photo('reception-03', 'The lobby dressed in red drapes for a celebration'),

  // Restaurant
  restaurantRoundTable: photo('restaurant-01', 'Round table set for a group in the restaurant'),
  restaurantBooths: photo('restaurant-02', 'Restaurant booths beneath pendant lights'),
  restaurantBanquette: photo('restaurant-03', 'Leather banquette seating laid for dinner'),
  restaurantPartition: photo('restaurant-04', 'Booth seating beside a timber-slatted partition'),
  restaurantWindow: photo('restaurant-05', 'Window tables in the restaurant'),
  restaurantLongView: photo('restaurant-06', 'A long view through the restaurant'),
  restaurantHall: photo('restaurant-07', 'The restaurant with tables laid along the banquette'),
  restaurantDrapes: photo('restaurant-08', 'Restaurant dressed in red drapes for an occasion'),
  restaurantDrapesWide: photo('restaurant-09', 'Tables set beneath red drapes in the restaurant'),
  restaurantCanopy: photo('restaurant-10', 'Private dining corner under a red-fringed canopy'),

  // Rooftop bar
  barCounter: photo('bar-01', 'The backlit bar counter and stocked shelves'),
  barRooftopView: photo('bar-02', 'Rooftop bar seating with views over the town'),
  barSunset: photo('bar-03', 'Rooftop lounge seating at sunset'),
  barLounge: photo('bar-04', 'High tables by the rooftop windows'),
  barScreen: photo('bar-05', 'Booth seating with a big screen for match nights'),
  barNight: photo('bar-06', 'Guests at the rooftop bar at night'),
  barGraffiti: photo('bar-08', 'Bar counter beside a bold painted mural'),
  barNightTables: photo('bar-09', 'Rooftop tables glowing after dark'),
  barUmbrellas: photo('bar-10', 'Colourful paper umbrellas over the rooftop bar at night'),
  barEntrance: photo('bar-11', 'The neon-lit entrance to the bar'),

  // Food & drinks
  mocktail: photo('food-01', 'A fruit mocktail garnished with a paper umbrella'),
  layeredShake: photo('food-02', 'A layered blue and pink shake'),
  cocktail: photo('food-03', 'A chilled drink served in a coupe glass'),
  kebabPlatter: photo('food-04', 'Green herb kebabs with mint chutney'),
  tandooriPlatter: photo('food-05', 'Tandoori platter with onion rings and lime'),
  tandooriChicken: photo('food-06', 'Tandoori chicken served on a long platter'),
  baoBuns: photo('food-07', 'Bao buns with a dipping sauce'),
  chilliChicken: photo('food-08', 'A crispy chilli starter with sesame and spring onion'),
  stirFry: photo('food-09', 'A stir-fry with cashews and peppers'),
  thali: photo('food-10', 'A festive thali spread with flowers, seen from above'),
  momos: photo('food-11', 'Steamed momos with a vegetable garnish'),
  foodSpread: photo('food-13', 'A spread of starters shared across the table'),
  dessert: photo('food-14', 'A dessert topped with ice cream and a raspberry'),
  cutlets: photo('food-16', 'Crisp cutlets on a banana leaf with lime'),
  tandooriCloseUp: photo('food-17', 'Close-up of chargrilled tandoori chicken'),

  // Functions & banquet hall
  corporateMeet: photo('functions-01', 'A corporate meet in the banquet hall'),
  buffet: photo('functions-03', 'Guests at the buffet during a function'),
  conferenceSpeech: photo('functions-05', 'A speaker addressing guests at a conference'),
  groupPhoto: photo('functions-08', 'Guests gathered for a group photograph'),
  womensGathering: photo('functions-10', 'Guests gathered at a ladies’ get-together'),
  corporateAudience: photo('functions-07', 'A full audience at a corporate event'),
  birthdayBalloons: photo('functions-11', 'Family birthday celebration with gold balloons'),
  banquetHallWide: photo('banquette-01', 'The banquet hall set with dressed round tables'),
  banquetHall: photo('banquette-02', 'Banquet hall laid with blue tables and chandeliers'),
  birthdayArch: photo('banquette-03', 'Balloon arch and cake table set up for a birthday'),
  banquetHallLong: photo('banquette-05', 'A long view of the banquet hall set for an event'),
}

export default images
