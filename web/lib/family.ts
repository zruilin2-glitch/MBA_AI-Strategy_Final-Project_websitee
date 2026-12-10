// Hand-off between the site and the HUDDLE Family app, done with plain URL params:
//   ?family=you,kid,dog,cat           who's at home (kinds only, no names)
//   ?cart=roasted-chicken:family:2,wild-salmon:snack   slug:variant[:qty], replaces the cart
//   app side also takes ?order=HD-XXXX&bag=... (same format as cart) to save the order
import type { CartLine } from "./cart";
import { CREW_LABEL, getProduct, type Crew } from "./products";

export const FAMILY_APP_URL = "https://mba-huddle-family.netlify.app/";

export const CREWS: Crew[] = ["you", "kid", "dog", "cat"];
const KEY = "huddle-family";

export const parseFamily = (raw: unknown): Crew[] => {
  const got = Array.isArray(raw) ? raw : String(raw ?? "").split(",");
  return CREWS.filter((c) => got.includes(c));
};

export const parseCart = (raw: string | null): CartLine[] =>
  (raw ?? "").split(",").flatMap((item) => {
    const [slug, variant, qty] = item.split(":");
    if (!getProduct(slug)?.variants.some((v) => v.id === variant)) return [];
    return [{ slug, variant, subscribe: false, qty: Math.min(Math.max(parseInt(qty) || 1, 1), 20) }];
  });

// Read a param once, then drop it from the address bar so a refresh doesn't apply it again.
export function takeParam(name: string) {
  const url = new URL(window.location.href);
  const value = url.searchParams.get(name);
  if (value !== null) {
    url.searchParams.delete(name);
    window.history.replaceState(null, "", url.pathname + url.search + url.hash);
  }
  return value;
}

export const loadFamily = () => {
  try {
    return localStorage.getItem(KEY);
  } catch {
    return null;
  }
};

export const saveFamily = (family: Crew[]) => {
  try {
    localStorage.setItem(KEY, family.join(","));
  } catch {}
};

// The order rides along so the app can save it and offer Reorder later.
export const familyAppLink = (family: Crew[], order?: { id: string; lines: CartLine[] }) =>
  `${FAMILY_APP_URL}?family=${family.join(",")}` +
  (order ? `&order=${order.id}&bag=${order.lines.map((l) => `${l.slug}:${l.variant}:${l.qty}`).join(",")}` : "");

// "you, kids and dogs"
export const listCrew = (family: Crew[]) =>
  family.map((c) => CREW_LABEL[c].toLowerCase()).join(", ").replace(/, ([^,]*)$/, " and $1");
