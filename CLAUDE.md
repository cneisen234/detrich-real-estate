@AGENTS.md

# Detrich Real Estate: design and decisions

Country real estate office in Mio, MI. **Demo site.** Chris approved all 7 pages (2026-11-29). Chris's global rules apply; this file is only what's specific to this site.

## The look (locked by Chris, 2026-11-28)
- **Source:** Michael Thomson's business card (a black pen drawing on cream stock) and their round logo. We take the feel only. Their drawing is never put on the page.
- **Palette:** pen ink leads on paper, with Stone as the offset band. The logo's barn red is the one accent, used sparingly. Exact values are at the top of `app/globals.css`.
- **Fonts:** Zilla Slab (display, headings and the sign), Caveat (hand accent), Nunito Sans (body).
- **The pieces:**
  - `yard-sign.tsx`: their yard sign with the greyed chalk edge Chris likes. The rider underneath carries open/closed, or "For sale". On the office's own sign, the red house's windows are lit while the office is open and dark when it's closed. Only the lights change; nothing swings (Chris, 2026-12-31).
  - `hill-band.tsx`: the hill, white road, firs and deer from their logo, used through the whole site.
- **Trees and houses are solid silhouettes.**
- **Rejected, don't bring back:** marker lettering, heavy chalk texture, cartoon animals, line-drawn "sticky" trees, the sign in a full scene. Too childish for real estate.

## Decisions
- Pages: Home, Listings, each listing, Buyers, List with us, About, Contact.
- 33 real listings from their public MLS page, 12 photos each, in `data/listings.json`.
- The Listings page has a drawn map (Chris, 2026-12-31), and each town on it is a filter. It came from the skeleton's `map.mjs`: shapes in `data/map-shapes.json`, towns and names in `data/places.ts`. A listing in a new town needs that town added there.
- Rejected on 2026-12-31: a road running down the whole site ("too many sites already have an element like this") and a hill that follows the seasons ("moves away from his brand"). Also scrapped: showing how big an acre is.
- Filters are dropdowns on phones and chips on larger screens.
- The founding year is left off.
- The gallery picks a photo by its small picture, not by name: the MLS's names repeat or are empty on most listings.
- Tiles stack on phones (Chris, 2026-12-31).
- Rejected wording: "Look for signs", "The facts", "Mio and around". The hero line is "Northern Michigan real estate".

## Before launch
Real phone, email and hours in `lib/detrich-real-estate.ts`, and `isDemo` off there. Then the keys `.env.example` names: email for the forms, and reCAPTCHA.
