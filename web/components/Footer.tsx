import Image from "next/image";
import Link from "next/link";

export function Footer() {
  return (
    <footer className="on-green bg-pine text-oat">
      <div className="wrap grid gap-10 py-14 md:grid-cols-[1.4fr_1fr_1fr]">
        <div>
          <Image src="/brand/huddle-logo-horizontal-reversed.svg" alt="HUDDLE" width={180} height={67} className="h-12 w-auto" />
          <p className="mt-4 max-w-sm text-sm text-oat/75">
            One bag for you, the kids, the dog, and the cat.
          </p>
        </div>
        <div>
          <p className="display text-xl text-biscuit">Shop</p>
          <ul className="mt-3 space-y-2 text-sm">
            <li><Link href="/shop" className="hover:underline">All snacks</Link></li>
            <li><Link href="/shop/variety-pack" className="hover:underline">Variety Pack</Link></li>
            <li><Link href="/shop/family-box" className="hover:underline">Family Box</Link></li>
          </ul>
        </div>
        <div>
          <p className="display text-xl text-biscuit">Huddle</p>
          <ul className="mt-3 space-y-2 text-sm">
            <li><Link href="/#promise" className="hover:underline">Our promise</Link></li>
            <li><Link href="/#subscribe" className="hover:underline">Subscribe &amp; save</Link></li>
            <li><Link href="/#faq" className="hover:underline">FAQ</Link></li>
          </ul>
        </div>
      </div>
      <div className="wrap flex flex-col gap-2 border-t border-oat/15 pb-24 pt-6 text-xs md:pb-28 text-oat/60 md:flex-row md:justify-between">
        <p>© 2026 HUDDLE. A class project concept for NTU &ldquo;AI and Business Competitive Strategy.&rdquo;</p>
        <p>This is a demo store, which means products, prices, and orders are not real. Nothing here is veterinary or nutrition advice.</p>
      </div>
    </footer>
  );
}
