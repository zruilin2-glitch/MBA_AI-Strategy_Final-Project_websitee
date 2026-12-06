import Link from "next/link";
import { HeroPaw } from "@/components/HeroPaw";
import { Lineup } from "@/components/Lineup";
import { AskButton, SectionHead } from "@/components/ui";
import { ArrowIcon, ChevronIcon, CrewGlyph } from "@/components/icons";

const crew = [
  { who: "you" as const, pos: "Captain", title: "You", line: "Lightly seasoned, so you can actually share it. Your seasoning pack rides on the side." },
  { who: "kid" as const, pos: "Rookie", title: "The kids", line: "Gentle flavors and an easy crunch. No fighting over whose bag is whose." },
  { who: "dog" as const, pos: "Defense", title: "The dog", line: "Every recipe is written around what dogs can't have, not the other way around." },
  { who: "cat" as const, pos: "Wildcard", title: "The cat", line: "Cats eat meat, so the lineup includes a protein-forward pick, not just crumbs from yours." },
];

const never = ["Onion", "Garlic", "Grapes & raisins", "Xylitol", "Chocolate & cocoa", "Caffeine", "Macadamia", "Alcohol"];

const faqs = [
  {
    q: "Can my dog or cat really eat from the same bag?",
    a: "That's the whole idea. Every recipe is built around the ingredients that are risky for pets (the never-in-the-bag list), and seasoning for humans comes in a separate pack. Recipes are still in development, so for anything specific to your pet, check with your vet.",
  },
  {
    q: "How does Huddle AI choose a flavor?",
    a: "It asks who lives at your place (kids and their ages, dogs, cats), then matches flavors made for each member. It suggests; you decide what goes in the cart.",
  },
  {
    q: "What's in each flavor?",
    a: "Recipes and ingredient lists are coming soon. We'd rather show nothing than show numbers we haven't verified.",
  },
  {
    q: "How does Subscribe & save work?",
    a: "Pick your bags, choose a delivery rhythm, and save 10%. Swap flavors, skip a month, or cancel anytime.",
  },
  {
    q: "Is this a real store?",
    a: "Not yet. HUDDLE is a class project concept. You can walk through checkout, but no payment is collected and nothing ships.",
  },
];

