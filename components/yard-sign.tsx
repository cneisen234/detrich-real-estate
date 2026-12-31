import { business } from "@/lib/detrich-real-estate";
import { OpenRider, OpenWindows } from "./open-status";

const GRASS = "M70 338l10-16M84 338l5-18M100 338l9-15M210 338l9-16M226 338l5-18M242 338l10-15";

/** Their yard sign. At the office it says whether they're open. `forSale`: it stands on somebody's land. */
export function YardSign({ forSale }: { forSale?: boolean }) {
  return (
    <div className="relative mx-auto w-full max-w-105">
      <svg viewBox="0 0 320 360" fill="none" role="img" aria-label={`${business.name} yard sign`} className="block h-auto w-full">
        <g filter="url(#ink)" stroke="var(--ink)" strokeLinecap="round" strokeLinejoin="round">
          <path d="M96 196V338M224 196V338" strokeWidth={5} />
          <path d={GRASS} strokeWidth={2.4} />
          <rect x="34" y="40" width="252" height="168" rx="7" fill="var(--paper)" strokeWidth={5} />
          <rect x="46" y="52" width="228" height="144" rx="4" strokeWidth={1.6} />
          <use href="#house" x="130" y="66" width="60" height="54" color="var(--red)" stroke="none" />
        </g>
        {!forSale && (
          <g transform="translate(130 65.8) scale(0.9375)">
            <OpenWindows />
          </g>
        )}
        <g fill="var(--ink)" className="font-display" fontWeight={700} textAnchor="middle">
          <text x="160" y="152" fontSize="30">
            Detrich
          </text>
          <text x="160" y="182" fontSize="24" letterSpacing="0.5">
            Real Estate
          </text>
        </g>
      </svg>
      <div className="absolute top-[62%] left-1/2 -translate-x-1/2">{forSale ? <span className="rider">For sale</span> : <OpenRider />}</div>
    </div>
  );
}
