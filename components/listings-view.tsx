import { PLACES } from "@/data/places";
import { filtered, filtersHref, PRICE_RANGES, SORTS, type Filters } from "@/lib/filters";
import { count } from "@/lib/format";
import { KINDS, type ListingSummary } from "@/lib/listing";
import { ButtonLink } from "./button";
import { FilterChips, FilterDropdown, FilterLink, type FilterChoice, type FilterName } from "./filter";
import { ListingCards } from "./listing-card";
import { ListingsMap } from "./listings-map";

/** The map, the filters and the listings they leave. */
export function ListingsView({ listings, filters }: { listings: ListingSummary[]; filters: Filters }) {
  const found = filtered(listings, filters);
  /** How many there'd be with this one changed and the others kept. */
  const manyWith = (name: FilterName, key?: string) => filtered(listings, { ...filters, [name]: key }).length;
  /** A choice that would show nothing isn't offered, unless it's the one chosen. */
  const offered = <C extends { key: string; label: string }>(name: FilterName, choices: readonly C[]) =>
    choices.map((c) => ({ ...c, many: manyWith(name, c.key) })).filter((c) => c.many > 0 || c.key === filters[name]);
  const all = (name: FilterName, label: string): FilterChoice => ({ key: "", label, many: manyWith(name) });

  const towns = offered("town", PLACES.map((p) => ({ ...p, key: p.name, label: p.name })));
  const town = { name: "town", label: "Town", all: all("town", "All towns"), filters } as const;
  const others = [
    { name: "kind", label: "Type", all: all("kind", "All"), choices: offered("kind", KINDS), filters },
    { name: "price", label: "Price", all: all("price", "Any price"), choices: offered("price", PRICE_RANGES), filters },
  ] as const;
  const sort = filters.sort ?? "high";

  return (
    <>
      <div className="grid gap-6 lg:grid-cols-[1.45fr_1fr] lg:gap-10">
        <ListingsMap towns={towns} filters={filters} />
        <div data-dropdowns className="md:hidden">
          <FilterDropdown {...town} choices={towns} />
          {others.map((f) => (
            <FilterDropdown key={f.name} {...f} />
          ))}
          <FilterDropdown name="sort" label="Sort by price" choices={[...SORTS]} filters={{ ...filters, sort }} />
        </div>
        <div className="rows hidden self-center md:block">
          {/* The map has every town. Here is the one that's chosen, and the way back to all of them. */}
          <FilterChips {...town} choices={towns.filter((t) => t.key === filters.town)} />
          {others.map((f) => (
            <FilterChips key={f.name} {...f} />
          ))}
        </div>
      </div>

      <div className="mt-6 mb-6 flex items-center justify-between gap-3">
        <p className="font-bold" aria-live="polite">
          {count(found.length, "listing")}
        </p>
        <nav aria-label="Sort by price" className="small hidden items-center gap-4 md:flex">
          Sort by price:
          {SORTS.map(({ key, label }) => (
            <FilterLink key={key} href={filtersHref({ ...filters, sort: key })} chosen={key === sort} className="link">
              {label}
            </FilterLink>
          ))}
        </nav>
      </div>

      {found.length ? (
        <ListingCards listings={found} />
      ) : (
        <div className="card p-8 text-center">
          <h2 className="side-title mb-5">Nothing matches those filters.</h2>
          <ButtonLink href="/listings">Show all listings</ButtonLink>
        </div>
      )}
    </>
  );
}
