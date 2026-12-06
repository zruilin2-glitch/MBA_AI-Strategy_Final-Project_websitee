"use client";

import { useMemo, useState } from "react";
import { CREW_LABEL, fromPrice, products, type Crew } from "@/lib/products";
import { ProductCard } from "@/components/ui";
import { ChevronIcon } from "@/components/icons";

type Sort = "featured" | "price-asc" | "price-desc";
const filters: (Crew | "all")[] = ["all", "kid", "dog", "cat"];

export function ShopGrid() {
  const [who, setWho] = useState<Crew | "all">("all");
  const [sort, setSort] = useState<Sort>("featured");

  const list = useMemo(() => {
    const l = products.filter((p) => who === "all" || p.crew.includes(who));
    return l.sort((a, b) =>
      sort === "price-asc" ? fromPrice(a) - fromPrice(b) : sort === "price-desc" ? fromPrice(b) - fromPrice(a) : a.featured - b.featured,
    );
  }, [who, sort]);

  return (
    <>
      <div className="sticky top-16 z-30 -mx-5 mt-8 flex flex-wrap items-center justify-between gap-3 border-y border-pine/10 bg-oat/95 px-5 py-3 backdrop-blur-sm md:top-[72px] md:-mx-8 md:px-8 lg:-mx-10 lg:px-10">
        <div className="flex flex-wrap gap-2" role="group" aria-label="Filter by family member">
          {filters.map((f) => (
            <button
              key={f}
              onClick={() => setWho(f)}
              aria-pressed={who === f}
              className={`press rounded-full px-4 py-2 text-sm font-bold ${who === f ? "bg-green text-oat" : "bg-pine/5 text-pine hover:bg-pine/10"}`}
            >
              {f === "all" ? "All" : `For ${CREW_LABEL[f].toLowerCase()}`}
            </button>
          ))}
        </div>
        <label className="relative flex items-center gap-2 text-sm font-bold">
          <span className="text-pine/75">Sort by</span>
          <select
            value={sort}
            onChange={(e) => setSort(e.target.value as Sort)}
            className="cursor-pointer appearance-none rounded-full bg-pine/5 py-2 pl-4 pr-9 font-bold outline-none hover:bg-pine/10 focus-visible:ring-2 focus-visible:ring-green"
          >
            <option value="featured">Featured</option>
            <option value="price-asc">Price, low to high</option>
            <option value="price-desc">Price, high to low</option>
          </select>
          <ChevronIcon width={16} className="pointer-events-none absolute right-3" />
        </label>
      </div>
      <p className="mt-6 text-sm text-pine/75" aria-live="polite">
        {list.length} {list.length === 1 ? "product" : "products"} | Demo pricing
      </p>
      <div className="mt-6 grid gap-x-5 gap-y-12 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        {list.map((p, i) => (
          <ProductCard key={p.slug} p={p} i={i % 4} />
        ))}
      </div>
    </>
  );
}
