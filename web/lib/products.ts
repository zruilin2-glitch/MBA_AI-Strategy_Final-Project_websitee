// Placeholder catalog. Product team (Task 3) replaces names, copy, and prices here.
// Rules: no nutrition numbers, no banned ingredients (docs/brief.md §3). Prices are demo-only.

export type Crew = "you" | "kid" | "dog" | "cat";

export type Variant = { id: string; label: string; price: number };

export type Product = {
  slug: string;
  name: string;
  number: string; // jersey number on the bag
  tagline: string;
  description: string;
  crew: Crew[];
  color: "sage" | "biscuit" | "toast" | "green" | "pine";
  variants: Variant[];
  subscribable: boolean;
  featured: number; // lower = earlier in "Featured" sort
};

export const SUBSCRIBE_DISCOUNT = 0.1; // demo value

export const CREW_LABEL: Record<Crew, string> = {
  you: "You",
  kid: "Kids",
  dog: "Dogs",
  cat: "Cats",
};

export const products: Product[] = [
  {
    slug: "flavor-a",
    name: "Flavor A",
    number: "01",
    tagline: "The everyday pick for the whole couch.",
    description:
      "Placeholder for our first recipe. Lightly seasoned so everyone gets the same bag. Seasoning for grown-ups comes on the side.",
    crew: ["you", "kid", "dog"],
    color: "sage",
    variants: [
      { id: "snack", label: "Snack bag", price: 8 },
      { id: "family", label: "Family bag", price: 14 },
    ],
    subscribable: true,
    featured: 1,
  },
  {
    slug: "flavor-b",
    name: "Flavor B",
    number: "02",
    tagline: "Protein-forward, so the cat gets a real seat.",
    description:
      "Placeholder for a recipe built around animal protein, because cats need it. Dogs and humans are welcome too.",
    crew: ["you", "dog", "cat"],
    color: "biscuit",
    variants: [
      { id: "snack", label: "Snack bag", price: 9 },
      { id: "family", label: "Family bag", price: 16 },
    ],
    subscribable: true,
    featured: 2,
  },
  {
    slug: "flavor-c",
    name: "Flavor C",
    number: "03",
    tagline: "Easy crunch for small hands and big paws.",
    description:
      "Placeholder for a gentle recipe aimed at kids and dogs. Grown-ups can add the seasoning pack.",
    crew: ["you", "kid", "dog"],
    color: "toast",
    variants: [
      { id: "snack", label: "Snack bag", price: 8 },
      { id: "family", label: "Family bag", price: 14 },
    ],
    subscribable: true,
    featured: 3,
  },
  {
    slug: "variety-pack",
    name: "Variety Pack",
    number: "04",
    tagline: "All three flavors. Let the family vote.",
    description: "One snack bag each of Flavor A, B, and C. The easiest way to find the house favorite.",
    crew: ["you", "kid", "dog", "cat"],
    color: "green",
    variants: [{ id: "trio", label: "3 snack bags", price: 24 }],
    subscribable: false,
    featured: 0,
  },
  {
    slug: "family-box",
    name: "Family Box",
    number: "05",
    tagline: "Monthly box, mixed to your household.",
    description:
      "Four family bags a month, mixed to who lives at your place. Swap flavors, skip, or cancel anytime.",
    crew: ["you", "kid", "dog", "cat"],
    color: "pine",
    variants: [{ id: "monthly", label: "4 family bags / month", price: 48 }],
    subscribable: false,
    featured: 4,
  },
];

export const getProduct = (slug: string) => products.find((p) => p.slug === slug);

export const fromPrice = (p: Product) => Math.min(...p.variants.map((v) => v.price));

export const money = (n: number) =>
  n.toLocaleString("en-US", { style: "currency", currency: "USD", minimumFractionDigits: n % 1 ? 2 : 0 });
