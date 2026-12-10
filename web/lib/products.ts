// Catalog from the product team's packaging (Task 3/4). Prices are demo-only.
// Rules: no nutrition numbers, no banned ingredients (docs/brief.md §3).
// `color` must stay one of these five: the HUDDLE Family app reads /products.json and draws bags from it.

export type Crew = "you" | "kid" | "dog" | "cat";

export type Variant = { id: string; label: string; price: number };

export type Photo = { src: string; alt: string };

export type Product = {
  slug: string;
  name: string;
  number: string;
  tagline: string;
  description: string;
  ingredients?: string; // copied from the back of the bag
  serving?: string; // "who can snack" notes from the back of the bag
  crew: Crew[];
  color: "sage" | "biscuit" | "toast" | "green" | "pine";
  photos: Photo[]; // first one is the card and thumbnail image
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
    slug: "roasted-chicken",
    name: "Roasted Chicken",
    number: "01",
    tagline: "Chicken and pumpkin, the everyday pick for everyone.",
    description:
      "Chicken breast crackers with pumpkin and bone broth. No added salt, gluten-free, and human-grade, so the whole couch can share one bag.",
    ingredients:
      "Chicken Breast, Organic Rice Flour, Tapioca Starch, Pumpkin Powder, Unsalted Chicken Bone Broth Powder, Nutritional Yeast, Mixed Tocopherols (Vitamin E). Free from wheat, corn, soy, dairy, and nuts.",
    serving:
      "Kids 12 months and up who can chew, served seated with an adult. For dogs and cats it is a treat, meant for intermittent or supplemental feeding only.",
    crew: ["you", "kid", "dog", "cat"],
    color: "biscuit",
    photos: [
      { src: "/products/roasted-chicken/front.webp", alt: "Roasted Chicken bag, front" },
      { src: "/products/roasted-chicken/tear.webp", alt: "Roasted Chicken bag, torn open with crackers" },
      { src: "/products/roasted-chicken/ingr.webp", alt: "Roasted Chicken with its main ingredients" },
      { src: "/products/roasted-chicken/life.webp", alt: "Family sharing Roasted Chicken at home" },
      { src: "/products/roasted-chicken/back.webp", alt: "Roasted Chicken bag, back with ingredients and who can snack" },
    ],
    variants: [
      { id: "snack", label: "Snack bag", price: 8 },
      { id: "family", label: "Family bag", price: 14 },
    ],
    subscribable: true,
    featured: 1,
  },
  {
    slug: "savory-beef",
    name: "Savory Beef",
    number: "02",
    tagline: "Dog edition. Grass-fed beef with carrot.",
    description:
      "Made with the dog in mind, built on grass-fed lean beef, carrot, and pumpkin. Still human-grade with no added salt, so kids and cats can have some too.",
    ingredients:
      "Grass-Fed Lean Beef, Organic Brown Rice Flour, Tapioca Starch, Pumpkin Powder, Carrot Powder, Unsalted Beef Bone Broth Powder, Mixed Tocopherols (Vitamin E). Contains beef. Free from wheat, corn, soy, dairy, and nuts.",
    serving:
      "Kids 12 months and up who can chew, served seated with an adult. For dogs and cats it is a treat, meant for intermittent or supplemental feeding only.",
    crew: ["you", "kid", "dog", "cat"],
    color: "toast",
    photos: [
      { src: "/products/savory-beef/front.webp", alt: "Savory Beef bag, front" },
      { src: "/products/savory-beef/tear.webp", alt: "Savory Beef bag, torn open with crackers" },
      { src: "/products/savory-beef/ingr.webp", alt: "Savory Beef with its main ingredients" },
      { src: "/products/savory-beef/life.webp", alt: "Family sharing Savory Beef at home" },
      { src: "/products/savory-beef/back.webp", alt: "Savory Beef bag, back with ingredients and who can snack" },
    ],
    variants: [
      { id: "snack", label: "Snack bag", price: 9 },
      { id: "family", label: "Family bag", price: 16 },
    ],
    subscribable: true,
    featured: 2,
  },
  {
    slug: "catnip-crunch",
    name: "Catnip Crunch",
    number: "03",
    tagline: "Cat edition. Chicken with a pinch of organic catnip.",
    description:
      "Made with the cat in mind, built on chicken with finely ground organic catnip. Dogs and grown-ups can share. Not for kids, because of the herbal catnip.",
    ingredients:
      "Chicken, Organic Rice Flour, Tapioca Starch, Finely Ground Organic Catnip, Mixed Tocopherols (Vitamin E). Free from wheat, corn, soy, dairy, and nuts.",
    serving:
      "Not recommended for infants and toddlers because of the herbal catnip. For dogs and cats it is a treat, meant for intermittent or supplemental feeding only.",
    crew: ["you", "dog", "cat"],
    color: "green",
    photos: [
      { src: "/products/catnip-crunch/front.webp", alt: "Catnip Crunch bag, front" },
      { src: "/products/catnip-crunch/tear.webp", alt: "Catnip Crunch bag, torn open with crackers" },
      { src: "/products/catnip-crunch/ingr.webp", alt: "Catnip Crunch with its main ingredients" },
      { src: "/products/catnip-crunch/life.webp", alt: "Family sharing Catnip Crunch at home" },
      { src: "/products/catnip-crunch/back.webp", alt: "Catnip Crunch bag, back with ingredients and who can snack" },
    ],
    variants: [
      { id: "snack", label: "Snack bag", price: 9 },
      { id: "family", label: "Family bag", price: 16 },
    ],
    subscribable: true,
    featured: 3,
  },
  {
    slug: "wild-salmon",
    name: "Wild Salmon",
    number: "04",
    tagline: "Wild-caught salmon that cats and kids both go for.",
    description:
      "Crackers made with boneless wild-caught salmon, oat, and pumpkin. No added salt, gluten-free, and human-grade.",
    ingredients:
      "Boneless Wild-Caught Salmon, Organic Rice Flour, Tapioca Starch, Gluten-Free Oat Flour, Pumpkin Powder, Nutritional Yeast, Mixed Tocopherols (Vitamin E). Contains fish (salmon). Free from wheat, corn, soy, dairy, and nuts.",
    serving:
      "Kids 12 months and up who can chew, served seated with an adult. For dogs and cats it is a treat, meant for intermittent or supplemental feeding only.",
    crew: ["you", "kid", "dog", "cat"],
    color: "sage",
    photos: [
      { src: "/products/wild-salmon/front.webp", alt: "Wild Salmon bag, front" },
      { src: "/products/wild-salmon/tear.webp", alt: "Wild Salmon bag, torn open with crackers" },
      { src: "/products/wild-salmon/ingr.webp", alt: "Wild Salmon with its main ingredients" },
      { src: "/products/wild-salmon/life.webp", alt: "Family sharing Wild Salmon at home" },
      { src: "/products/wild-salmon/back.webp", alt: "Wild Salmon bag, back with ingredients and who can snack" },
    ],
    variants: [
      { id: "snack", label: "Snack bag", price: 8 },
      { id: "family", label: "Family bag", price: 14 },
    ],
    subscribable: true,
    featured: 4,
  },
  {
    slug: "variety-pack",
    name: "Variety Pack",
    number: "05",
    tagline: "All four flavors. Let the family vote.",
    description: "One snack bag each of Roasted Chicken, Savory Beef, Catnip Crunch, and Wild Salmon. The easiest way to find the house favorite. Catnip Crunch is the one bag that is not for kids.",
    crew: ["you", "kid", "dog", "cat"],
    color: "green",
    photos: [
      { src: "/products/variety-pack/front.webp", alt: "All four HUDDLE flavors, torn open" },
      { src: "/products/variety-pack/lineup.webp", alt: "All four HUDDLE bags, front" },
      { src: "/products/variety-pack/back.webp", alt: "All four HUDDLE bags, back" },
    ],
    variants: [{ id: "four", label: "4 snack bags", price: 30 }],
    subscribable: false,
    featured: 0,
  },
  {
    slug: "family-box",
    name: "Family Box",
    number: "06",
    tagline: "Monthly box, mixed to your household.",
    description:
      "Four family bags a month, mixed to who lives at your place. Swap flavors, skip, or cancel anytime.",
    crew: ["you", "kid", "dog", "cat"],
    color: "pine",
    photos: [{ src: "/products/family-box/front.webp", alt: "Four HUDDLE family bags, torn open" }],
    variants: [{ id: "monthly", label: "4 family bags / month", price: 48 }],
    subscribable: false,
    featured: 5,
  },
];

export const getProduct = (slug: string) => products.find((p) => p.slug === slug);

export const fromPrice = (p: Product) => Math.min(...p.variants.map((v) => v.price));

export const money = (n: number) =>
  n.toLocaleString("en-US", { style: "currency", currency: "USD", minimumFractionDigits: n % 1 ? 2 : 0 });
