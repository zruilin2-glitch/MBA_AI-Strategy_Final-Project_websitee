"use client";

import Link from "next/link";
import { useSyncExternalStore } from "react";
import type { CartLine } from "@/lib/cart";
import { getProduct, money } from "@/lib/products";
import { Symbol } from "@/components/Bag";

type Order = { id: string; lines: CartLine[]; total: number };

const read = () => {
  try {
    return sessionStorage.getItem("huddle-last-order");
  } catch {
    return null;
  }
};

export default function OrderConfirmed() {
  const raw = useSyncExternalStore(() => () => {}, read, () => null);
  const order: Order | null = raw ? JSON.parse(raw) : null;

  return (
    <section className="wrap flex flex-col items-center py-20 text-center md:py-28">
      <svg viewBox="71 34 250 250" className="h-28 w-28" aria-hidden>
        <Symbol fill="var(--color-green)" />
      </svg>
      <h1 className="display mt-6 text-[clamp(3.25rem,8vw,7rem)] text-green">The family&apos;s covered.</h1>
      {order ? (
        <>
          <p className="mt-4 text-lg text-pine/80">
            Demo order <b className="tabular-nums">{order.id}</b> | {money(order.total)}
          </p>
          <ul className="mt-6 flex flex-wrap justify-center gap-2">
            {order.lines.map((l) => (
              <li key={`${l.slug}-${l.variant}-${l.subscribe}`} className="rounded-full bg-sage/45 px-3 py-1 text-sm font-bold">
                {l.qty} × {getProduct(l.slug)?.name}
              </li>
            ))}
          </ul>
        </>
      ) : (
        <p className="mt-4 text-lg text-pine/80">No recent order found.</p>
      )}
      <p className="mt-6 max-w-[48ch] text-pine/70">This was a demo checkout. No payment was taken and nothing will ship.</p>
      <Link href="/" className="press mt-10 rounded-full bg-green px-7 py-4 font-bold text-oat hover:bg-pine">Back to home</Link>
    </section>
  );
}
