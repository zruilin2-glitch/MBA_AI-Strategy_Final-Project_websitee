"use client";

import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { useCart } from "@/lib/cart";
import { CartIcon } from "./icons";
import { openChat } from "./chat-bus";

const links = [
  { href: "/shop", label: "Shop" },
  { href: "/#promise", label: "Our promise" },
  { href: "/#subscribe", label: "Subscribe" },
  { href: "/#faq", label: "FAQ" },
];

export function Header() {
  const { count, setOpen, bumpKey } = useCart();
  const path = usePathname();
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 8);
    on();
    window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, []);

  return (
    <>
      <div className="bg-pine text-oat">
        <p className="wrap py-2 text-center text-[13px] tracking-wide">
          Free shipping over $35 <span className="opacity-60">|</span> Subscribe &amp; save 10%{" "}
          <span className="opacity-60">(demo store, no real orders)</span>
        </p>
      </div>
      <header
        className={`sticky top-0 z-40 transition-[background-color,box-shadow] duration-300 ${
          scrolled ? "bg-oat/95 shadow-[0_1px_0_rgb(30_59_39/0.1)] backdrop-blur-sm" : "bg-oat"
        }`}
      >
        <nav className="wrap flex h-16 items-center gap-6 md:h-[72px]" aria-label="Main">
          <Link href="/" className="shrink-0" aria-label="HUDDLE home">
            <Image src="/brand/huddle-logo-horizontal.svg" alt="HUDDLE" width={148} height={55} priority className="h-9 w-auto md:h-11" />
          </Link>
          <ul className="ml-4 hidden items-center gap-7 md:flex">
            {links.map((l) => (
              <li key={l.href}>
                <Link
                  href={l.href}
                  className={`text-[15px] font-bold underline-offset-[6px] decoration-2 hover:underline ${
                    path === l.href ? "text-green underline" : ""
                  }`}
                >
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
          <div className="ml-auto flex items-center gap-2">
            <button
              onClick={() => openChat()}
              className="press hidden rounded-full border-2 border-green px-4 py-2 text-sm font-bold text-green hover:bg-green hover:text-oat sm:block"
            >
              Ask Huddle AI
            </button>
            <button
              onClick={() => setOpen(true)}
              className="press relative flex h-11 items-center gap-2 rounded-full bg-green pl-4 pr-3 text-sm font-bold text-oat hover:bg-pine"
              aria-label={`Open cart, ${count} items`}
            >
              <CartIcon />
              <span className="hidden sm:inline">Cart</span>
              <span
                key={bumpKey}
                className={`grid h-6 min-w-6 place-items-center rounded-full bg-biscuit px-1.5 text-xs tabular-nums text-pine ${bumpKey ? "bump" : ""}`}
              >
                {count}
              </span>
            </button>
          </div>
        </nav>
        <ul className="wrap no-scrollbar flex gap-5 overflow-x-auto pb-3 md:hidden">
          {links.map((l) => (
            <li key={l.href} className="shrink-0">
              <Link href={l.href} className="text-sm font-bold">
                {l.label}
              </Link>
            </li>
          ))}
        </ul>
      </header>
    </>
  );
}
