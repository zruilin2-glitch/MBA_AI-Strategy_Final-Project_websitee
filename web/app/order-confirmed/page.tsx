"use client";

import Link from "next/link";
import { useState, useSyncExternalStore } from "react";
import type { CartLine } from "@/lib/cart";
import { CREWS, FAMILY_APP_URL, familyAppLink, loadFamily, parseFamily } from "@/lib/family";
import { CREW_LABEL, getProduct, money, type Crew } from "@/lib/products";
import { Symbol } from "@/components/Bag";

type Order = { id: string; lines: CartLine[]; total: number };

const read = () => {
  try {
    return sessionStorage.getItem("huddle-last-order");
  } catch {
    return null;
  }
};

// Hands the family picked here (pre-filled from the chat) to the HUDDLE Family app.
function SaveFamily({ order }: { order: Order | null }) {
  const saved = useSyncExternalStore(() => () => {}, loadFamily, () => null);
  const [picked, setPicked] = useState<Crew[] | null>(null);
  const family = picked ?? parseFamily(saved);
  const toggle = (c: Crew) => setPicked(CREWS.filter((x) => (x === c ? !family.includes(x) : family.includes(x))));

  return (
    <div className="mt-12 w-full max-w-xl rounded-[28px] bg-white p-6 text-left shadow-[0_2px_10px_rgb(30_59_39/0.08)] md:p-8">
      <h2 className="display text-4xl text-green">Save your family to HUDDLE Family</h2>
      <p className="mt-2 text-pine/75">Keep check-ins and vet visits in one place, and reorder when the bag runs low.</p>
      <div className="mt-5 flex flex-wrap gap-2" role="group" aria-label="Who's at home">
        {CREWS.map((c) => (
          <button
            key={c}
            onClick={() => toggle(c)}
            aria-pressed={family.includes(c)}
            className={`press rounded-full px-4 py-2 text-sm font-bold ${family.includes(c) ? "bg-green text-oat" : "bg-pine/5 text-pine hover:bg-pine/10"}`}
          >
            {CREW_LABEL[c]}
          </button>
        ))}
      </div>
      {family.length ? (
        <a href={familyAppLink(family, order ?? undefined)} className="press mt-6 inline-block rounded-full bg-green px-7 py-4 font-bold text-oat hover:bg-pine">
          Open HUDDLE Family
        </a>
      ) : (
        <p className="mt-6 text-sm font-bold text-pine/75">Pick who&apos;s at home to continue.</p>
      )}
    </div>
  );
}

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
      {FAMILY_APP_URL && <SaveFamily order={order} />}
      <p className="mt-6 max-w-[48ch] text-pine/70">This was a demo checkout. No payment was taken and nothing will ship.</p>
      <Link href="/" className="press mt-10 rounded-full bg-green px-7 py-4 font-bold text-oat hover:bg-pine">Back to home</Link>
    </section>
  );
}
