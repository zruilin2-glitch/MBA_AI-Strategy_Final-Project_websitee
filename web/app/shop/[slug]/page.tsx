import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getProduct, products } from "@/lib/products";
import { Bag } from "@/components/Bag";
import { ChevronIcon } from "@/components/icons";
import { ProductCard } from "@/components/ui";
import { BuyBox } from "./BuyBox";

// Every slug is prerendered from local data, so a blocking (non-streamed) route is fine.
export const instant = false;

export function generateStaticParams() {
  return products.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: PageProps<"/shop/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const p = getProduct(slug);
  return p ? { title: p.name, description: p.tagline } : {};
}

const tile = { sage: "bg-sage/35", biscuit: "bg-biscuit/45", toast: "bg-toast/20", green: "bg-green/15", pine: "bg-pine/12" };

export default async function ProductPage({ params }: PageProps<"/shop/[slug]">) {
  const { slug } = await params;
  const p = getProduct(slug);
  if (!p) notFound();
  const others = products.filter((x) => x.slug !== p.slug).slice(0, 3);

  const details = [
    { t: "Ingredients", d: "Coming soon. The final recipe follows our never-in-the-bag list: no onion, garlic, grapes or raisins, xylitol, chocolate or cocoa, caffeine, macadamia, or alcohol." },
    { t: "Servings", d: "Coming soon, with separate lines for adults, kids, dogs by weight, and cats. Ask your vet about anything specific to your pet." },
    { t: "Shipping & returns", d: "Demo store: nothing ships. In the real version, free shipping over $35." },
  ];

  return (
    <>
      <nav className="wrap pt-6 text-sm" aria-label="Breadcrumb">
        <Link href="/shop" className="font-bold text-pine/60 hover:text-green">Shop</Link>
        <span className="mx-2 text-pine/30">/</span>
        <span className="font-bold">{p.name}</span>
      </nav>
      <section className="wrap grid gap-10 pb-20 pt-6 lg:grid-cols-12 lg:gap-14">
        <div className={`grid aspect-square place-items-center rounded-[32px] lg:sticky lg:top-24 lg:col-span-7 lg:self-start ${tile[p.color]}`}>
          <Bag product={p} className="h-[70%]" />
          <span className="sr-only">Packaging is a placeholder until final design.</span>
        </div>
        <div className="lg:col-span-5">
          <p className="display text-2xl text-toast">No. {p.number}</p>
          <h1 className="display mt-1 text-[clamp(3.25rem,6vw,5.5rem)] text-green">{p.name}</h1>
          <p className="mt-3 text-xl font-bold">{p.tagline}</p>
          <p className="mt-3 max-w-[52ch] text-pine/80">{p.description}</p>
          <BuyBox slug={p.slug} />
          <div className="mt-10 border-t border-pine/15">
            {details.map((x, i) => (
              <details key={x.t} className="group border-b border-pine/15 py-4" open={i === 0}>
                <summary className="flex cursor-pointer list-none items-center justify-between font-bold [&::-webkit-details-marker]:hidden">
                  {x.t}
                  <ChevronIcon className="transition-transform duration-200 group-open:rotate-180" />
                </summary>
                <p className="mt-2 text-pine/80">{x.d}</p>
              </details>
            ))}
          </div>
        </div>
      </section>
      <section className="wrap pb-24">
        <h2 className="display text-5xl text-green">Rest of the lineup</h2>
        <div className="mt-8 grid gap-x-5 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
          {others.map((o, i) => (
            <ProductCard key={o.slug} p={o} i={i} />
          ))}
        </div>
      </section>
    </>
  );
}
