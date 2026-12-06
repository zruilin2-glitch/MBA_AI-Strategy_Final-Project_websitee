"use client";

import Link from "next/link";
import { useState } from "react";
import { useCart } from "@/lib/cart";
import { CREW_LABEL, fromPrice, money, type Product } from "@/lib/products";
import { Bag } from "./Bag";
import { openChat } from "./chat-bus";
import { CheckIcon, PlusIcon } from "./icons";

export function AskButton({ prompt, children, className }: { prompt?: string; children: React.ReactNode; className?: string }) {
  return (
    <button onClick={() => openChat(prompt)} className={className}>
      {children}
    </button>
  );
}

export function SectionHead({ n, title, sub, light }: { n: string; title: React.ReactNode; sub?: string; light?: boolean }) {
  return (
    <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between" data-reveal>
      <h2 className={`display text-[clamp(2.75rem,6vw,5.5rem)] ${light ? "text-oat" : "text-green"}`}>
        <span className={`mr-3 align-top text-[0.45em] ${light ? "text-biscuit" : "text-toast"}`}>{n}</span>
        {title}
      </h2>
      {sub && <p className={`max-w-sm text-[17px] md:pb-2 ${light ? "text-oat/80" : "text-pine/75"}`}>{sub}</p>}
    </div>
  );
}

export function CrewChips({ crew, light }: { crew: Product["crew"]; light?: boolean }) {
  return (
    <ul className="flex flex-wrap gap-1.5" aria-label="Who can share">
      {crew.map((c) => (
        <li key={c} className={`rounded-full px-2.5 py-0.5 text-xs font-bold ${light ? "bg-oat/15 text-oat" : "bg-sage/45 text-pine"}`}>
          {CREW_LABEL[c]}
        </li>
      ))}
    </ul>
  );
}

const tile: Record<Product["color"], string> = {
  sage: "bg-sage/35",
  biscuit: "bg-biscuit/45",
  toast: "bg-toast/20",
  green: "bg-green/15",
  pine: "bg-pine/12",
};

export function ProductCard({ p, i = 0 }: { p: Product; i?: number }) {
  const { add } = useCart();
  const [added, setAdded] = useState(false);
  const v = p.variants[0];
  return (
    <article className="group flex h-full flex-col" data-reveal style={{ "--i": i } as React.CSSProperties}>
      <Link href={`/shop/${p.slug}`} className={`relative grid aspect-[4/5] place-items-center overflow-hidden rounded-[28px] ${tile[p.color]}`}>
        <Bag product={p} className="h-[72%] transition-transform duration-500 ease-[var(--ease-out)] group-hover:-translate-y-2 group-hover:-rotate-2" />
        <span className="absolute left-4 top-4 rounded-full bg-oat px-3 py-1 text-xs font-bold">{p.variants.length > 1 ? `${p.variants.length} sizes` : v.label}</span>
      </Link>
      <div className="flex flex-1 flex-col gap-2 px-1 pt-4">
        <div className="flex items-baseline justify-between gap-3">
          <h3 className="display text-[28px] text-green">
            <Link href={`/shop/${p.slug}`} className="hover:underline decoration-2 underline-offset-4">{p.name}</Link>
          </h3>
          <p className="font-bold tabular-nums text-toast">{p.variants.length > 1 ? `from ${money(fromPrice(p))}` : money(v.price)}</p>
        </div>
        <p className="text-[15px] text-pine/75">{p.tagline}</p>
        <div className="mt-auto flex items-center justify-between gap-3 pt-2">
          <CrewChips crew={p.crew} />
          <button
            onClick={() => {
              add({ slug: p.slug, variant: v.id, subscribe: false });
              setAdded(true);
              setTimeout(() => setAdded(false), 1600);
            }}
            className={`press grid h-10 w-10 shrink-0 place-items-center rounded-full ${added ? "bg-sage text-pine" : "bg-green text-oat hover:bg-pine"}`}
            aria-label={`Add ${p.name} ${v.label} to cart`}
          >
            {added ? <CheckIcon width={18} /> : <PlusIcon width={18} />}
          </button>
        </div>
      </div>
    </article>
  );
}
