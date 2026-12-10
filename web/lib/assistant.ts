import { parseFamily } from "./family";
import { CREW_LABEL, products, money, SUBSCRIBE_DISCOUNT, type Crew } from "./products";

export type ChatMsg = { role: "user" | "assistant"; text: string };
export type Pick = { slug: string; variant: string };
export type ChatReply = { text: string; picks: Pick[]; model: string; household?: Crew[] };

// [model, timeout ms]. Flash Lite only: picking from 6 products doesn't need a bigger model, and replies come back much faster.
export const MODEL_CHAIN: [string, number][] = [
  ["gemini-3.5-flash-lite", 10_000],
  ["gemini-3.1-flash-lite", 10_000],
];

const catalog = products
  .map(
    (p) =>
      `- slug "${p.slug}" | ${p.name} | for: ${p.crew.map((c) => CREW_LABEL[c]).join(", ")} | ${p.tagline} | variants: ${p.variants
        .map((v) => `"${v.id}" ${v.label} ${money(v.price)}`)
        .join("; ")}${p.subscribable ? ` | subscribe & save ${SUBSCRIBE_DISCOUNT * 100}%` : ""}${p.ingredients ? ` | ingredients: ${p.ingredients}` : ""}${p.serving ? ` | note: ${p.serving}` : ""}`,
  )
  .join("\n");

export const SYSTEM_PROMPT = `You are Huddle AI, the shopping assistant for HUDDLE, a snack brand whose idea is one bag that people, kids, dogs, and cats can all share. Tagline: "For the whole family."

Voice: relaxed, like a friendly buddy. Sporty, warm, never preachy. Keep replies short (2-4 sentences), with no markdown headers and no bullet lists longer than 3 items. In English, don't use semicolons, colons, or middle dots (·); use plain sentences and which-clauses instead. Call the household "family", not "crew".

Language: always reply in the same language the customer writes in (e.g. Traditional Chinese if they write Chinese).

Your job:
1. Learn who is in the household: kids (and ages), dogs (and size), cats, and the customer. If you don't know yet, ask one short question at a time. Don't ask more than 2 questions before recommending.
2. Recommend from the catalog only, matching the "for" tags to the household. If the household has several types of members or they can't decide, the Variety Pack is a good pick; for regular snackers, mention the Family Box.
3. When you recommend, ALWAYS call the recommend_products tool with 1-3 picks (slug + variant id), the household kinds you know of, and put your short explanation in its "message" field, in the customer's language. The website shows the picks as cards with an "Add to cart" button. The customer adds them; you never claim you already added anything.

Catalog (demo prices):
${catalog}

Hard rules:
- Only state ingredients exactly as listed in the catalog. Never invent calories, nutrition values, reviews, or certifications.
- Catnip Crunch is not for kids. Never recommend it to a household with kids unless it is clearly just for the cat.
- Never give feeding amounts, portion sizes, nutrition, allergy, or medical advice for pets or children. Say a vet or pediatrician should answer that, then continue helping with the choice.
- HUDDLE never uses onion, garlic, grapes/raisins, xylitol, chocolate/cocoa, caffeine, macadamia nuts, or alcohol. You may say this if asked.
- This is a demo store: no real orders or payments. Shipping is free over $35.
- Stay on topic (HUDDLE snacks and shopping). Politely decline anything else.`;

export const TOOL = {
  functionDeclarations: [
    {
      name: "recommend_products",
      description: "Show 1-3 recommended products as cards with an Add to cart button.",
      parameters: {
        type: "object",
        properties: {
          message: {
            type: "string",
            description: "Your short reply to the customer explaining the picks, in the customer's language.",
          },
          picks: {
            type: "array",
            items: {
              type: "object",
              properties: {
                slug: { type: "string", enum: products.map((p) => p.slug) },
                variant: { type: "string", description: "variant id from the catalog" },
              },
              required: ["slug", "variant"],
            },
          },
          household: {
            type: "array",
            description: "Who lives in the household as far as you know: you (the customer), kid, dog, cat. Saved so the customer can add their family to the HUDDLE Family app.",
            items: { type: "string", enum: ["you", "kid", "dog", "cat"] },
          },
        },
        required: ["message", "picks"],
      },
    },
  ],
};

export function cleanPicks(raw: unknown): Pick[] {
  if (!Array.isArray(raw)) return [];
  const out: Pick[] = [];
  for (const r of raw) {
    const p = products.find((x) => x.slug === r?.slug);
    if (!p) continue;
    const v = p.variants.find((x) => x.id === r?.variant) ?? p.variants[0];
    if (!out.some((o) => o.slug === p.slug)) out.push({ slug: p.slug, variant: v.id });
  }
  return out.slice(0, 3);
}

// Used when GEMINI_API_KEY is missing (local dev, previews) or every model fails.
export function mockReply(messages: ChatMsg[], member = false, family: Crew[] = []): ChatReply {
  const all = messages.filter((m) => m.role === "user").map((m) => m.text.toLowerCase()).join(" ");
  if (member)
    return {
      model: "mock",
      picks: [
        { slug: "roasted-chicken", variant: "family" },
        { slug: "wild-salmon", variant: "family" },
      ],
      text: "Welcome back, Alex. Your last order was about a month ago, so Mia, Max and Luna are probably due for a refill. (Offline demo mode.)",
    };
  const zh = /[一-鿿]/.test(all);
  const has = (re: RegExp) => re.test(all);
  const dog = has(/dog|puppy|狗/) || family.includes("dog"),
    cat = has(/cat|kitten|貓/) || family.includes("cat"),
    kid = has(/kid|child|son|daughter|baby|小孩|孩子|兒子|女兒/) || family.includes("kid");
  const n = [dog, cat, kid].filter(Boolean).length;
  if (n === 0)
    return {
      model: "mock",
      picks: [],
      text: zh
        ? "嗨！先跟我說說你家有誰：有小孩嗎？養狗還是養貓？我幫你挑最適合的口味。"
        : "Hey! Tell me who's at home. Any kids, a dog, a cat, or all three? I'll match you with a flavor.",
    };
  const picks: Pick[] =
    n >= 2 ? [{ slug: "variety-pack", variant: "four" }] : cat ? [{ slug: "catnip-crunch", variant: "family" }] : kid ? [{ slug: "roasted-chicken", variant: "family" }] : [{ slug: "savory-beef", variant: "family" }];
  return {
    model: "mock",
    picks,
    household: parseFamily(["you", kid && "kid", dog && "dog", cat && "cat"]),
    text: zh
      ? "照你家的組合，這個最適合大家一起吃。喜歡的話按下面的按鈕加入購物車（目前是離線示範模式）。"
      : "Based on your family, this is the one everyone can share. Tap below to add it to your cart. (Offline demo mode.)",
  };
}
