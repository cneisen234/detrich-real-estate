import Link from "next/link";
import type { Place } from "@/data/places";
import { filtersHref, type Filters } from "@/lib/filters";
import { AreaMap } from "./area-map";
import { Mark } from "./mark";

/** Every town with listings, each a filter. Pressing the chosen one again shows all towns. */
export function ListingsMap({ towns, filters }: { towns: (Place & { many: number })[]; filters: Filters }) {
  return (
    <nav aria-label="Map of our listings" className="card self-center">
      <AreaMap label="Towns" places={towns}>
        {({ name, many }) => {
          const chosen = filters.town === name;
          return (
            <Link href={filtersHref({ ...filters, town: chosen ? undefined : name })} scroll={false} replace className="map-town" aria-current={chosen || undefined}>
              <Mark />
              <span>
                {name} <b>{many}</b>
              </span>
            </Link>
          );
        }}
      </AreaMap>
    </nav>
  );
}
