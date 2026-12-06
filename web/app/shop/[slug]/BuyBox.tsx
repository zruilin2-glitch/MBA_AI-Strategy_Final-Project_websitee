"use client";

import { useState } from "react";
import { useCart } from "@/lib/cart";
import { getProduct, money, SUBSCRIBE_DISCOUNT } from "@/lib/products";
import { CrewChips } from "@/components/ui";
import { openChat } from "@/components/chat-bus";
import { CheckIcon, MinusIcon, PlusIcon } from "@/components/icons";

export function BuyBox({ slug }: { slug: string }) {
  const p = getProduct(slug)!;
  const { add } = useCart();
  const [variant, setVariant] = useState(p.variants[0].id);
  const [subscribe, setSubscribe] = useState(false);
  const [qty, setQty] = useState(1);
  const [added, setAdded] = useState(false);
  const v = p.variants.find((x) => x.id === variant)!;
  const unit = subscribe ? Math.round(v.price * (1 - SUBSCRIBE_DISCOUNT) * 100) / 100 : v.price;

  return (
    <div className="mt-8 space-y-6">
      <div>
        <p className="mb-2 text-sm font-bold text-pine/75">Who can share</p>
        <CrewChips crew={p.crew} />
      </div>

      {p.variants.length > 1 && (
        <fieldset>
          <legend className="mb-2 text-sm font-bold text-pine/75">Size</legend>
          <div className="grid grid-cols-2 gap-2">
            {p.variants.map((x) => (
              <label
                key={x.id}
                className={`press flex cursor-pointer flex-col rounded-2xl border-2 px-4 py-3 has-[:focus-visible]:ring-2 has-[:focus-visible]:ring-green ${
                  variant === x.id ? "border-green bg-green/5" : "border-pine/15 hover:border-pine/30"
                }`}
              >
                <input type="radio" name="variant" value={x.id} checked={variant === x.id} onChange={() => setVariant(x.id)} className="sr-only" />
                <span className="font-bold">{x.label}</span>
                <span className="text-sm tabular-nums text-pine/70">{money(x.price)}</span>
              </label>
            ))}
          </div>
        </fieldset>
      )}

      {p.subscribable && (
        <fieldset>
          <legend className="mb-2 text-sm font-bold text-pine/75">Purchase</legend>
          <div className="space-y-2">
            {[
              { val: false, t: "One-time purchase", d: money(v.price) },
              { val: true, t: `Subscribe & save ${SUBSCRIBE_DISCOUNT * 100}%`, d: `${money(Math.round(v.price * (1 - SUBSCRIBE_DISCOUNT) * 100) / 100)} every 4 weeks, which you can skip anytime` },
            ].map((o) => (
              <label
                key={o.t}
                className={`flex cursor-pointer items-center gap-3 rounded-2xl border-2 px-4 py-3 has-[:focus-visible]:ring-2 has-[:focus-visible]:ring-green ${
                  subscribe === o.val ? "border-green bg-green/5" : "border-pine/15 hover:border-pine/30"
                }`}
              >
                <input type="radio" name="purchase" checked={subscribe === o.val} onChange={() => setSubscribe(o.val)} className="sr-only" />
                <span className={`grid h-5 w-5 place-items-center rounded-full border-2 ${subscribe === o.val ? "border-green" : "border-pine/30"}`}>
                  {subscribe === o.val && <span className="h-2.5 w-2.5 rounded-full bg-green" />}
                </span>
                <span className="flex-1">
                  <span className="block font-bold">{o.t}</span>
                  <span className="text-sm text-pine/70">{o.d}</span>
                </span>
              </label>
            ))}
          </div>
        </fieldset>
      )}

      <div className="flex gap-3">
        <div className="flex items-center rounded-full border-2 border-pine/15">
          <button onClick={() => setQty((q) => Math.max(1, q - 1))} className="press grid h-12 w-11 place-items-center" aria-label="Decrease quantity">
            <MinusIcon width={16} />
          </button>
          <span className="w-6 text-center font-bold tabular-nums" aria-live="polite">{qty}</span>
          <button onClick={() => setQty((q) => Math.min(20, q + 1))} className="press grid h-12 w-11 place-items-center" aria-label="Increase quantity">
            <PlusIcon width={16} />
          </button>
        </div>
        <button
          onClick={() => {
            add({ slug: p.slug, variant, subscribe }, qty);
            setAdded(true);
            setTimeout(() => setAdded(false), 1800);
          }}
          className={`press flex flex-1 items-center justify-center gap-2 rounded-full py-4 font-bold ${added ? "bg-sage text-pine" : "bg-green text-oat hover:bg-pine"}`}
        >
          {added ? (
            <>
              <CheckIcon width={18} /> Added
            </>
          ) : (
            <>
              Add to cart | <span className="tabular-nums">{money(unit * qty)}</span>
            </>
          )}
        </button>
      </div>
      <button
        onClick={() => openChat(`Is ${p.name} a good fit for my household?`)}
        className="text-sm font-bold text-green underline decoration-2 underline-offset-4 hover:text-pine"
      >
        Not sure? Ask Huddle AI if it fits your family
      </button>
    </div>
  );
}
