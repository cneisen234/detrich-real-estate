# Detrich Real Estate

Their website, built from the parts in Kindling's skeleton.

```bash
npm run dev -- -p 3005
```

- **Facts about the business:** `lib/detrich-real-estate.ts`
- **The listings:** `data/listings.ts`, and the towns on the map in `data/places.ts`
- **The look:** `app/globals.css`. What the parts do is in `app/behavior.css`, and how the header, footer, gallery and map
  are arranged in `app/frame.css`, `app/gallery.css` and `app/map.css`.
- **Pages in the menu, footer and sitemap:** `lib/pages.ts`
- **Settings:** `.env.example` names them; the values go in `.env.local` and Vercel. A demo needs none.
