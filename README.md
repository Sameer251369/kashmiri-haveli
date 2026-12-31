# The Kashmiri Haveli — showcase site

A single-page showcase for **The Kashmiri Haveli**, a family-friendly Kashmiri restaurant on NH44 at Barsoo, Awantipora. It is a brochure, not a shop: no cart, no payments, no accounts. Every route on the page ends in a call, a WhatsApp message, or directions.

Built with React + Vite, styled with Tailwind CSS v4, animated with Framer Motion. Static output, no backend.

## Run it

```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # static build in dist/
npm run preview  # serve the built output
```

Node 20+ is required by Vite 8.

## Where everything lives

```
index.html                  SEO meta, Open Graph, Restaurant JSON-LD
public/images/              food and haveli photography (.jpg)
public/ornaments/           chinar + paisley divider (SVG)
src/data/site.js            ALL content — business facts, story, dishes, menu, gallery, kehwa
src/lib/links.js            tel / WhatsApp / Google Maps hrefs derived from the data file
src/lib/motion.js           shared Framer Motion variants and easing
src/hooks/                  scroll direction, body scroll lock
src/components/ui/          Button, Placeholder, SectionShell, Reveal, DishCard,
                            MenuTabs, Lightbox, Ornaments (khatamband, rules, steam)
src/components/layout/      Navbar, MobileActionBar, Footer
src/sections/               Hero, Story, SignatureDishes, MenuSection, Kehwa, Gallery, Visit
src/index.css               Tailwind v4 @theme tokens, base layer, utilities
```

## Editing content

Everything a restaurant owner would change is in **[src/data/site.js](./src/data/site.js)** — address, phone, hours, services, story copy, signature dishes, menu categories and items, gallery photos and alt text, the kehwa steps, footer note.

- **Phone number** — `business.phone` holds the display string, the `tel:` dial string and the WhatsApp number. Change all three.
- **Menu** — add or remove items inside a category's `items` array. `tags` accepts `veg`, `non-veg` and `signature`, which drive the chips on each row.
- **Photos** — drop a replacement into `public/images/` under the same filename, or point `src` at a new one and update `width`/`height` so the layout does not shift.
- **Map** — `business.address.mapsQuery` builds both the embed and the directions link.

### Placeholders are deliberate

Anything the restaurant has not supplied is stored as `null` in the data file and rendered through `<Placeholder />` as `[PLACEHOLDER: …]` text. That currently covers menu prices, the family history, the two pending wazwan dish cards and the gallery captions. Nothing on the page invents a price, a review, an award or a founding date. To fill one in:

1. Put the real value in `src/data/site.js` (for example `price: 340`).
2. Remove the matching note from `placeholderNotes` and swap the `<Placeholder />` for the real element.
3. Update the Restaurant JSON-LD in `index.html` if the fact is one search engines read (phone, address, hours).

## Motion and accessibility

- Scroll reveals, hero parallax and the kehwa scroll moment all degrade under `prefers-reduced-motion: reduce`; the kehwa section switches from a pinned scrub to a static three-step list.
- The menu is a real `tablist` (arrow keys, Home/End, roving tabindex); the gallery lightbox traps focus, closes on Escape, navigates with arrow keys and restores focus to the thumbnail.
- The last axe-core pass reports **0 violations**. Contrast, landmarks, tab semantics, focus order and the skip link were checked at 1440px and 390px.

## SEO

`index.html` carries the title, description, canonical, Open Graph and Twitter tags plus one `Restaurant` JSON-LD block (name, address, phone, 9 AM–10 PM daily hours, cuisines, menu anchor). `priceRange`, `aggregateRating` and geo coordinates are intentionally absent — none were supplied. Replace the `thekashmirihaveli.example` URLs with the real domain before deploying.

## Deploy on Vercel

The repo is ready to import as-is. [vercel.json](./vercel.json) pins the settings, so nothing needs to be filled in by hand:

| Setting | Value |
| --- | --- |
| Framework | Vite (preset) |
| Install command | `npm install` |
| Build command | `npm run build` |
| Output directory | `dist` |
| Environment variables | none |

Steps:

1. Push this repo to GitHub (`main` branch).
2. In Vercel, **Add New → Project → Import Git Repository** and pick the repo.
3. Leave the detected settings as they are and press **Deploy**. Every later push to `main` redeploys automatically.

Notes:

- `vercel.json` sets long-lived caching for hashed build assets and a one-week cache for `/images` and `/ornaments`, so replacing a photo under the same filename shows up within a day (purge the deployment to force it sooner).
- The page is a single route with anchor navigation, so no SPA rewrite rule is needed.
- The map embed calls `google.com/maps` from the visitor's browser; nothing is proxied through the build.
