"use client";

import Image from "next/image";
import { useState } from "react";
import type { Photo } from "@/lib/products";

export function Gallery({ photos }: { photos: Photo[] }) {
  const [i, setI] = useState(0);
  return (
    <div className="lg:sticky lg:top-24 lg:col-span-7 lg:self-start">
      <div className="relative aspect-square overflow-hidden rounded-[32px] bg-[#f6f1e7]">
        <Image key={photos[i].src} src={photos[i].src} alt={photos[i].alt} fill priority={i === 0} sizes="(min-width: 1024px) 58vw, 100vw" className="animate-[fade_300ms_ease-out] object-contain" />
      </div>
      {photos.length > 1 && (
        <ul className="mt-3 flex gap-3 overflow-x-auto no-scrollbar">
          {photos.map((ph, n) => (
            <li key={ph.src} className="shrink-0">
              <button
                onClick={() => setI(n)}
                aria-label={`Show photo ${n + 1}: ${ph.alt}`}
                aria-current={n === i}
                className={`press relative block h-20 w-20 overflow-hidden rounded-2xl bg-[#f6f1e7] ring-2 md:h-24 md:w-24 ${n === i ? "ring-green" : "ring-transparent hover:ring-pine/25"}`}
              >
                <Image src={ph.src} alt="" fill sizes="96px" className="object-cover" />
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
