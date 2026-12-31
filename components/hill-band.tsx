type Tree = [x: number, y: number, width: number, height: number];

const FIRS: Tree[] = [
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
/** They stand where the deer would be. */
const MORE_FIRS: Tree[] = [
  [810, 22, 38, 50],
  [880, 26, 35, 46],
  [940, 10, 47, 62],
];

/** From their logo: the black hill with its white road, firs along the top, and the deer. `plain`: without the deer. */
export const HillBand = ({ plain }: { plain?: boolean }) => (
  <svg data-hill viewBox="0 0 1200 130" preserveAspectRatio="xMidYMax meet" className="block h-auto w-full" aria-hidden="true">
    <g fill="currentColor">
      {(plain ? [...FIRS, ...MORE_FIRS] : FIRS).map(([x, y, width, height]) => (
        <use key={x} href="#fir" x={x} y={y} width={width} height={height} />
      ))}
      {!plain && <use href="#deer" x={826} y={0} width={140} height={75} />}
      <path d="M-10 74 C 180 64, 380 72, 600 68 S 980 62, 1210 70 L1210 130 L-10 130 Z" />
    </g>
    <g fill="none" stroke="var(--paper)" strokeLinecap="round">
      <path d="M-10 112 C 240 92, 460 120, 700 100 S 1050 88, 1210 100" strokeWidth={3.2} />
      <path d="M-10 120 C 250 101, 470 128, 710 108 S 1060 97, 1210 108" strokeWidth={1.6} opacity={0.8} />
    </g>
  </svg>
);
