// Signature moment: the four pads (dog, you, kid, cat) huddle around the shared bag.
// Final frame is exactly brand/logo/huddle-symbol.svg; only the entrance is animated.
const pad = (i: number, dx: number, dy: number) =>
  ({ "--i": i, "--dx": `${dx}px`, "--dy": `${dy}px` }) as React.CSSProperties;

const label = { font: "700 15px var(--font-barlow)", letterSpacing: "0.14em" } as const;

export function HeroPaw() {
  return (
    <svg viewBox="20 0 360 300" className="h-full w-full" role="img" aria-label="Four paw pads, a dog, an adult, a kid, and a cat, gathering around one bag">
      <g className="ring" style={{ transformOrigin: "200px 170px" }} fill="none" stroke="var(--color-biscuit)" strokeOpacity="0.45" strokeWidth="1.5" strokeDasharray="4 8">
        <circle cx="200" cy="168" r="128" />
        <circle cx="200" cy="168" r="96" strokeOpacity="0.25" />
      </g>
      <g fill="var(--color-oat)">
        <path className="palm" d="M200 150 C242 150 272 190 272 218 C272 244 246 250 200 250 C154 250 128 244 128 218 C128 190 158 150 200 150 Z" />
        <g className="pad" style={pad(0, -120, 40)}>
          <circle cx="116" cy="146" r="24" />
          <ellipse cx="94" cy="152" rx="9" ry="18" transform="rotate(18 94 152)" />
          <ellipse cx="138" cy="152" rx="9" ry="18" transform="rotate(-18 138 152)" />
        </g>
        <g className="pad" style={pad(1, -40, -110)}>
          <circle cx="166" cy="96" r="28" />
        </g>
        <g className="pad" style={pad(2, 60, -110)}>
          <circle cx="232" cy="104" r="20" />
        </g>
        <g className="pad" style={pad(3, 120, 30)}>
          <circle cx="284" cy="148" r="23" />
          <path d="M264 140 L266 112 L284 128 Z" />
          <path d="M284 128 L302 112 L304 140 Z" />
        </g>
      </g>
      <g fill="var(--color-biscuit)" style={label} className="ring">
        <text x="66" y="196" textAnchor="middle">DOG</text>
        <text x="166" y="50" textAnchor="middle">YOU</text>
        <text x="236" y="70" textAnchor="middle">KID</text>
        <text x="330" y="196" textAnchor="middle">CAT</text>
        <text x="200" y="285" textAnchor="middle" fill="var(--color-sage)">THE BAG</text>
      </g>
    </svg>
  );
}
