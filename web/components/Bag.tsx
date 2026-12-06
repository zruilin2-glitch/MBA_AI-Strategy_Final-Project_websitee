import type { Product } from "@/lib/products";

// Placeholder packaging drawn from brand colors until Task 4 packaging lands.
const fills: Record<Product["color"], { bag: string; ink: string; band: string }> = {
  sage: { bag: "var(--color-sage)", ink: "var(--color-pine)", band: "var(--color-green)" },
  biscuit: { bag: "var(--color-biscuit)", ink: "var(--color-pine)", band: "var(--color-toast)" },
  toast: { bag: "var(--color-toast)", ink: "var(--color-oat)", band: "var(--color-pine)" },
  green: { bag: "var(--color-green)", ink: "var(--color-oat)", band: "var(--color-biscuit)" },
  pine: { bag: "var(--color-pine)", ink: "var(--color-oat)", band: "var(--color-sage)" },
};

export function Bag({ product, className }: { product: Product; className?: string }) {
  const f = fills[product.color];
  return (
    <svg viewBox="0 0 200 260" className={className} role="img" aria-label={`${product.name} bag (placeholder)`}>
      {/* crimped top */}
      <path d="M36 22h128l-4 18H40z" fill={f.band} />
      <path d="M40 22 46 12l6 10 6-10 6 10 6-10 6 10 6-10 6 10 6-10 6 10 6-10 6 10 6-10 6 10 6-10 6 10 6-10 6 10" fill="none" stroke={f.band} strokeWidth="3" strokeLinejoin="round" />
      {/* pouch body */}
      <path d="M40 40h120c10 70 14 140 12 196a12 12 0 0 1-12 12H40a12 12 0 0 1-12-12c-2-56 2-126 12-196Z" fill={f.bag} />
      {/* official symbol geometry (brand/logo/huddle-symbol.svg), recolored only to the bag's ink */}
      <svg x="62" y="52" width="76" height="76" viewBox="71 34 250 250">
        <Symbol fill={f.ink} />
      </svg>
      <text x="100" y="178" textAnchor="middle" fill={f.ink} style={{ font: "700 46px var(--font-barlow)", letterSpacing: "0.02em" }}>
        {product.number}
      </text>
      <text x="100" y="210" textAnchor="middle" fill={f.ink} style={{ font: "700 17px var(--font-barlow)", letterSpacing: "0.12em", textTransform: "uppercase" }}>
        {product.name}
      </text>
      <rect x="54" y="222" width="92" height="3" rx="1.5" fill={f.band} />
    </svg>
  );
}

/* Exact paths from brand/logo/huddle-symbol.svg (viewBox 71 34 250 250). */
export function Symbol({ fill = "currentColor" }: { fill?: string }) {
  return (
    <g fill={fill}>
      <path d="M200 150 C242 150 272 190 272 218 C272 244 246 250 200 250 C154 250 128 244 128 218 C128 190 158 150 200 150 Z" />
      <circle cx="116" cy="146" r="24" />
      <ellipse cx="94" cy="152" rx="9" ry="18" transform="rotate(18 94 152)" />
      <ellipse cx="138" cy="152" rx="9" ry="18" transform="rotate(-18 138 152)" />
      <circle cx="166" cy="96" r="28" />
      <circle cx="232" cy="104" r="20" />
      <circle cx="284" cy="148" r="23" />
      <path d="M264 140 L266 112 L284 128 Z" />
      <path d="M284 128 L302 112 L304 140 Z" />
    </g>
  );
}
