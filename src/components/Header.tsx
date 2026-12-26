"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { LogoIcon, LogoWordmark, IconWhatsApp, IconArrow, IconPin } from "./ui";

const nav = [
  { href: "/sedes", label: "Sedes", hint: "Norte y Chapinero" },
  { href: "/servicios", label: "Servicios", hint: "General y especializada" },
  { href: "/odontologia-laser", label: "Odontología láser", hint: "Exclusivo Sede Norte", laser: true },
  { href: "/especialistas", label: "Equipo", hint: "Quiénes somos" },
  { href: "/casos-de-exito", label: "Casos", hint: "Antes y después" },
  { href: "/resenas", label: "Reseñas", hint: "" },
  { href: "/contactanos", label: "Contacto", hint: "Agenda tu valoración" },
];

export type HeaderSede = { id: string; name: string; detail: string; href: string; laser?: boolean };

export function Header({ whatsappHref, sedes, rating }: { whatsappHref: string; sedes: HeaderSede[]; rating: string }) {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Bloquea el scroll del fondo y cierra con Escape mientras el menú está abierto.
  useEffect(() => {
    if (!open) return;
    const html = document.documentElement;
    const prev = html.style.overflow;
    html.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => {
      html.style.overflow = prev;
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);

  // Cierra el menú al cambiar de página (ajuste de estado durante el render).
  const [lastPath, setLastPath] = useState(pathname);
  if (pathname !== lastPath) {
    setLastPath(pathname);
    setOpen(false);
  }

  const isActive = (href: string) => pathname === href || pathname.startsWith(href + "/");

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-50 text-paper transition-[background-color,box-shadow] duration-500 ${
          open
            ? "bg-ink"
            : scrolled
              ? "bg-ink/92 shadow-[0_1px_0_rgb(255_255_255/0.06)] backdrop-blur-xl"
              : "bg-gradient-to-b from-ink/70 to-transparent"
        }`}
      >
        <div className="container-x flex h-[72px] items-center justify-between gap-6">
          <Link href="/" className="flex items-center gap-3" aria-label="MAVA Tecnología Dental, inicio">
            <LogoIcon className="h-8 w-auto sm:h-9" />
            <span className="h-7 w-px bg-paper/20 sm:h-8" aria-hidden />
            <LogoWordmark className="h-7 w-auto sm:h-8" />
          </Link>

          <nav aria-label="Principal" className="hidden lg:block">
            <ul className="flex items-center gap-7 text-[0.82rem] tracking-wide">
              {nav.map((n) => (
                <li key={n.href}>
                  <Link
                    href={n.href}
                    className={`relative py-2 transition-colors hover:text-paper ${isActive(n.href) ? "text-paper" : "text-paper/65"}`}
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
            <a href={whatsappHref} target="_blank" rel="noopener" className="btn-light hidden !px-5 !py-2.5 sm:inline-flex">
              <IconWhatsApp width={16} height={16} />
              Agendar valoración
            </a>
            <button
              type="button"
              className="group flex h-11 items-center gap-3 rounded-full border border-paper/15 pl-4 pr-3 text-xs uppercase tracking-[0.18em] transition-colors hover:border-paper/40 lg:hidden"
              aria-label={open ? "Cerrar menú" : "Abrir menú"}
              aria-expanded={open}
              aria-controls="mobile-nav"
              onClick={() => setOpen((v) => !v)}
            >
              <span className="hidden min-[380px]:inline">{open ? "Cerrar" : "Menú"}</span>
              <span className="relative h-3 w-5" aria-hidden>
                <span className={`absolute left-0 h-px w-5 bg-paper transition-all duration-300 ${open ? "top-1/2 rotate-45" : "top-0"}`} />
                <span className={`absolute right-0 top-1/2 h-px bg-paper transition-all duration-300 ${open ? "w-0 opacity-0" : "w-3.5"}`} />
                <span className={`absolute left-0 h-px w-5 bg-paper transition-all duration-300 ${open ? "top-1/2 -rotate-45" : "top-full"}`} />
              </span>
            </button>
          </div>
        </div>
      </header>

      {/* Menú móvil: capa propia, fuera del header (el backdrop-blur del header
          crearía un contenedor para los elementos fixed y lo dejaría sin fondo). */}
      <div
        id="mobile-nav"
        role="dialog"
        aria-modal="true"
        aria-label="Menú"
        className={`fixed inset-0 z-[45] flex flex-col bg-ink text-paper transition-[opacity,visibility] duration-500 lg:hidden ${
          open ? "visible opacity-100" : "invisible opacity-0"
        }`}
      >
        <div aria-hidden className="pointer-events-none absolute -right-32 top-24 h-80 w-80 rounded-full bg-laser/10 blur-[100px]" />
        <nav aria-label="Móvil" className="relative flex-1 overflow-y-auto pt-[88px]">
          <ul className="container-x">
            {nav.map((n, i) => (
              <li
                key={n.href}
                className={`border-b border-paper/10 transition-all duration-500 ${open ? "translate-y-0 opacity-100" : "translate-y-3 opacity-0"}`}
                style={{ transitionDelay: open ? `${80 + i * 45}ms` : "0ms" }}
              >
                <Link
                  href={n.href}
                  onClick={() => setOpen(false)}
                  aria-current={isActive(n.href) ? "page" : undefined}
                  className="group flex items-center gap-4 py-4"
                >
                  <span className="w-6 text-[0.65rem] tabular-nums text-paper/35">0{i + 1}</span>
                  <span className="flex-1">
                    <span className={`block font-display text-[1.7rem] leading-tight ${isActive(n.href) ? "text-paper" : "text-paper/85"}`}>
                      {n.label}
                    </span>
                    <span className={`mt-0.5 flex items-center gap-2 text-xs ${n.laser ? "text-laser" : "text-paper/45"}`}>
                      {n.laser && <span className="h-1.5 w-1.5 rounded-full bg-laser shadow-[0_0_8px_var(--color-laser)]" />}
                      {n.hint || `${rating} en Google`}
                    </span>
                  </span>
                  <IconArrow
                    className={`shrink-0 transition-all group-hover:translate-x-1 ${isActive(n.href) ? "text-laser" : "text-paper/30"}`}
                  />
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        {/* Agendar por sede */}
        <div
          className={`relative border-t border-paper/10 bg-ink-2 pb-[max(1.25rem,env(safe-area-inset-bottom))] pt-5 transition-all duration-500 ${
            open ? "translate-y-0 opacity-100" : "translate-y-4 opacity-0"
          }`}
          style={{ transitionDelay: open ? "400ms" : "0ms" }}
        >
          <div className="container-x">
            <p className="text-[0.65rem] uppercase tracking-[0.22em] text-paper/45">Agenda por WhatsApp</p>
            <div className="mt-3 grid grid-cols-2 gap-3">
              {sedes.map((s) => (
                <a
                  key={s.id}
                  href={s.href}
                  target="_blank"
                  rel="noopener"
                  className={`rounded-2xl p-4 transition-colors ${s.laser ? "bg-paper text-ink hover:bg-white" : "border border-paper/15 hover:border-paper/40"}`}
                >
                  <span className="flex items-center justify-between">
                    <span className="font-display text-lg leading-none">{s.name}</span>
                    <IconWhatsApp width={16} height={16} />
                  </span>
                  <span className={`mt-2 flex items-start gap-1.5 text-[0.7rem] leading-snug ${s.laser ? "text-graphite" : "text-paper/55"}`}>
                    <IconPin width={12} height={12} className="mt-px shrink-0" />
                    {s.detail}
                  </span>
                </a>
              ))}
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
