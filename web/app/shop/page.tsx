import type { Metadata } from "next";
import { ShopGrid } from "./ShopGrid";

export const metadata: Metadata = { title: "Shop" };

export default function ShopPage() {
  return (
    <section className="wrap pb-24 pt-8 md:pt-12">
      <h1 className="display text-[clamp(3.25rem,7vw,6.5rem)] text-green">The lineup</h1>
      <ShopGrid />
    </section>
  );
}
