// Fictional demo member, shown in the chat's Member mode so Huddle AI can use purchase history.
// Not a real customer. Edit freely for the demo.
import { getProduct } from "./products";

export const DEMO_MEMBER = {
  name: "Alex",
  household: "Alex, daughter Mia (6), Max (a Lab mix dog), and Luna (a cat)",
  orders: [
    { date: "2026-09-14", items: [{ slug: "variety-pack", variant: "four", qty: 1 }] },
    {
      date: "2026-10-12",
      items: [
        { slug: "roasted-chicken", variant: "family", qty: 1 },
        { slug: "wild-salmon", variant: "snack", qty: 1 },
      ],
    },
    {
      date: "2026-11-09",
      items: [
        { slug: "roasted-chicken", variant: "family", qty: 1 },
        { slug: "wild-salmon", variant: "family", qty: 1 },
      ],
    },
  ],
};

export function memberContext(today: string) {
  const orders = DEMO_MEMBER.orders
    .map((o) => {
      const items = o.items.map((i) => {
        const p = getProduct(i.slug);
        const v = p?.variants.find((x) => x.id === i.variant);
        return `${i.qty} x ${p?.name} ${v?.label}`;
      });
      return `- ${o.date}: ${items.join(", ")}`;
    })
    .join("\n");
  return `

Signed-in member (demo account data):
Name: ${DEMO_MEMBER.name}
Household: ${DEMO_MEMBER.household}
Order history:
${orders}
Today: ${today}

You already know this household, so don't ask who's at home. Use the history the way a good store clerk would: notice what they reorder and how often (e.g. they may be due for a refill), suggest a sensible next step such as a reorder, a new flavor that still fits Mia, Max and Luna, or Subscribe & save if they buy on a regular rhythm. Mention one or two relevant facts, never recite the whole history. Greet them by name only in your first reply.`;
}
