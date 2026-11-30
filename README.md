# Silk Inn — Farmstay & Resort website

A multi-page resort website built with React 19, Vite, Tailwind CSS v4, Framer Motion, React Router and Lucide icons.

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
| Business details: name, phone, WhatsApp, email, address, map, social links, enquiry delivery, dining hours, event capacity, testimonials | `src/config/siteConfig.js` |
| All photography (temporary Unsplash images, swap for real photos) | `src/data/images.js` |
| Accommodation catalogue (drives listing, detail pages, nav dropdown, enquiry dropdown) | `src/data/accommodations.js` |
| Experiences / dining / events / gallery content | `src/data/*.js` |
| Navigation menus | `src/data/navigation.js` |
| Colours, fonts, buttons, form styles | `src/index.css` (`@theme` tokens) |

Values marked `// TODO` are placeholders. During `npm run dev`, a small notice in the bottom-left corner lists which placeholders are still unset. It never appears in production.

### Using real photos

Put files in `public/images/` and change an entry in `src/data/images.js` from `u('<unsplash-id>', 'alt')` to `{ src: '/images/pool.jpg', alt: 'Describe the photo' }`.

### Enquiry delivery

`siteConfig.enquiry.method`:

- `whatsapp` (default): opens WhatsApp with a formatted enquiry. Guests can also choose “Send via Email”.
- `email`: opens the guest’s email app with the enquiry filled in.
- `endpoint`: POSTs JSON to `siteConfig.enquiry.endpoint` (e.g. Formspree or a CRM webhook) with real loading, success and error states.

## Routes

`/`, `/about`, `/accommodation`, `/accommodation/:slug`, `/dining`, `/experiences`, `/events`, `/gallery`, `/contact`, `/enquiry` (accepts `?stay=<slug>`), `/privacy`, and a 404 page.

## Deployment

This is a single-page app, so the host must serve `index.html` for every route. Fallback configs are included for Apache/Hostinger (`public/.htaccess`), Netlify (`public/_redirects`) and Vercel (`vercel.json`).
