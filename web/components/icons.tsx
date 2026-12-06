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

export const BagIcon = (p: P) => (
  <svg {...base} {...p}>
    <path d="M6 7h12l-1 13H7L6 7Z" />
    <path d="M9 7a3 3 0 0 1 6 0" />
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

/* The four pads from the logo, used as crew glyphs. Filled, logo geometry. */
export function CrewGlyph({ who, className }: { who: "you" | "kid" | "dog" | "cat"; className?: string }) {
  return (
    <svg viewBox="0 0 60 60" className={className} aria-hidden fill="currentColor">
      {who === "you" && <circle cx="30" cy="32" r="22" />}
      {who === "kid" && <circle cx="30" cy="36" r="14" />}
      {who === "dog" && (
        <>
          <circle cx="30" cy="34" r="17" />
          <ellipse cx="12" cy="38" rx="6.5" ry="13" transform="rotate(18 12 38)" />
          <ellipse cx="48" cy="38" rx="6.5" ry="13" transform="rotate(-18 48 38)" />
        </>
      )}
      {who === "cat" && (
        <>
          <circle cx="30" cy="36" r="17" />
          <path d="M14 30 L15.5 9 L29 21 Z" />
          <path d="M31 21 L44.5 9 L46 30 Z" />
        </>
      )}
    </svg>
  );
}
