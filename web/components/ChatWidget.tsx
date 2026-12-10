"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import type { ChatMsg, Pick } from "@/lib/assistant";
import { useCart } from "@/lib/cart";
import { listCrew, loadFamily, parseFamily, saveFamily, takeParam } from "@/lib/family";
import { getProduct, money, type Crew } from "@/lib/products";
import { Bag, Symbol } from "./Bag";
import { CHAT_EVENT } from "./chat-bus";
import { CheckIcon, CloseIcon, SendIcon } from "./icons";

type Msg = ChatMsg & { picks?: Pick[] };

const STARTERS = {
  guest: ["I have a 6-year-old and a golden retriever", "Just me and two cats", "Two kids and a beagle"],
  member: ["What should I get this time?", "Something new Luna can share", "Is a subscription worth it for me?"],
  known: ["Pick a bag for my family", "Is a subscription worth it?"],
};
// Shown one by one while Gemini works (replies take ~8-17s). The last step holds until the reply lands.
const THINKING = [
  "Reading your message...",
  "Figuring out who's at home...",
  "Checking ingredients for each member...",
  "Matching flavors and bag sizes...",
  "Writing up your picks...",
];
const GREETING: Record<"guest" | "member", Msg> = {
  guest: {
    role: "assistant",
    text: "Hey, I'm Huddle AI. Tell me who's at home, kids, dogs or cats, and I'll pick the bag everyone can share.",
  },
  member: {
    role: "assistant",
    text: "Welcome back, Alex. I can see your past orders for you, Mia, Max and Luna, so just ask what to grab next.",
  },
};
// Guest who already said who's at home (from the HUDDLE Family app or an earlier chat).
const knownGreeting = (family: Crew[]): Msg => ({
  role: "assistant",
  text: `Hey, I'm Huddle AI. I've got your family down as ${listCrew(family)}. Want me to pick a bag everyone can share?`,
});

function PickCard({ pick }: { pick: Pick }) {
  const { add } = useCart();
  const [added, setAdded] = useState(false);
  const p = getProduct(pick.slug);
  if (!p) return null;
  const v = p.variants.find((x) => x.id === pick.variant) ?? p.variants[0];
  return (
    <div className="flex items-center gap-3 rounded-2xl bg-white p-2.5 shadow-[0_2px_10px_rgb(30_59_39/0.08)]">
      <Link href={`/shop/${p.slug}`} className="h-16 w-14 shrink-0 overflow-hidden rounded-xl bg-oat">
        <Bag product={p} className="h-full w-full" />
      </Link>
      <div className="min-w-0 flex-1">
        <p className="truncate text-sm font-bold">{p.name}</p>
        <p className="text-xs text-pine/75">
          {v.label} / {money(v.price)}
        </p>
      </div>
      <button
        onClick={() => {
          add({ slug: p.slug, variant: v.id, subscribe: false }, 1, false);
          setAdded(true);
        }}
        disabled={added}
        className={`press flex h-9 shrink-0 items-center gap-1 rounded-full px-3.5 text-xs font-bold ${
          added ? "bg-sage text-pine" : "bg-green text-oat hover:bg-pine"
        }`}
      >
        {added ? (
          <>
            <CheckIcon width={14} /> Added
          </>
        ) : (
          "Add to cart"
        )}
      </button>
    </div>
  );
}

