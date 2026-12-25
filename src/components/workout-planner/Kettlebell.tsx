// The legs flare out at the bottom, following the curve of the body
const HANDLE =
  'M69 267C89 238 102 210 100 172C96 132 87 100 97 66C106 32 128 12 162 12H238C272 12 294 32 303 66C313 100 304 132 300 172C298 210 311 238 331 267Z';
const HANDLE_OPENING =
  'M118 236C140 214 146 194 143 162C140 130 124 108 132 78C137 58 148 50 166 50H234C252 50 263 58 268 78C276 108 260 130 257 162C254 194 260 214 282 236Z';
const BODY = 'M142 508A160 160 0 1 1 258 508Q200 513 142 508Z';

/** Cast iron, seen from the front. Its colours are set in `TimerCover.module.css`. */
export function Kettlebell({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 400 516" aria-hidden="true" className={className}>
      <defs>
        {/* Shared by both shapes, so the light falls across the whole bell */}
        <radialGradient
          id="bell-iron"
          gradientUnits="userSpaceOnUse"
          cx="110"
          cy="130"
          r="430"
        >
          <stop stopColor="var(--iron-light)" />
          <stop offset="0.45" stopColor="var(--iron)" />
          <stop offset="1" stopColor="var(--iron-dark)" />
        </radialGradient>
        <linearGradient id="bell-rim" x1="0" y1="0" x2="0.6" y2="0.5">
          <stop stopColor="#fff" stopOpacity="0.35" />
          <stop offset="1" stopColor="#fff" stopOpacity="0" />
        </linearGradient>
      </defs>
      <path
        d={HANDLE + HANDLE_OPENING}
        fill="url(#bell-iron)"
        fillRule="evenodd"
        stroke="url(#bell-rim)"
        strokeWidth="1.5"
      />
      <path d={BODY} fill="url(#bell-iron)" />
    </svg>
  );
}
