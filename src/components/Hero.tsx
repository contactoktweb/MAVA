import Image from "next/image";
import Link from "next/link";
import { sedes, services, totalReviews, whatsappLink } from "@/data/site";
import { icon } from "./brand-paths";
import { IconWhatsApp, IconGoogle, Stars, IconArrow } from "./ui";

/*
  Hero de inicio.
  Idea: el monograma M de MAVA a gran escala sobre la fotografía, y la barra
  horizontal del logo convertida en un haz láser que atraviesa la pantalla
  y "toca" la M en el punto exacto de su barra (56,9 % de su altura).
*/

const CROSSBAR_Y = "56.9%";
const CROSSBAR_START = "11%";

const delay = (ms: number) => ({ animationDelay: `${ms}ms` });

export function Hero() {
  const [norte, chapinero] = sedes;
  const marquee = services.map((s) => s.name);

  return (
    <section className="relative isolate overflow-hidden bg-ink text-paper">
      {/* Fondo: retícula técnica + brillo láser */}
      <div aria-hidden className="hero-grid absolute inset-0 -z-10" />
      <div aria-hidden className="absolute -right-[10%] top-[10%] -z-10 h-[70vh] w-[70vh] rounded-full bg-laser/[0.09] blur-[140px]" />
      <div aria-hidden className="absolute -left-[20%] bottom-0 -z-10 h-[50vh] w-[60vw] rounded-full bg-white/[0.03] blur-[120px]" />

      <div className="container-x relative grid min-h-[100svh] items-center gap-10 pb-16 pt-[104px] lg:pt-[112px] lg:grid-cols-[1.08fr_1fr] lg:gap-6 lg:pb-32">
        {/* ------------------------------ Texto ------------------------------ */}
        <div className="relative z-10">
          <Link
            href="/odontologia-laser"
            className="hero-rise group inline-flex items-center gap-3 rounded-full border border-paper/15 bg-paper/[0.04] py-1.5 pl-2 pr-4 text-xs text-paper/80 backdrop-blur transition-colors hover:border-laser/50"
            style={delay(50)}
          >
            <span className="flex items-center gap-1.5 rounded-full bg-laser/15 px-2.5 py-1 text-[0.62rem] font-medium uppercase tracking-[0.18em] text-laser">
              <span className="relative flex h-1.5 w-1.5">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-laser opacity-70" />
                <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-laser" />
              </span>
              Láser Fotona
            </span>
            Exclusivo en Sede Norte
            <IconArrow width={14} height={14} className="transition-transform group-hover:translate-x-0.5" />
          </Link>

          <h1 className="mt-8">
            <span className="hero-rise eyebrow block text-paper/55" style={delay(150)}>
              Odontología especializada y láser dental en Bogotá
            </span>
            <span className="mt-6 block text-[3.1rem] leading-[0.95] tracking-[-0.02em] sm:text-[4.6rem] xl:text-[6rem]">
              <span className="hero-rise block" style={delay(250)}>La precisión</span>
              <span className="hero-rise block" style={delay(350)}>
                del <em className="hero-laser-text italic">láser</em>,
              </span>
              <span className="hero-rise block text-paper/90" style={delay(450)}>
                en tu sonrisa.
              </span>
            </span>
          </h1>

          <p className="hero-rise mt-8 max-w-[34rem] text-lg leading-relaxed text-paper/70" style={delay(600)}>
            Diseño de sonrisa, implantes, rehabilitación oral y ortodoncia en dos sedes. En Sede Norte, tecnología láser Fotona y escáner intraoral 3D: menos ruido, menos vibración y tratamientos más cómodos.
          </p>

          <div className="hero-rise mt-10 flex flex-wrap items-center gap-3" style={delay(720)}>
            <a href={whatsappLink(norte)} target="_blank" rel="noopener" className="btn-light group !pr-3">
              <IconWhatsApp /> Agendar valoración
              <span className="ml-1 flex h-8 w-8 items-center justify-center rounded-full bg-ink text-paper transition-transform group-hover:translate-x-0.5">
                <IconArrow width={15} height={15} />
              </span>
            </a>
            <a href="#sedes" className="btn-ghost-light">
              Elegir sede
            </a>
          </div>

          {/* Accesos rápidos a sedes */}
          <div className="hero-rise mt-12 hidden max-w-[34rem] grid-cols-2 gap-3 sm:grid" style={delay(850)}>
            {[norte, chapinero].map((s) => (
              <Link
                key={s.id}
                href={`/sedes/${s.slug}`}
                className={`group relative overflow-hidden rounded-2xl border p-4 transition-colors ${
                  s.hasLaser ? "border-laser/25 bg-laser/[0.05] hover:border-laser/60" : "border-paper/12 bg-paper/[0.03] hover:border-paper/40"
                }`}
              >
                <span className="flex items-center justify-between">
                  <span className="font-display text-xl">{s.shortName}</span>
                  <IconArrow width={15} height={15} className="text-paper/40 transition-all group-hover:translate-x-0.5 group-hover:text-paper" />
                </span>
                <span className="mt-1 block text-xs text-paper/55">{s.address.neighborhood}</span>
                <span className={`mt-3 block text-[0.68rem] uppercase tracking-[0.16em] ${s.hasLaser ? "text-laser" : "text-paper/45"}`}>
                  {s.hasLaser ? "General · Especializada · Láser" : "General · Especializada"}
                </span>
              </Link>
            ))}
          </div>
        </div>

        {/* ----------------------------- Visual ------------------------------ */}
        <div className="relative order-first mx-auto mt-12 aspect-[463/433] w-[86%] max-w-[480px] lg:order-none lg:mx-0 lg:ml-auto lg:mt-0 lg:w-full lg:max-w-[640px]">
          {/* Arco con fotografía */}
          <div
            className="hero-arch absolute bottom-[-6%] right-[4%] top-[-14%] w-[62%] overflow-hidden rounded-t-full rounded-b-[28px] ring-1 ring-paper/10"
            style={delay(200)}
          >
            <Image
              src="/images/laser-dental-procedimiento-vertical.webp"
              alt="Tratamiento con láser dental Fotona en MAVA Sede Norte, Bogotá"
              fill
              priority
              sizes="(min-width: 1024px) 26vw, 60vw"
              className="hero-zoom object-cover object-[45%_center] grayscale-[0.55]"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-ink/70 via-transparent to-ink/10" aria-hidden />
          </div>

          {/* Haz láser: entra desde el borde derecho (como la pieza de mano de la foto)
              y termina en la barra de la M */}
          <div
            aria-hidden
            className="pointer-events-none absolute z-20 h-[3px] -translate-y-1/2"
            style={{ top: CROSSBAR_Y, left: CROSSBAR_START, right: "-60vw" }}
          >
            <div className="hero-beam absolute inset-0 origin-right" style={delay(900)} />
            <div className="hero-beam-pulse absolute inset-y-0 w-40" />
            <span className="hero-tip absolute left-0 top-1/2 h-3 w-3 -translate-x-1/2 -translate-y-1/2 rounded-full bg-laser" style={delay(1500)} />
          </div>

          {/* Monograma M */}
          <svg
            viewBox={icon.viewBox}
            aria-hidden
            className="hero-mono absolute inset-0 z-10 h-full w-full text-paper mix-blend-difference"
            style={delay(350)}
          >
            <path fillRule="evenodd" d={icon.d} fill="currentColor" />
          </svg>

          {/* Tarjeta: reseñas */}
          <div
            className="hero-float absolute -bottom-8 -left-[6%] z-30 rounded-2xl border border-paper/10 bg-ink-2/80 p-3 pr-4 sm:p-4 sm:pr-5 shadow-2xl shadow-black/40 backdrop-blur-xl sm:bottom-[6%] sm:left-[-4%]"
            style={delay(1100)}
          >
            <div className="flex items-center gap-3">
              <IconGoogle width={24} height={24} />
              <span className="font-display text-3xl leading-none">5,0</span>
              <span>
                <Stars />
                <span className="block text-[0.7rem] text-paper/55">{totalReviews} reseñas en Google</span>
              </span>
            </div>
          </div>

          {/* Tarjeta: tecnología */}
          <div
            className="hero-float absolute right-0 top-[-4%] z-30 hidden rounded-2xl border border-laser/25 bg-ink-2/80 px-4 py-3 shadow-2xl shadow-black/40 backdrop-blur-xl sm:block"
            style={delay(1250)}
          >
            <p className="text-[0.62rem] uppercase tracking-[0.2em] text-laser">Tecnología</p>
            <p className="mt-1 font-display text-lg leading-tight">
              Láser Fotona
              <br />+ Escáner 3D
            </p>
          </div>
        </div>
      </div>

      {/* Indicador de scroll */}
      <a
        href="#sedes"
        aria-label="Bajar a nuestras sedes"
        className="absolute bottom-24 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-2 text-[0.6rem] uppercase tracking-[0.3em] text-paper/40 hover:text-paper/80 lg:flex"
      >
        Descubre
        <span className="relative h-10 w-px overflow-hidden bg-paper/15">
          <span className="hero-scroll absolute inset-x-0 top-0 h-4 bg-paper" />
        </span>
      </a>

      {/* Marquesina de tratamientos */}
      <div className="relative border-t border-paper/10 bg-ink/60 py-5 backdrop-blur" aria-hidden>
        <div className="flex w-max animate-marquee gap-10 whitespace-nowrap pr-10 font-display text-2xl italic text-paper/45">
          {[...marquee, ...marquee].map((name, i) => (
            <span key={i} className="flex items-center gap-10">
              {name}
              <span className="h-1.5 w-1.5 rounded-full bg-laser/70 shadow-[0_0_10px_var(--color-laser)]" />
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