export function ChatWidget() {
  const [open, setOpen] = useState(false);
  const [mode, setMode] = useState<"guest" | "member">("guest");
  const [msgs, setMsgs] = useState<Msg[]>([GREETING.guest]);
  const [input, setInput] = useState("");
  const [busy, setBusy] = useState(false);
  const [step, setStep] = useState(0);
  const [launching, setLaunching] = useState(false);
  const [family, setFamily] = useState<Crew[]>([]);
  const list = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLTextAreaElement>(null);
  const { setOpen: setCartOpen, count } = useCart();

  async function send(text: string) {
    const t = text.trim();
    if (!t || busy) return;
    const next: Msg[] = [...msgs, { role: "user", text: t }];
    setMsgs(next);
    setInput("");
    setStep(0);
    setBusy(true);
    try {
      const res = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ member: mode === "member", family, messages: next.slice(1).map(({ role, text }) => ({ role, text })) }),
      });
      if (!res.ok) throw new Error();
      const data = await res.json();
      if (mode === "guest" && data.household?.length) {
        setFamily(data.household);
        saveFamily(data.household);
      }
      setMsgs((m) => [...m, { role: "assistant", text: data.text, picks: data.picks }]);
    } catch {
      setMsgs((m) => [...m, { role: "assistant", text: "Sorry, I lost the signal. Try that again?" }]);
    } finally {
      setBusy(false);
    }
  }

  // ?family= from the HUDDLE Family app wins over what an earlier chat saved.
  useEffect(() => {
    const linked = parseFamily(takeParam("family"));
    if (linked.length) saveFamily(linked);
    const known = parseFamily(loadFamily());
    if (!known.length) return;
    // eslint-disable-next-line react-hooks/set-state-in-effect -- hydrate from storage once
    setFamily(known);
    setMsgs((m) => (m.length === 1 && m[0] === GREETING.guest ? [knownGreeting(known)] : m));
  }, []);

  const sendRef = useRef(send);
  useEffect(() => {
    sendRef.current = send;
  });

  useEffect(() => {
    const on = (e: Event) => {
      setOpen(true);
      const prompt = (e as CustomEvent<string | undefined>).detail;
      if (prompt) sendRef.current(prompt);
      else setTimeout(() => inputRef.current?.focus(), 250);
    };
    window.addEventListener(CHAT_EVENT, on);
    return () => window.removeEventListener(CHAT_EVENT, on);
  }, []);

  useEffect(() => {
    if (!busy) return;
    const id = setInterval(() => setStep((s) => Math.min(s + 1, THINKING.length - 1)), 2200);
    return () => clearInterval(id);
  }, [busy]);

  useEffect(() => {
    list.current?.scrollTo({ top: list.current.scrollHeight, behavior: "smooth" });
  }, [msgs, busy]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <>
      <button
        onClick={() => {
          if (launching) return;
          // Logo hops and spins while the button lifts, then the panel opens. Reduced motion opens at once.
          if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return setOpen(true);
          setLaunching(true);
          setTimeout(() => {
            setOpen(true);
            setLaunching(false);
          }, 320);
        }}
        className={`fab fixed bottom-5 right-5 z-[45] flex h-14 items-center gap-2.5 rounded-full bg-green pl-3 pr-5 font-bold text-oat hover:bg-pine md:bottom-8 md:right-8 ${
          open ? "pointer-events-none translate-y-2 opacity-0" : ""
        } ${launching ? "is-launching" : ""}`}
        aria-label="Open Huddle AI chat"
        aria-expanded={open}
      >
        <span className="fab-logo grid h-9 w-9 place-items-center rounded-full bg-oat">
          <svg viewBox="71 34 250 250" className="h-6 w-6" aria-hidden>
            <Symbol fill="var(--color-green)" />
          </svg>
        </span>
        Ask Huddle AI
      </button>

      <section
        role="dialog"
        aria-label="Huddle AI shopping assistant"
        inert={!open}
        className={`fixed inset-x-3 bottom-3 z-[45] flex max-h-[min(640px,calc(100dvh-1.5rem))] origin-bottom-right flex-col overflow-hidden rounded-[28px] bg-oat shadow-[0_20px_60px_rgb(30_59_39/0.3)] ring-1 ring-pine/10 sm:inset-x-auto sm:right-5 sm:w-[400px] md:bottom-8 md:right-8 ${
          open ? "scale-100 opacity-100" : "pointer-events-none translate-y-3 scale-95 opacity-0"
        }`}
        style={{ transition: "transform 260ms var(--ease-out), opacity 200ms ease" }}
      >
        <header className="on-green flex items-center gap-3 bg-green px-5 py-4 text-oat">
          <span key={open ? "open" : "closed"} className={`grid h-10 w-10 place-items-center rounded-full bg-oat ${open ? "logo-land" : ""}`}>
            <svg viewBox="71 34 250 250" className="h-7 w-7" aria-hidden>
              <Symbol fill="var(--color-green)" />
            </svg>
          </span>
          <div className="flex-1">
            <p className="display text-2xl leading-none">Huddle AI</p>
          </div>
          <div className="flex rounded-full bg-pine/40 p-0.5 text-xs font-bold" role="group" aria-label="Demo account">
            {(["guest", "member"] as const).map((m) => (
              <button
                key={m}
                onClick={() => {
                  if (m === mode || busy) return;
                  setMode(m);
                  setMsgs([m === "guest" && family.length ? knownGreeting(family) : GREETING[m]]);
                }}
                aria-pressed={mode === m}
                className={`press rounded-full px-3 py-1.5 capitalize ${mode === m ? "bg-oat text-green" : "text-oat/80 hover:text-oat"}`}
              >
                {m}
              </button>
            ))}
          </div>
          <button onClick={() => setOpen(false)} className="press grid h-9 w-9 place-items-center rounded-full hover:bg-oat/10" aria-label="Close chat">
            <CloseIcon />
          </button>
        </header>

        <div ref={list} className="flex-1 space-y-3 overflow-y-auto px-4 py-4" aria-live="polite">
          {msgs.map((m, i) => (
            <div key={i} className={m.role === "user" ? "flex justify-end" : "space-y-2"}>
              <p
                className={`max-w-[85%] whitespace-pre-wrap rounded-3xl px-4 py-2.5 text-[15px] leading-snug ${
                  m.role === "user" ? "rounded-br-lg bg-green text-oat" : "rounded-bl-lg bg-white text-pine"
                }`}
              >
                {m.text}
              </p>
              {m.picks?.map((p) => <PickCard key={p.slug} pick={p} />)}
              {m.picks && m.picks.length > 0 && (
                <button onClick={() => { setCartOpen(true); setOpen(false); }} className="text-xs font-bold text-green underline underline-offset-4">
                  View cart ({count})
                </button>
              )}
            </div>
          ))}
          {busy && (
            <div className="inline-flex items-center gap-2.5 rounded-3xl rounded-bl-lg bg-white px-4 py-2.5" role="status">
              <span className="flex gap-1" aria-hidden>
                {[0, 1, 2].map((d) => (
                  <span key={d} className="typing-dot h-1.5 w-1.5 rounded-full bg-green" style={{ animationDelay: `${d * 120}ms` }} />
                ))}
              </span>
              <span key={step} className="think-step text-[13px] font-bold text-pine/75">
                {THINKING[step]}
              </span>
            </div>
          )}
          {msgs.length === 1 && (
            <div className="flex flex-wrap gap-2 pt-1">
              {STARTERS[mode === "guest" && family.length ? "known" : mode].map((s) => (
                <button key={s} onClick={() => send(s)} className="press rounded-full border border-green/40 px-3 py-1.5 text-left text-[13px] font-bold text-green hover:bg-green hover:text-oat">
                  {s}
                </button>
              ))}
            </div>
          )}
        </div>

        <form
          onSubmit={(e) => {
            e.preventDefault();
            send(input);
          }}
          className="flex items-end gap-2 border-t border-pine/10 bg-oat p-3"
        >
          <label htmlFor="chat-input" className="sr-only">Message Huddle AI</label>
          <textarea
            id="chat-input"
            ref={inputRef}
            rows={1}
            value={input}
            maxLength={1000}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "Enter" && !e.shiftKey && !e.nativeEvent.isComposing) {
                e.preventDefault();
                send(input);
              }
            }}
            placeholder="Who's in your family?"
            className="max-h-28 min-h-11 flex-1 resize-none rounded-2xl bg-white px-4 py-2.5 text-[15px] outline-none ring-1 ring-pine/10 placeholder:text-pine/75 focus:ring-2 focus:ring-green"
          />
          <button
            type="submit"
            disabled={busy || !input.trim()}
            className="press grid h-11 w-11 shrink-0 place-items-center rounded-full bg-green text-oat hover:bg-pine disabled:opacity-40"
            aria-label="Send"
          >
            <SendIcon />
          </button>
        </form>
        <p className="bg-oat px-4 pb-3 text-center text-[11px] text-pine/75">AI can make mistakes. Not vet or nutrition advice.</p>
      </section>
    </>
  );
}
