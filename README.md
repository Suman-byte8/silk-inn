# Hotel Silk Inn, Malda — website

The website for Hotel Silk Inn (hotelsilkinn.com), a city hotel in Sunny Park, Malda, with rooms, a restaurant, a rooftop bar and a banquet hall. Built with React 19, Vite, Tailwind CSS v4, Framer Motion, React Router and Lucide icons.

## Run locally

```bash
npm install
npm run dev       # development server at http://localhost:5173
npm run build     # production build in /dist
npm run preview   # serve the production build at http://localhost:4173
npm run lint      # oxlint
```

## Where to edit content

| What | File |
| --- | --- |
| Business details: name, phone, WhatsApp, email, address, map, nearby places, check-in/out, social links, enquiry delivery, dining hours, event capacity, Google rating and reviews | `src/config/siteConfig.js` |
| All photography (real property photos) | `src/data/images.js` |
| Rooms / dining / events / gallery content | `src/data/*.js` |
| Structured data (schema.org JSON-LD), default title and share tags | `index.html` |
| Navigation menus | `src/data/navigation.js` |
| Colours, fonts, buttons, form styles | `src/index.css` (`@theme` tokens) |

Values marked `TODO-SILKINN` still need confirming by the hotel. Values marked `// TODO` are placeholders. During `npm run dev`, a small notice in the bottom-left corner lists which placeholders are still unset. It never appears in production.

### Using real photos

Export each photo as WebP at 640 / 1280 / 1920 px wide into `src/assets/optimized/<folder>/`, named `<folder>-NN-<width>.webp`, then add it to `src/data/images.js` with `photo('<folder>-NN', 'Alt text')`. A single file in `public/images/` also works: `{ src: '/images/room.jpg', alt: 'Describe the photo' }`.

### Enquiry delivery

`siteConfig.enquiry.method`:

- `whatsapp` (default): opens WhatsApp with a formatted enquiry. Guests can also choose “Send via Email”.
- `email`: opens the guest’s email app with the enquiry filled in.
- `endpoint`: POSTs JSON to `siteConfig.enquiry.endpoint` (e.g. Formspree or a CRM webhook) with real loading, success and error states.

## Routes

`/`, `/about`, `/rooms`, `/dining`, `/events`, `/gallery`, `/contact`, `/enquiry`, `/privacy`, and a 404 page.

## Deployment

This is a single-page app, so the host must serve `index.html` for every route. Fallback configs are included for Apache/Hostinger (`public/.htaccess`), Netlify (`public/_redirects`) and Vercel (`vercel.json`).
