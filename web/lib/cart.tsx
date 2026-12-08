"use client";

import { createContext, useCallback, useContext, useEffect, useMemo, useState } from "react";
import { parseCart, takeParam } from "./family";
import { getProduct, SUBSCRIBE_DISCOUNT } from "./products";

export type CartLine = { slug: string; variant: string; subscribe: boolean; qty: number };

type CartCtx = {
  lines: CartLine[];
  count: number;
  subtotal: number;
  open: boolean;
  bumpKey: number;
  setOpen: (v: boolean) => void;
  add: (line: Omit<CartLine, "qty">, qty?: number, openDrawer?: boolean) => void;
  setQty: (i: number, qty: number) => void;
  clear: () => void;
};

const Ctx = createContext<CartCtx | null>(null);
const KEY = "huddle-cart";

export function linePrice(l: CartLine) {
  const p = getProduct(l.slug);
  const v = p?.variants.find((x) => x.id === l.variant);
  if (!v) return 0;
  return l.subscribe ? Math.round(v.price * (1 - SUBSCRIBE_DISCOUNT) * 100) / 100 : v.price;
}

export function CartProvider({ children }: { children: React.ReactNode }) {
  const [lines, setLines] = useState<CartLine[]>([]);
  const [open, setOpen] = useState(false);
  const [bumpKey, setBumpKey] = useState(0);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    try {
      // A ?cart= link (e.g. checkout from the HUDDLE Family app) replaces whatever was in the cart.
      const linked = parseCart(takeParam("cart"));
      if (linked.length) {
        localStorage.setItem(KEY, JSON.stringify(linked));
        // eslint-disable-next-line react-hooks/set-state-in-effect -- hydrate from storage once
        setOpen(true);
      }
      const raw = localStorage.getItem(KEY);
      // Drop lines whose product or variant no longer exists (e.g. after a catalog rename).
      if (raw) setLines((JSON.parse(raw) as CartLine[]).filter((l) => getProduct(l.slug)?.variants.some((v) => v.id === l.variant)));
    } catch {}
    setLoaded(true);
  }, []);

  useEffect(() => {
    if (!loaded) return;
    try {
      localStorage.setItem(KEY, JSON.stringify(lines));
    } catch {}
  }, [lines, loaded]);

  const add = useCallback<CartCtx["add"]>((line, qty = 1, openDrawer = true) => {
    setLines((prev) => {
      const i = prev.findIndex(
        (l) => l.slug === line.slug && l.variant === line.variant && l.subscribe === line.subscribe,
      );
      if (i === -1) return [...prev, { ...line, qty }];
      const next = [...prev];
      next[i] = { ...next[i], qty: Math.min(next[i].qty + qty, 20) };
      return next;
    });
    setBumpKey((k) => k + 1);
    if (openDrawer) setOpen(true);
  }, []);

  const setQty = useCallback((i: number, qty: number) => {
    setLines((prev) => (qty <= 0 ? prev.filter((_, j) => j !== i) : prev.map((l, j) => (j === i ? { ...l, qty: Math.min(qty, 20) } : l))));
  }, []);

  const clear = useCallback(() => setLines([]), []);

  const value = useMemo(() => {
    const count = lines.reduce((n, l) => n + l.qty, 0);
    const subtotal = lines.reduce((n, l) => n + linePrice(l) * l.qty, 0);
    return { lines, count, subtotal, open, bumpKey, setOpen, add, setQty, clear };
  }, [lines, open, bumpKey, add, setQty, clear]);

  return <Ctx.Provider value={value}>{children}</Ctx.Provider>;
}

export function useCart() {
  const c = useContext(Ctx);
  if (!c) throw new Error("useCart outside CartProvider");
  return c;
}
