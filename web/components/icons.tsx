type P = React.SVGProps<SVGSVGElement>;

const base = {
  width: 20,
  height: 20,
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 2,
  strokeLinecap: "round" as const,
  strokeLinejoin: "round" as const,
  "aria-hidden": true,
};

export const CartIcon = (p: P) => (
  <svg {...base} {...p}>
    <path d="M2.5 3.5h2.6l2.3 11.2a1.5 1.5 0 0 0 1.5 1.2h8.4a1.5 1.5 0 0 0 1.5-1.2L20.5 7.5H6" />
    <circle cx="9.5" cy="20" r="1.3" />
    <circle cx="17" cy="20" r="1.3" />
  </svg>
);
export const CloseIcon = (p: P) => (
  <svg {...base} {...p}>
    <path d="M6 6l12 12M18 6 6 18" />
  </svg>
);
export const ArrowIcon = (p: P) => (
  <svg {...base} {...p}>
    <path d="M5 12h14M13 6l6 6-6 6" />
  </svg>
);
export const CheckIcon = (p: P) => (
  <svg {...base} {...p}>
    <path d="M5 12.5 10 17 19 7" />
  </svg>
);
export const MinusIcon = (p: P) => (
  <svg {...base} {...p}>
    <path d="M6 12h12" />
  </svg>
);
export const PlusIcon = (p: P) => (
  <svg {...base} {...p}>
    <path d="M12 6v12M6 12h12" />
  </svg>
);
export const ChatIcon = (p: P) => (
  <svg {...base} {...p}>
    <path d="M5 18.5V6.5A2.5 2.5 0 0 1 7.5 4h9A2.5 2.5 0 0 1 19 6.5v7a2.5 2.5 0 0 1-2.5 2.5H9l-4 2.5Z" />
  </svg>
);
export const SendIcon = (p: P) => (
  <svg {...base} {...p}>
    <path d="M5 12h13M13 6l6 6-6 6" />
  </svg>
);
export const ChevronIcon = (p: P) => (
  <svg {...base} {...p}>
    <path d="m6 9 6 6 6-6" />
  </svg>
);
export const NoIcon = (p: P) => (
  <svg {...base} {...p}>
    <circle cx="12" cy="12" r="8.5" />
    <path d="M6 18 18 6" />
  </svg>
);

/* Full logo paw (exact brand/logo/huddle-symbol.svg geometry) with one member's pad highlighted. */
export function CrewGlyph({ who, className }: { who: "you" | "kid" | "dog" | "cat"; className?: string }) {
  const on = "var(--color-green)";
  const off = "rgb(168 188 156 / 0.45)"; // sage at 45%
  const c = (w: typeof who) => (w === who ? on : off);
  return (
    <svg viewBox="71 34 250 250" className={className} aria-hidden>
      <path fill={off} d="M200 150 C242 150 272 190 272 218 C272 244 246 250 200 250 C154 250 128 244 128 218 C128 190 158 150 200 150 Z" />
      <g fill={c("dog")}>
        <circle cx="116" cy="146" r="24" />
        <ellipse cx="94" cy="152" rx="9" ry="18" transform="rotate(18 94 152)" />
        <ellipse cx="138" cy="152" rx="9" ry="18" transform="rotate(-18 138 152)" />
      </g>
      <circle fill={c("you")} cx="166" cy="96" r="28" />
      <circle fill={c("kid")} cx="232" cy="104" r="20" />
      <g fill={c("cat")}>
        <circle cx="284" cy="148" r="23" />
        <path d="M264 140 L266 112 L284 128 Z" />
        <path d="M284 128 L302 112 L304 140 Z" />
      </g>
    </svg>
  );
}
