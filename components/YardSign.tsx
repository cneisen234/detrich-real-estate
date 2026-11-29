import type { ReactNode } from "react";
import { OpenRider } from "@/components/OpenStatus";

// The signature mark: their yard sign from the business card, drawn with a
// light hand-drawn edge, the red house from their logo on the board, and a
// rider hanging underneath (open/closed by default; "For sale" on the sellers page).
export default function YardSign({ className = "", rider = <OpenRider /> }: { className?: string; rider?: ReactNode }) {
  return (
    <div className={`relative ${className}`}>
      <svg viewBox="0 0 320 360" fill="none" role="img" aria-label="Detrich Real Estate yard sign" className="block h-auto w-full">
        <g filter="url(#ink)" stroke="var(--ink)" strokeLinecap="round" strokeLinejoin="round">
          <path d="M96 196 L96 338" strokeWidth={5} />
          <path d="M224 196 L224 338" strokeWidth={5} />
          <g strokeWidth={2.4}>
            <path d="M70 338 l10 -16" />
            <path d="M84 338 l5 -18" />
            <path d="M100 338 l9 -15" />
            <path d="M210 338 l9 -16" />
            <path d="M226 338 l5 -18" />
            <path d="M242 338 l10 -15" />
          </g>
          <rect x="34" y="40" width="252" height="168" rx="7" fill="var(--paper)" strokeWidth={5} />
          <rect x="46" y="52" width="228" height="144" rx="4" strokeWidth={1.6} />
          <use href="#house" x="130" y="66" width="60" height="54" color="var(--red)" stroke="none" />
        </g>
        <g fill="var(--ink)" className="font-display" fontWeight={700} textAnchor="middle">
          <text x="160" y="152" fontSize="30">
            Detrich
          </text>
          <text x="160" y="182" fontSize="24" letterSpacing="0.5">
            Real Estate
          </text>
        </g>
      </svg>
      <div className="absolute left-1/2 top-[62%] -translate-x-1/2">
        {rider}
      </div>
    </div>
  );
}
