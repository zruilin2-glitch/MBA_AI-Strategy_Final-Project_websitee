"use client";

import { useEffect, useRef, useState } from "react";
import { products } from "@/lib/products";
import { ProductCard } from "./ui";
import { ArrowIcon } from "./icons";

export function Lineup() {
  const track = useRef<HTMLDivElement>(null);
  const [idx, setIdx] = useState(0);
  const total = products.length;

  useEffect(() => {
    const el = track.current;
    if (!el) return;
    const on = () => {
      const card = el.firstElementChild as HTMLElement | null;
      if (!card) return;
      const step = card.offsetWidth + 20;
      setIdx(Math.min(total - 1, Math.round(el.scrollLeft / step)));
    };
    el.addEventListener("scroll", on, { passive: true });
    return () => el.removeEventListener("scroll", on);
  }, [total]);

  const go = (d: number) => {
    const el = track.current;
    const card = el?.firstElementChild as HTMLElement | null;
    if (el && card) el.scrollBy({ left: d * (card.offsetWidth + 20), behavior: "smooth" });
  };

  return (
    <div>
      <div
        ref={track}
        className="no-scrollbar -mx-5 flex snap-x snap-mandatory gap-5 overflow-x-auto scroll-px-5 px-5 pb-2 md:-mx-8 md:scroll-px-8 md:px-8 lg:-mx-10 lg:scroll-px-10 lg:px-10"
        aria-label="Product lineup"
      >
        {[...products].sort((a, b) => a.featured - b.featured).map((p, i) => (
          <div key={p.slug} className="w-[78%] shrink-0 snap-start sm:w-[46%] lg:w-[calc((100%-60px)/3.4)]">
            <ProductCard p={p} i={i} />
          </div>
        ))}
      </div>
      <div className="mt-6 flex items-center justify-end gap-3">
        <p className="mr-2 text-sm font-bold tabular-nums" aria-live="polite">
          {String(idx + 1).padStart(2, "0")} <span className="text-pine/75">/ {String(total).padStart(2, "0")}</span>
        </p>
        <button onClick={() => go(-1)} disabled={idx === 0} className="press grid h-11 w-11 place-items-center rounded-full border-2 border-green text-green hover:bg-green hover:text-oat disabled:opacity-30" aria-label="Previous products">
          <ArrowIcon className="rotate-180" />
        </button>
        <button onClick={() => go(1)} disabled={idx >= total - 1} className="press grid h-11 w-11 place-items-center rounded-full border-2 border-green text-green hover:bg-green hover:text-oat disabled:opacity-30" aria-label="Next products">
          <ArrowIcon />
        </button>
      </div>
    </div>
  );
}
