// Detrich Real Estate: every business fact the site shows, in one place.
// Each fact names its source. Values marked DEMO are placeholders for the demo
// site; real contact details stay off anything hosted until launch.
//
// Sources:
//   [card] Michael Thomson's business card (photo from Chris, 2026-11-27)
//   [logo] their logo (file from Chris, 2026-11-28)
//   [mls]  Water Wonderland MLS via flexmls, my.flexmls.com/MICHAELTHOMSON (2026-11-28)

export const detrich = {
  name: "Detrich Real Estate", // [logo]
  // DEMO: their old domain (detrichrealestate.com) is dead and redirects to a
  // spam page, so it's not used. Set NEXT_PUBLIC_SITE_URL to wherever this is
  // hosted; the fallback is the local dev server.
  siteUrl: (process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3005").replace(/\/+$/, ""),
  legalName: "Detrich Real Estate, LLC", // [mls] "DETRICH REAL ESTATE, LLC"

  // [mls] "607 S. Morence Avenue, P.O. Box 128, Mio, MI 48647" (typo in the MLS);
  // [card] "607 Morenci / P.O. Box 128 / Mio, MI 48647"
  street: "607 S. Morenci Avenue",
  poBox: "P.O. Box 128",
  city: "Mio",
  state: "MI",
  zip: "48647",

  // DEMO: real office line is (989) 826-6100 [card] [mls]. Kept off the demo.
  phone: "(989) 555-0161", // DEMO
  phoneHref: "tel:+19895550161", // DEMO
  email: "office@example.com", // DEMO

  // Hero line, picked by Chris 2026-11-29. True to [mls]: their listings span
  // Oscoda, Alcona, Montmorency and Crawford counties in northern Michigan.
  heroLine: "Northern Michigan real estate",

  // [card] [mls] "Michael Thomson, Assoc Brk"
  agents: [{ name: "Michael Thomson", title: "Associate Broker" }],
} as const;

const mapQuery = "Detrich+Real+Estate,+607+S+Morenci+Ave,+Mio,+MI+48647";
// Business name first so the map pin shows their name, not just the street number.
export const mapsEmbed = `https://www.google.com/maps?q=${mapQuery}&output=embed`;
export const directionsHref = `https://www.google.com/maps/search/?api=1&query=${mapQuery}`;

// Header and footer links: five plain links (Kindling navigation rule). The
// "Call the office" button is the main action and isn't part of the menu.
export const navLinks = [
  { href: "/listings", label: "Listings" },
  { href: "/buyers", label: "Buyers" },
  { href: "/sellers", label: "List with us" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
];