export default function Home() {
  return (
    <>
      {/* Hero */}
      <section className="wrap grid items-center gap-8 pb-16 pt-8 md:pt-12 lg:grid-cols-12 lg:gap-10 lg:pb-24">
        <div className="lg:col-span-6">
          <h1 className="display text-[clamp(3.5rem,8.4vw,8rem)] text-green">
            One bag.
            <br />
            The whole <span className="text-toast">crew.</span>
          </h1>
          <p className="mt-6 max-w-[34ch] text-lg text-pine/80 md:text-xl">
            Lightly seasoned snacks you can share with the kids, the dog, and the cat. Not sure which one? Tell our AI who&apos;s home.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link href="/shop" className="press inline-flex items-center gap-2 rounded-full bg-green px-7 py-4 font-bold text-oat hover:bg-pine">
              Shop the lineup <ArrowIcon width={18} />
            </Link>
            <AskButton className="press rounded-full border-2 border-green px-7 py-[14px] font-bold text-green hover:bg-green hover:text-oat">
              Ask Huddle AI
            </AskButton>
          </div>
        </div>
        <div className="on-green relative aspect-[6/5] overflow-hidden rounded-[32px] bg-green lg:col-span-6">
          <div className="absolute inset-[6%]">
            <HeroPaw />
          </div>
        </div>
      </section>

      {/* The crew */}
      <section className="wrap py-16 md:py-24" aria-labelledby="crew-h">
        <SectionHead n="01" title={<span id="crew-h">Meet the crew</span>} sub="Four pads, one paw. The logo is your household, gathered around one bag." />
        <ol className="mt-12 grid border-t-2 border-green sm:grid-cols-2 lg:grid-cols-4">
          {crew.map((c, i) => (
            <li
              key={c.who}
              data-reveal
              style={{ "--i": i } as React.CSSProperties}
              className="flex gap-5 border-b border-pine/15 py-7 sm:pr-6 lg:flex-col lg:border-b-0 lg:border-r lg:px-6 lg:py-8 lg:first:pl-0 lg:last:border-r-0"
            >
              <CrewGlyph who={c.who} className="h-16 w-16 shrink-0 text-green lg:h-24 lg:w-24" />
              <div>
                <p className="text-xs font-bold uppercase tracking-[0.16em] text-toast">{c.pos}</p>
                <h3 className="display mt-1 text-4xl text-green">{c.title}</h3>
                <p className="mt-2 max-w-[32ch] text-pine/80">{c.line}</p>
              </div>
            </li>
          ))}
        </ol>
      </section>

      {/* Lineup */}
      <section className="wrap py-16 md:py-24" aria-labelledby="lineup-h">
        <SectionHead n="02" title={<span id="lineup-h">The lineup</span>} sub="Three flavors, a variety pack, and a monthly box. Names and recipes land soon." />
        <div className="mt-12">
          <Lineup />
        </div>
      </section>

      {/* Ask Huddle */}
      <section className="on-green bg-green py-20 text-oat md:py-28" aria-labelledby="ask-h">
        <div className="wrap grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <SectionHead light n="03" title={<span id="ask-h">Tell it who&apos;s home. It picks the bag.</span>} />
            <p className="mt-6 max-w-[46ch] text-lg text-oat/85" data-reveal>
              Huddle AI asks about your kids, your dog, your cat, then suggests the flavor everyone can share. One tap puts it in your cart. You stay in charge of checkout.
            </p>
            <AskButton
              prompt="I have a 6-year-old and a golden retriever. What should I get?"
              className="press mt-8 inline-flex items-center gap-2 rounded-full bg-biscuit px-7 py-4 font-bold text-pine hover:bg-oat"
            >
              Try it now <ArrowIcon width={18} />
            </AskButton>
          </div>
          <figure className="lg:col-span-5 lg:col-start-8" data-reveal>
            <div className="space-y-3 rounded-[28px] bg-pine/45 p-5 md:p-7">
              <p className="ml-auto w-fit max-w-[85%] rounded-3xl rounded-br-lg bg-biscuit px-4 py-2.5 text-pine">I&apos;ve got a 6-year-old and a golden retriever.</p>
              <p className="w-fit max-w-[85%] rounded-3xl rounded-bl-lg bg-oat px-4 py-2.5 text-pine">
                Nice crew. Flavor C is built for kids and dogs. Grab the crew bag so nobody runs out.
              </p>
              <div className="flex items-center justify-between gap-3 rounded-2xl bg-oat p-3 text-pine">
                <span className="font-bold">Flavor C · Crew bag</span>
                <span className="rounded-full bg-green px-3.5 py-1.5 text-xs font-bold text-oat">Add to cart</span>
              </div>
            </div>
            <figcaption className="mt-3 text-sm text-oat/65">Example conversation. Try your own crew.</figcaption>
          </figure>
        </div>
      </section>

      {/* Promise */}
      <section id="promise" className="wrap py-20 md:py-28" aria-labelledby="promise-h">
        <SectionHead n="04" title={<span id="promise-h">Never in the bag</span>} sub="If one of the crew can't have it, none of us gets it. That's the rule every recipe starts from." />
        <ul className="mt-12 flex flex-wrap gap-x-6 gap-y-2 md:gap-x-10">
          {never.map((w, i) => (
            <li key={w} data-reveal style={{ "--i": i } as React.CSSProperties} className="display text-[clamp(2.25rem,5vw,4.5rem)] text-pine/85 line-through decoration-toast decoration-[5px]">
              {w}
            </li>
          ))}
        </ul>
        <div className="mt-14 grid gap-8 border-t border-pine/15 pt-8 md:grid-cols-3">
          {[
            ["Human-grade ingredients", "If it goes in the bag, it's something you'd eat yourself."],
            ["Seasoning on the side", "Pets get it plain. Humans add the flavor pack."],
            ["Servings for everyone", "Separate serving lines for adults, kids, dogs by weight, and cats. Coming with the final recipes."],
          ].map(([t, d], i) => (
            <div key={t} data-reveal style={{ "--i": i } as React.CSSProperties}>
              <h3 className="display text-3xl text-green">{t}</h3>
              <p className="mt-2 max-w-[36ch] text-pine/80">{d}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Subscribe */}
      <section id="subscribe" className="wrap pb-20 md:pb-28" aria-labelledby="sub-h">
        <div className="grid gap-10 rounded-[32px] bg-biscuit/55 p-6 md:p-12 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <SectionHead n="05" title={<span id="sub-h">Subscribe &amp; save</span>} />
            <p className="mt-5 max-w-[40ch] text-lg text-pine/80" data-reveal>
              Never run out on game day. Save 10% on every flavor, or let the Crew Box mix it for your household.
            </p>
            <Link href="/shop/crew-box" className="press mt-8 inline-flex items-center gap-2 rounded-full bg-green px-7 py-4 font-bold text-oat hover:bg-pine">
              See the Crew Box <ArrowIcon width={18} />
            </Link>
          </div>
          <ol className="grid gap-6 sm:grid-cols-3 lg:col-span-7 lg:pt-4">
            {[
              ["Pick", "Choose flavors, or let Huddle AI choose from your crew."],
              ["Set the rhythm", "Every 2, 4, or 6 weeks. Whatever your pantry needs."],
              ["Call audibles", "Swap, skip, or cancel anytime. No phone calls."],
            ].map(([t, d], i) => (
              <li key={t} data-reveal style={{ "--i": i } as React.CSSProperties}>
                <span className="display text-7xl text-toast">{i + 1}</span>
                <h3 className="display mt-2 text-3xl text-green">{t}</h3>
                <p className="mt-2 text-pine/80">{d}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* FAQ */}
      <section id="faq" className="wrap pb-20 md:pb-28" aria-labelledby="faq-h">
        <div className="grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <SectionHead n="06" title={<span id="faq-h">Questions</span>} />
          </div>
          <div className="lg:col-span-8">
            {faqs.map((f) => (
              <details key={f.q} className="group border-b border-pine/15 py-5 first:border-t" data-reveal>
                <summary className="flex cursor-pointer list-none items-center justify-between gap-6 text-lg font-bold [&::-webkit-details-marker]:hidden">
                  {f.q}
                  <ChevronIcon className="shrink-0 transition-transform duration-200 group-open:rotate-180" />
                </summary>
                <p className="mt-3 max-w-[65ch] text-pine/80">{f.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* Close */}
      <section className="wrap pb-24">
        <div className="on-green flex flex-col items-start gap-8 rounded-[32px] bg-pine px-6 py-14 text-oat md:flex-row md:items-end md:justify-between md:px-12 md:py-20">
          <h2 className="display max-w-[12ch] text-[clamp(3rem,7vw,6.5rem)]" data-reveal>
            Get the crew <span className="text-biscuit">together.</span>
          </h2>
          <div className="flex flex-wrap gap-3">
            <Link href="/shop" className="press rounded-full bg-biscuit px-7 py-4 font-bold text-pine hover:bg-oat">
              Shop the lineup
            </Link>
            <AskButton className="press rounded-full border-2 border-oat/60 px-7 py-[14px] font-bold text-oat hover:bg-oat hover:text-pine">
              Ask Huddle AI
            </AskButton>
          </div>
        </div>
      </section>
    </>
  );
}
