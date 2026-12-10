import Image from "next/image";
import type { Product } from "@/lib/products";

// Product photo (first entry of product.photos). Size and fit come from className.
export function Bag({ product, className = "", sizes = "96px" }: { product: Product; className?: string; sizes?: string }) {
  const ph = product.photos[0];
  return <Image src={ph.src} alt={ph.alt} width={1400} height={1400} sizes={sizes} className={`object-cover ${className}`} />;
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
