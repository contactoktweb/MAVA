"use client";

import { useEffect, useRef, useState } from "react";
import { IconWhatsApp } from "./ui";

type Option = { label: string; detail: string; href: string; laser?: boolean };

export function WhatsAppFloat({ options }: { options: Option[] }) {
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;
    const close = (e: MouseEvent | KeyboardEvent) => {
      if (e instanceof KeyboardEvent ? e.key === "Escape" : !ref.current?.contains(e.target as Node)) setOpen(false);
    };
    document.addEventListener("mousedown", close);
    document.addEventListener("keydown", close);
    return () => {
      document.removeEventListener("mousedown", close);
      document.removeEventListener("keydown", close);
    };
  }, [open]);

  return (
    <div ref={ref} className="fixed bottom-5 right-5 z-40 flex flex-col items-end gap-3 sm:bottom-7 sm:right-7">
      <div
        role="dialog"
        aria-label="Elige tu sede"
        className={`w-[290px] origin-bottom-right rounded-2xl border border-ink/10 bg-paper p-2 shadow-2xl shadow-ink/20 transition-all duration-300 ${
          open ? "scale-100 opacity-100" : "pointer-events-none scale-95 opacity-0"
        }`}
      >
        <p className="px-3 pb-2 pt-3 text-xs uppercase tracking-[0.2em] text-stone">¿A qué sede escribimos?</p>
        {options.map((o) => (
          <a
            key={o.href}
            href={o.href}
            target="_blank"
            rel="noopener"
            className="flex items-center justify-between rounded-xl px-3 py-3 transition-colors hover:bg-bone"
            onClick={() => setOpen(false)}
          >
            <span>
              <span className="block text-sm font-medium text-ink">{o.label}</span>
              <span className="block text-xs text-stone">{o.detail}</span>
            </span>
            {o.laser && <span className="rounded-full bg-ink px-2 py-0.5 text-[0.6rem] uppercase tracking-widest text-laser">Láser</span>}
          </a>
        ))}
      </div>
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-expanded={open}
        aria-label="Escríbenos por WhatsApp"
        className="flex h-14 w-14 items-center justify-center rounded-full bg-[#25D366] text-white shadow-lg shadow-ink/25 transition-transform hover:scale-105"
      >
        <IconWhatsApp width={28} height={28} />
      </button>
    </div>
  );
}
