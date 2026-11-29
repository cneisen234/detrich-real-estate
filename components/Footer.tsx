import Image from "next/image";
import Link from "next/link";
import HillBand from "@/components/HillBand";
import { detrich, directionsHref, navLinks } from "@/lib/detrich";
import { hoursList } from "@/lib/time";

// Footer: the hill band, their logo, the same links as the header (one
// "Explore" column, since there are fewer than six), the office and its hours.
export default function Footer() {
  return (
    <footer className="mt-auto">
      <HillBand deer={false} />
      <div className="bg-ink text-paper">
        <div className="wrap grid gap-10 py-14 sm:grid-cols-2 lg:grid-cols-[1.2fr_1fr_1fr_1fr]">
          <div>
            <Image src="/brand/detrich-logo.png" alt={detrich.name} width={176} height={194} className="h-[84px] w-auto" />
          </div>

          <nav aria-label="Footer">
            <p className="label text-paper/70">Explore</p>
            <ul className="mt-3 space-y-1.5">
              <li>
                <Link href="/" className="hover:underline">
                  Home
                </Link>
              </li>
              {navLinks.map((l) => (
                <li key={l.href}>
                  <Link href={l.href} className="hover:underline">
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div>
            <p className="label text-paper/70">The office</p>
            <address className="mt-3 not-italic leading-relaxed">
              {detrich.street}
              <br />
              {detrich.poBox}
              <br />
              {detrich.city}, {detrich.state} {detrich.zip}
            </address>
            <a href={detrich.phoneHref} className="mt-2 block font-bold hover:underline">
              {detrich.phone}
            </a>
            <a href={directionsHref} target="_blank" rel="noopener noreferrer" className="mt-1 block text-paper/80 underline-offset-4 hover:underline">
              Directions
            </a>
          </div>

          <div>
            <p className="label text-paper/70">Office hours</p>
            <ul className="mt-3 space-y-1">
              {hoursList.map((h) => (
                <li key={h.days} className="flex justify-between gap-4">
                  <span>{h.days}</span>
                  <span className="text-paper/80">{h.time}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
        <div className="border-t border-paper/15">
          <div className="wrap flex flex-wrap justify-between gap-3 py-5 text-[13px] text-paper/70">
            <p>© {detrich.legalName} · Equal Housing Opportunity</p>
            <p>Listings from Water Wonderland MLS</p>
          </div>
        </div>
      </div>
    </footer>
  );
}
