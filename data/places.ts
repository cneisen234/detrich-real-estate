/** Degrees north, then degrees east: west of Greenwich is below zero. */
export type Spot = [north: number, east: number];

/** `side`: where its name stands, seen from the spot. */
export type Place = { name: string; at: Spot; side: "left" | "right" | "above" | "below" };

// Where each town is: U.S. Geological Survey, Geographic Names.
export const PLACES: Place[] = [
  { name: "Mio", at: [44.6522, -84.1297], side: "below" },
  { name: "Fairview", at: [44.725, -84.0511], side: "left" },
  { name: "Comins", at: [44.8059, -84.0514], side: "left" },
  { name: "Curran", at: [44.7147, -83.8078], side: "below" },
  { name: "Lewiston", at: [44.8839, -84.3056], side: "right" },
  { name: "Grayling", at: [44.6614, -84.7148], side: "below" },
  { name: "Hubbard Lake", at: [44.7597, -83.5444], side: "above" },
  { name: "Glennie", at: [44.5606, -83.7258], side: "right" },
  { name: "Atlanta", at: [45.0047, -84.1439], side: "right" },
];

/** Names that are only there to read, each around its middle. */
export const MAP_NAMES: { name: string; at: Spot; kind: "county" | "water" }[] = [
  { name: "Crawford County", at: [44.545, -84.66], kind: "county" },
  { name: "Montmorency County", at: [45.055, -84.02], kind: "county" },
  { name: "Oscoda County", at: [44.545, -84.13], kind: "county" },
  { name: "Alcona County", at: [44.64, -83.5], kind: "county" },
  { name: "Au Sable River", at: [44.735, -84.57], kind: "water" },
];
