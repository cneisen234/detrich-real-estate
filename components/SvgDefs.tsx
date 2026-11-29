// The site's shared drawings, defined once and reused with <use href="#...">.
// - #ink: a light hand-drawn edge (the "greyed chalk" border Chris liked on the sign)
// - #fir, #house: solid silhouettes; #deer: the leaping deer from their logo
export default function SvgDefs() {
  return (
    <svg width="0" height="0" style={{ position: "absolute" }} aria-hidden="true" focusable="false">
      <defs>
        <filter id="ink" x="-12%" y="-12%" width="124%" height="124%">
          <feTurbulence type="fractalNoise" baseFrequency="0.02" numOctaves={2} seed={7} result="n" />
          <feDisplacementMap in="SourceGraphic" in2="n" scale={3.3} result="d" />
          <feTurbulence type="fractalNoise" baseFrequency="0.82" numOctaves={2} seed={3} result="g" />
          <feColorMatrix in="g" type="matrix" values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 -0.6 1" result="m" />
          <feComposite in="d" in2="m" operator="in" />
        </filter>

        <symbol id="fir" viewBox="0 0 48 64">
          <path
            fill="currentColor"
            d="M24 2 L31 17 L27 17 L35 30 L30 30 L40 44 L27 44 L27 58 L21 58 L21 44 L8 44 L18 30 L13 30 L17 17 L13 17 Z"
          />
        </symbol>

        <symbol id="house" viewBox="0 0 64 58">
          <path fill="currentColor" d="M32 6 L59 29 L53 29 L53 52 L38 52 L38 38 L26 38 L26 52 L11 52 L11 29 L5 29 Z" />
          <path fill="currentColor" d="M45 17 L45 9 L51 9 L51 23 Z" />
        </symbol>

        <symbol id="deer" viewBox="0 0 112 60">
          <path
            fill="currentColor"
            d="M104 20 L97 13 L94 8 L92 13 L88 17 C 84 22, 82 25, 79 27 C 68 27, 54 27, 44 29 L38 21 L35 23 L39 31 C 37 34, 33 38, 26 43 L13 51 L12 54 L16 54 L28 47 C 33 44, 38 42, 44 41 C 52 42, 62 42, 70 40 L86 45 L101 50 L102 53 L98 53 L85 48 L72 44 C 76 40, 80 34, 85 29 C 89 26, 94 24, 99 23 Z"
          />
          <path fill="none" stroke="currentColor" strokeWidth={1.6} strokeLinecap="round" d="M95 12 L98 4 M97 8 L101 6" />
        </symbol>
      </defs>
    </svg>
  );
}
