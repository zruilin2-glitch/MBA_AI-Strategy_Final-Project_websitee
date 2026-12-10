"use client";

import Link from "next/link";
import { useEffect, useRef } from "react";
import { linePrice, useCart } from "@/lib/cart";
import { getProduct, money } from "@/lib/products";
import { Bag } from "./Bag";
import { CloseIcon, MinusIcon, PlusIcon } from "./icons";

const FREE_SHIP = 35;

export function CartDrawer() {
  const { lines, open, setOpen, setQty, subtotal } = useCart();
  const panel = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;
    const prev = document.activeElement as HTMLElement | null;
    panel.current?.focus();
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
      prev?.focus();
    };
  }, [open, setOpen]);

  const left = Math.max(0, FREE_SHIP - subtotal);

  return (
    <div className={`fixed inset-0 z-50 ${open ? "" : "pointer-events-none"}`} aria-hidden={!open}>
      <div
        onClick={() => setOpen(false)}
        className={`absolute inset-0 bg-pine/40 transition-opacity duration-300 ${open ? "opacity-100" : "opacity-0"}`}
      />
      <div
        ref={panel}
        tabIndex={-1}
        role="dialog"
        aria-modal="true"
        aria-label="Your cart"
        inert={!open}
        className={`absolute right-0 top-0 flex h-full w-full max-w-[440px] flex-col bg-oat outline-none transition-[transform,box-shadow] duration-[420ms] ease-[var(--ease-drawer)] ${
          open ? "translate-x-0 shadow-[-12px_0_40px_rgb(30_59_39/0.18)]" : "translate-x-full shadow-none"
        }`}
      >
        <div className="flex items-center justify-between border-b border-pine/10 px-6 py-5">
          <h2 className="display text-3xl text-green">Your family bag</h2>
          <button onClick={() => setOpen(false)} className="press grid h-10 w-10 place-items-center rounded-full hover:bg-pine/5" aria-label="Close cart">
            <CloseIcon />
          </button>
        </div>

        <div className="px-6 pt-4">
          <p className="text-sm">
            {left > 0 ? (
              <>
                <b>{money(left)}</b> away from free shipping
              </>
            ) : (
              <b>Free shipping unlocked.</b>
            )}
          </p>
          <div className="mt-2 h-2 overflow-hidden rounded-full bg-pine/10">
            <div className="h-full rounded-full bg-green transition-[width] duration-500 ease-[var(--ease-out)]" style={{ width: `${Math.min(100, (subtotal / FREE_SHIP) * 100)}%` }} />
          </div>
        </div>

        <ul className="flex-1 space-y-4 overflow-y-auto px-6 py-5">
          {lines.length === 0 && (
            <li className="rounded-3xl border-2 border-dashed border-pine/15 p-8 text-center">
              <p className="display text-2xl text-green">Empty bench.</p>
              <p className="mt-2 text-sm text-pine/75">Pick a flavor or ask Huddle AI who it&apos;s for.</p>
              <Link href="/shop" onClick={() => setOpen(false)} className="press mt-5 inline-block rounded-full bg-green px-5 py-2.5 text-sm font-bold text-oat">
                Shop the lineup
              </Link>
            </li>
          )}
          {lines.map((l, i) => {
            const p = getProduct(l.slug);
            if (!p) return null;
            const v = p.variants.find((x) => x.id === l.variant);
            return (
              <li key={`${l.slug}-${l.variant}-${l.subscribe}`} className="flex gap-4 rounded-3xl bg-white/60 p-3">
                <div className="h-24 w-20 shrink-0 overflow-hidden rounded-2xl bg-oat">
                  <Bag product={p} className="h-full w-full" />
                </div>
                <div className="flex min-w-0 flex-1 flex-col">
                  <div className="flex justify-between gap-2">
                    <p className="font-bold">{p.name}</p>
                    <p className="font-bold tabular-nums">{money(linePrice(l) * l.qty)}</p>
                  </div>
                  <p className="text-sm text-pine/70">
                    {v?.label}
                    {l.subscribe && " / Subscribe & save"}
                  </p>
                  <div className="mt-auto flex items-center gap-1 pt-2">
                    <button onClick={() => setQty(i, l.qty - 1)} className="press grid h-8 w-8 place-items-center rounded-full border border-pine/20 hover:bg-pine/5" aria-label={`Remove one ${p.name}`}>
                      <MinusIcon width={16} />
                    </button>
                    <span className="w-8 text-center tabular-nums" aria-live="polite">{l.qty}</span>
                    <button onClick={() => setQty(i, l.qty + 1)} className="press grid h-8 w-8 place-items-center rounded-full border border-pine/20 hover:bg-pine/5" aria-label={`Add one ${p.name}`}>
                      <PlusIcon width={16} />
                    </button>
                  </div>
                </div>
              </li>
            );
          })}
        </ul>

        {lines.length > 0 && (
          <div className="border-t border-pine/10 px-6 pb-6 pt-4">
            <div className="flex justify-between text-lg font-bold">
              <span>Subtotal</span>
              <span className="tabular-nums">{money(subtotal)}</span>
            </div>
            <p className="mt-1 text-xs text-pine/75">Demo pricing. Taxes and shipping at checkout.</p>
            <Link
              href="/checkout"
              onClick={() => setOpen(false)}
              className="press mt-4 block rounded-full bg-green py-4 text-center font-bold text-oat hover:bg-pine"
            >
              Checkout
            </Link>
          </div>
        )}
      </div>
    </div>
  );
}
