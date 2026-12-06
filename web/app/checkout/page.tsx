"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { linePrice, useCart } from "@/lib/cart";
import { getProduct, money } from "@/lib/products";
import { Bag } from "@/components/Bag";

const FREE_SHIP = 35;
const SHIPPING = 5; // demo value

const fields = [
  { id: "name", label: "Full name", type: "text", auto: "name", span: 2 },
  { id: "email", label: "Email", type: "email", auto: "email", span: 2 },
  { id: "address", label: "Street address", type: "text", auto: "street-address", span: 2 },
  { id: "city", label: "City", type: "text", auto: "address-level2", span: 1 },
  { id: "zip", label: "ZIP code", type: "text", auto: "postal-code", span: 1 },
];

export default function Checkout() {
  const { lines, subtotal, clear } = useCart();
  const router = useRouter();
  const [busy, setBusy] = useState(false);
  const ship = subtotal >= FREE_SHIP || subtotal === 0 ? 0 : SHIPPING;

  if (lines.length === 0 && !busy)
    return (
      <section className="wrap py-24 text-center">
        <h1 className="display text-6xl text-green">Your bag is empty</h1>
        <Link href="/shop" className="press mt-8 inline-block rounded-full bg-green px-7 py-4 font-bold text-oat">Shop the lineup</Link>
      </section>
    );

  return (
    <section className="wrap grid gap-10 pb-24 pt-8 lg:grid-cols-12 lg:gap-14">
      <form
        className="lg:col-span-7"
        onSubmit={(e) => {
          e.preventDefault();
          setBusy(true);
          const order = { id: `HD-${Date.now().toString(36).toUpperCase().slice(-6)}`, lines, total: subtotal + ship, ship };
          try {
            sessionStorage.setItem("huddle-last-order", JSON.stringify(order));
          } catch {}
          clear();
          router.push("/order-confirmed");
        }}
      >
        <h1 className="display text-[clamp(3rem,6vw,5rem)] text-green">Checkout</h1>
        <p className="mt-3 rounded-2xl bg-biscuit/55 px-4 py-3 text-sm font-bold">
          Demo only, which means no payment is collected and nothing ships. Feel free to use made-up details.
        </p>
        <div className="mt-8 grid grid-cols-2 gap-4">
          {fields.map((f) => (
            <label key={f.id} className={f.span === 2 ? "col-span-2" : "col-span-2 sm:col-span-1"}>
              <span className="mb-1.5 block text-sm font-bold">{f.label}</span>
              <input
                required
                name={f.id}
                type={f.type}
                autoComplete={f.auto}
                className="h-12 w-full rounded-2xl border-2 border-pine/15 bg-white px-4 outline-none transition-colors focus:border-green"
              />
            </label>
          ))}
        </div>
        <button disabled={busy} className="press mt-8 w-full rounded-full bg-green py-4 font-bold text-oat hover:bg-pine disabled:opacity-60">
          Place demo order | {money(subtotal + ship)}
        </button>
      </form>

      <aside className="lg:col-span-5">
        <div className="rounded-[28px] bg-white/60 p-6 lg:sticky lg:top-24">
          <h2 className="display text-3xl text-green">Order summary</h2>
          <ul className="mt-5 space-y-4">
            {lines.map((l) => {
              const p = getProduct(l.slug);
              if (!p) return null;
              return (
                <li key={`${l.slug}-${l.variant}-${l.subscribe}`} className="flex items-center gap-4">
                  <div className="relative grid h-16 w-14 shrink-0 place-items-center rounded-xl bg-oat">
                    <Bag product={p} className="h-14" />
                    <span className="absolute -right-2 -top-2 grid h-6 min-w-6 place-items-center rounded-full bg-green px-1 text-xs font-bold text-oat">{l.qty}</span>
                  </div>
                  <div className="flex-1 text-sm">
                    <p className="font-bold">{p.name}</p>
                    <p className="text-pine/75">
                      {p.variants.find((v) => v.id === l.variant)?.label}
                      {l.subscribe && " / Subscribe"}
                    </p>
                  </div>
                  <p className="font-bold tabular-nums">{money(linePrice(l) * l.qty)}</p>
                </li>
              );
            })}
          </ul>
          <dl className="mt-6 space-y-2 border-t border-pine/10 pt-4 text-sm">
            <div className="flex justify-between"><dt>Subtotal</dt><dd className="tabular-nums">{money(subtotal)}</dd></div>
            <div className="flex justify-between"><dt>Shipping</dt><dd className="tabular-nums">{ship ? money(ship) : "Free"}</dd></div>
            <div className="flex justify-between border-t border-pine/10 pt-3 text-lg font-bold"><dt>Total</dt><dd className="tabular-nums">{money(subtotal + ship)}</dd></div>
          </dl>
        </div>
      </aside>
    </section>
  );
}
