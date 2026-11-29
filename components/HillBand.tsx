// The site's recurring band, taken from their logo: a black hill with a white
// road running through it, a treeline on top, and their deer leaping across.
// Decoration only.

const FIRS: [x: number, y: number, w: number, h: number][] = [
  [40, 14, 44, 58],
  [100, 4, 51, 68],
  [165, 26, 35, 46],
  [225, 10, 47, 62],
  [300, 18, 40, 54],
  [368, 2, 52, 70],
  [445, 24, 36, 48],
  [510, 8, 48, 64],
  [590, 20, 39, 52],
  [660, 6, 50, 66],
  [740, 14, 44, 58],
  [1015, 18, 40, 54],
  [1085, 2, 52, 70],
  [1160, 24, 36, 48],
];
// Where the deer leaps; filled with trees when the deer is left out.
const DEER_GAP_FIRS: typeof FIRS = [
  [810, 22, 38, 50],
  [880, 26, 35, 46],
  [940, 10, 47, 62],
];

export default function HillBand({ className = "", deer = true }: { className?: string; deer?: boolean }) {
  return (
    <div className={`text-ink ${className}`} aria-hidden="true">
      <svg viewBox="0 0 1200 130" preserveAspectRatio="xMidYMax meet" className="block h-auto w-full">
        <g fill="currentColor">
          {(deer ? FIRS : [...FIRS, ...DEER_GAP_FIRS]).map(([x, y, w, h]) => (
            <use key={x} href="#fir" x={x} y={y} width={w} height={h} />
          ))}
          {deer ? <use href="#deer" x={826} y={0} width={140} height={75} /> : null}
          <path d="M-10 74 C 180 64, 380 72, 600 68 S 980 62, 1210 70 L1210 130 L-10 130 Z" />
        </g>
        <g fill="none" stroke="var(--paper)" strokeLinecap="round">
          <path d="M-10 112 C 240 92, 460 120, 700 100 S 1050 88, 1210 100" strokeWidth={3.2} />
          <path d="M-10 120 C 250 101, 470 128, 710 108 S 1060 97, 1210 108" strokeWidth={1.6} opacity={0.8} />
        </g>
      </svg>
    </div>
  );
}
