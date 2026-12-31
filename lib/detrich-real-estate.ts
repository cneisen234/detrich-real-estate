// The facts about the business, each once, with where it came from.
//   [card] Michael Thomson's business card
//   [logo] their logo
//   [mls]  Water Wonderland MLS, their public listings: my.flexmls.com/MICHAELTHOMSON

import type { WeekHours } from "@/lib/hours";

type Business = {
  name: string;
  legalName: string;
  isDemo: boolean;
  /** One sentence: the home page and Google show it. */
  description: string;
  /** Every time on the site is this clock's. */
  timeZone: string;
  /** Like (989) 555-0123. */
  phone: string;
  email: string;
  /** Where the site lives, with nothing after it. */
  url: string;
  hours: WeekHours;
  address: { street: string; poBox: string; town: string; state: string; zip: string };
  agent: { name: string; title: string };
};

/** Vercel names the address the site is hosted at, so shared links and the sitemap are right there by themselves. */
const HOSTED_AT = process.env.VERCEL_PROJECT_PRODUCTION_URL;

export const business: Business = {
  name: "Detrich Real Estate", // [logo]
  legalName: "Detrich Real Estate, LLC", // [mls]
  isDemo: true,
  description: "Homes, cabins, land and businesses for sale around Mio, Michigan, from the Detrich Real Estate office on Morenci Avenue.",
  timeZone: "America/Detroit",
  phone: "(989) 555-0161", // DEMO
  email: "office@example.com", // DEMO
  // Their old address, detrichrealestate.com, sends people to spam: never use it.
  url: HOSTED_AT ? `https://${HOSTED_AT}` : "http://localhost:3005",
  // DEMO
  hours: {
    0: null,
    1: { open: 9, close: 17 },
    2: { open: 9, close: 17 },
    3: { open: 9, close: 17 },
    4: { open: 9, close: 17 },
    5: { open: 9, close: 17 },
    6: { open: 10, close: 14 },
  },
  address: {
    street: "607 S. Morenci Avenue", // [card] [mls]
    poBox: "P.O. Box 128", // [card] [mls]
    town: "Mio", // [card] [mls]
    state: "MI",
    zip: "48647", // [card] [mls]
  },
  agent: { name: "Michael Thomson", title: "Associate Broker" }, // [card] [mls]
};
