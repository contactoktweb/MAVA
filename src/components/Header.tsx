"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { LogoIcon, LogoWordmark, IconWhatsApp } from "./ui";

const nav = [
  { href: "/sedes", label: "Sedes" },
  { href: "/servicios", label: "Servicios" },
  { href: "/odontologia-laser", label: "Odontología láser" },
  { href: "/especialistas", label: "Equipo" },
  { href: "/casos-de-exito", label: "Casos" },
  { href: "/resenas", label: "Reseñas" },
  { href: "/contactanos", label: "Contacto" },
];

export function Header({ whatsappHref }: { whatsappHref: string }) {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
  }, [open]);

  const isActive = (href: string) => pathname === href || pathname.startsWith(href + "/");
  // En el inicio el hero es claro: el encabezado arranca en tinta y pasa a oscuro al hacer scroll.
  const light = pathname === "/" && !scrolled && !open;

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${
        light
          ? "bg-paper/80 text-ink backdrop-blur-xl"
          : scrolled || open
            ? "bg-ink/92 text-paper shadow-[0_1px_0_rgb(255_255_255/0.06)] backdrop-blur-xl"
            : "bg-gradient-to-b from-ink/70 to-transparent text-paper"
      }`}
    >
      <div className="container-x flex h-[72px] items-center justify-between gap-6">
        <Link href="/" className="flex items-center gap-3" aria-label="MAVA Tecnología Dental, inicio" onClick={() => setOpen(false)}>
          <LogoIcon className="h-9 w-auto" />
          <span className={`hidden h-8 w-px sm:block ${light ? "bg-ink/20" : "bg-paper/20"}`} aria-hidden />
          <LogoWordmark className="hidden h-8 w-auto sm:block" />
        </Link>

        <nav aria-label="Principal" className="hidden lg:block">
          <ul className="flex items-center gap-7 text-[0.82rem] tracking-wide">
            {nav.map((n) => (
              <li key={n.href}>
                <Link
                  href={n.href}
                  className={`relative py-2 transition-colors ${
                    light
                      ? isActive(n.href) ? "text-ink" : "text-ink/60 hover:text-ink"
                      : isActive(n.href) ? "text-paper" : "text-paper/65 hover:text-paper"
                  }`}
                  aria-current={isActive(n.href) ? "page" : undefined}
                >
                  {n.label}
                  {isActive(n.href) && <span className="absolute inset-x-0 -bottom-0.5 h-px bg-laser" aria-hidden />}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex items-center gap-3">
          <a
            href={whatsappHref}
            target="_blank"
            rel="noopener"
            className={`${light ? "btn-dark" : "btn-light"} hidden !px-5 !py-2.5 sm:inline-flex`}
          >
            <IconWhatsApp width={16} height={16} />
            Agendar valoración
          </a>
          <button
            type="button"
            className="relative h-10 w-10 lg:hidden"
            aria-label={open ? "Cerrar menú" : "Abrir menú"}
            aria-expanded={open}
            aria-controls="mobile-nav"
            onClick={() => setOpen((v) => !v)}
          >
            <span className={`absolute left-2 right-2 h-px transition-all duration-300 ${light ? "bg-ink" : "bg-paper"} ${open ? "top-1/2 rotate-45" : "top-[14px]"}`} />
            <span className={`absolute left-2 right-2 top-1/2 h-px transition-opacity ${light ? "bg-ink" : "bg-paper"} ${open ? "opacity-0" : ""}`} />
            <span className={`absolute left-2 right-2 h-px transition-all duration-300 ${light ? "bg-ink" : "bg-paper"} ${open ? "top-1/2 -rotate-45" : "bottom-[14px]"}`} />
          </button>
        </div>
      </div>

      <div
        id="mobile-nav"
        className={`fixed inset-x-0 top-[72px] bottom-0 bg-ink transition-all duration-500 lg:hidden ${
          open ? "visible opacity-100" : "invisible opacity-0"
        }`}
      >
        <nav aria-label="Móvil" className="container-x flex h-full flex-col justify-between py-10">
          <ul className="space-y-1">
            {nav.map((n) => (
              <li key={n.href}>
                <Link
                  href={n.href}
                  onClick={() => setOpen(false)}
                  className="flex items-center justify-between border-b border-paper/10 py-4 font-display text-3xl"
                >
                  {n.label}
                  <span className="text-sm text-paper/40">→</span>
                </Link>
              </li>
            ))}
          </ul>
          <a href={whatsappHref} target="_blank" rel="noopener" className="btn-light w-full">
            <IconWhatsApp /> Agendar valoración por WhatsApp
          </a>
        </nav>
      </div>
    </header>
  );
}
