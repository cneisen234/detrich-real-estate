import type { CSSProperties, ReactNode } from "react";
import shapes from "@/data/map-shapes.json";
import { MAP_NAMES, type Place, type Spot } from "@/data/places";

const { edges, width, height } = shapes;

const LINES = ["water", "highways", "counties", "rivers"] as const;

const part = (n: number, from: number, to: number) => `${(((n - from) / (to - from)) * 100).toFixed(2)}%`;

const placed = ([north, east]: Spot) => ({ "--x": part(east, edges.west, edges.east), "--y": part(north, edges.north, edges.south) }) as CSSProperties;

/** `children` draws one place: a link, a button or only its name. `label` names the list of them for screen readers. */
export function AreaMap<P extends Place>({ places, label, children }: { places: P[]; label: string; children: (place: P) => ReactNode }) {
  return (
    <div data-map>
      <svg viewBox={`0 0 ${width} ${height}`} aria-hidden="true">
        {LINES.map((line) => (
          <path key={line} data-line={line} d={shapes[line]} />
        ))}
      </svg>
      {MAP_NAMES.map(({ name, at, kind }) => (
        <p key={name} data-kind={kind} style={placed(at)} aria-hidden="true">
          {name}
        </p>
      ))}
      <ul aria-label={label}>
        {places.map((place) => (
          <li key={place.name} data-side={place.side} style={placed(place.at)}>
            {children(place)}
          </li>
        ))}
      </ul>
    </div>
  );
}
