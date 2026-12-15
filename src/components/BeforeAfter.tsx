"use client";

import Image from "next/image";
import { useState } from "react";

export function BeforeAfter({ before, after, title }: { before: string; after: string; title: string }) {
  const [pos, setPos] = useState(50);
  return (
    <figure className="group">
      <div className="relative aspect-[16/9] overflow-hidden rounded-2xl bg-ink-2 select-none">
        <Image src={after} alt={`${title}: después del tratamiento`} fill sizes="(min-width: 1024px) 40vw, 100vw" className="object-cover" />
        <div className="absolute inset-0" style={{ clipPath: `inset(0 ${100 - pos}% 0 0)` }}>
          <Image src={before} alt={`${title}: antes del tratamiento`} fill sizes="(min-width: 1024px) 40vw, 100vw" className="object-cover" />
        </div>
        <div className="pointer-events-none absolute inset-y-0" style={{ left: `${pos}%` }} aria-hidden>
          <div className="absolute inset-y-0 -translate-x-1/2 w-px bg-laser shadow-[0_0_14px_var(--color-laser)]" />
          <div className="absolute top-1/2 flex h-10 w-10 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border border-laser/60 bg-ink/70 text-xs text-paper backdrop-blur">
            ⟷
          </div>
        </div>
        <span className="pointer-events-none absolute left-3 top-3 rounded-full bg-ink/70 px-3 py-1 text-[0.65rem] uppercase tracking-[0.2em] text-paper backdrop-blur">Antes</span>
        <span className="pointer-events-none absolute right-3 top-3 rounded-full bg-paper/85 px-3 py-1 text-[0.65rem] uppercase tracking-[0.2em] text-ink backdrop-blur">Después</span>
        <input
          type="range"
          min={0}
          max={100}
          value={pos}
          onChange={(e) => setPos(Number(e.target.value))}
          aria-label={`Comparar antes y después: ${title}`}
          className="absolute inset-0 h-full w-full cursor-ew-resize opacity-0"
        />
      </div>
      <figcaption className="mt-4 flex items-center justify-between text-sm">
        <span className="font-display text-lg">{title}</span>
        <span className="text-stone">Desliza para comparar</span>
      </figcaption>
    </figure>
  );
}
