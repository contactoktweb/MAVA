import Image from "next/image";
import Link from "next/link";
import { sedes, totalReviews, whatsappLink } from "@/data/site";
import { IconWhatsApp, IconGoogle, Stars, IconArrow } from "./ui";

/*
  Hero de inicio — dirección editorial clara.
  Tipografía grande en negro con fotografías reales de MAVA en "píldoras"
  dentro del titular, y un panel panorámico que alterna fotos de la clínica.
*/

const slides = [
  { src: "/images/laser-fotona-tratamiento-dental-bogota.webp", alt: "Tratamiento con láser dental Fotona en MAVA Sede Norte", pos: "object-[60%_45%]" },
  { src: "/images/dra-andrea-cardenas-clinica.webp", alt: "Dra. Andrea Cárdenas en un consultorio de MAVA Tecnología Dental", pos: "object-[50%_35%]" },
  { src: "/images/escaner-intraoral-3d-valoracion.webp", alt: "Valoración con escáner intraoral 3D en MAVA Sede Norte", pos: "object-[50%_40%]" },
  { src: "/images/clinica-mava-sede-norte-recepcion.webp", alt: "Recepción de MAVA Tecnología Dental Sede Norte", pos: "object-[50%_55%]" },
];

const delay = (ms: number) => ({ animationDelay: `${ms}ms` });

function Pill({ src, alt, className = "", pos = "object-center" }: { src: string; alt: string; className?: string; pos?: string }) {
  return (
    <span
      className={`relative mx-[0.12em] inline-block h-[0.78em] w-[1.75em] overflow-hidden rounded-full align-[-0.04em] ring-1 ring-ink/10 ${className}`}
    >
      <Image src={src} alt={alt} fill sizes="220px" className={`object-cover ${pos}`} priority />
    </span>
  );
}

export function Hero() {
  const [norte, chapinero] = sedes;

  return (
    <section className="relative overflow-hidden bg-paper pt-[72px] text-ink">
      <div className="container-x pb-8 pt-12 sm:pt-16 lg:pb-10 lg:pt-14">
        {/* Fila superior: etiqueta + valoración */}
        <div className="hero-rise flex flex-wrap items-center justify-between gap-4" style={delay(50)}>
          <p className="eyebrow flex items-center gap-3 text-stone">
            <span aria-hidden className="h-px w-8 bg-ink/30" />
            Clínica dental · Bogotá
          </p>
          <a
            href="#resenas"
            className="flex items-center gap-2.5 rounded-full border border-ink/10 bg-white/70 py-1.5 pl-2 pr-4 text-xs text-graphite backdrop-blur transition-colors hover:border-ink/30"
          >
            <IconGoogle width={18} height={18} />
            <span className="font-medium text-ink">5,0</span>
            <Stars />
            <span className="hidden sm:inline">{totalReviews} reseñas</span>
          </a>
        </div>

        <div className="mt-10 grid gap-10 lg:mt-12 lg:grid-cols-[1fr_330px] lg:items-end lg:gap-12">
        {/* Titular */}
        <h1 className=" text-[2.65rem] leading-[1.02] tracking-[-0.025em] sm:text-[4.4rem] lg:text-[5.2rem] xl:text-[6rem]">
          <span className="hero-rise block" style={delay(120)}>
            Odontología
            <Pill src="/images/dra-andrea-cardenas.webp" alt="" pos="object-[50%_22%]" className="hidden sm:inline-block" />
            especializada
          </span>
          <span className="hero-rise block" style={delay(220)}>
            y{" "}
            <em className="relative italic">
              láser dental
              <span aria-hidden className="hero-underline absolute -bottom-[0.06em] left-0 right-0 h-[2px] origin-left rounded-full" />
            </em>
            <Pill src="/images/laser-dental-procedimiento-vertical.webp" alt="" pos="object-[50%_60%]" />
          </span>
          <span className="hero-rise block text-ink/90" style={delay(320)}>
            en Bogotá.
          </span>
        </h1>

        {/* Texto + acciones */}
        <div className="grid gap-8 lg:pb-3">
          <p className="hero-rise max-w-xl text-lg leading-relaxed text-graphite lg:text-base" style={delay(450)}>
            Diseño de sonrisa, implantes, rehabilitación oral y ortodoncia en{" "}
            <Link href="/sedes/norte" className="text-ink underline decoration-ink/25 underline-offset-4 hover:decoration-ink">Sede Norte</Link> y{" "}
            <Link href="/sedes/chapinero" className="text-ink underline decoration-ink/25 underline-offset-4 hover:decoration-ink">Sede Chapinero</Link>.
            En Norte, además, láser Fotona y escáner intraoral 3D.
          </p>
          <div className="hero-rise flex flex-wrap items-center gap-3" style={delay(550)}>
            <a href={whatsappLink(norte)} target="_blank" rel="noopener" className="btn-dark group !py-3 !pl-6 !pr-3">
              <IconWhatsApp /> Agendar valoración
              <span className="ml-1 flex h-8 w-8 items-center justify-center rounded-full bg-paper text-ink transition-transform group-hover:translate-x-0.5">
                <IconArrow width={15} height={15} />
              </span>
            </a>
            <a href="#sedes" className="btn-ghost-dark">
              Ver sedes
            </a>
          </div>
        </div>
        </div>
      </div>

      {/* Panel panorámico con fotos reales */}
      <div className="container-x pb-16 sm:pb-24">
        <div className="hero-panel relative aspect-[4/5] overflow-hidden rounded-[28px] bg-ink sm:aspect-[16/9] lg:aspect-[16/6.4]" style={delay(500)}>
          {slides.map((s, i) => (
            <div key={s.src} className="hero-slide absolute inset-0" style={{ animationDelay: `${i * 6 - 1.2}s` }}>
              <Image
                src={s.src}
                alt={s.alt}
                fill
                priority={i === 0}
                sizes="(min-width: 1280px) 1240px, 100vw"
                className={`hero-kenburns object-cover ${s.pos}`}
              />
            </div>
          ))}
          <div aria-hidden className="absolute inset-0 bg-gradient-to-t from-ink/75 via-ink/10 to-transparent" />

          {/* Tarjetas sobre el panel */}
          <div className="absolute inset-x-4 bottom-4 flex flex-col gap-3 sm:inset-x-6 sm:bottom-6 lg:flex-row lg:items-end lg:justify-between">
            <Link
              href="/odontologia-laser"
              className="group flex max-w-md items-center gap-4 rounded-2xl bg-paper/90 p-4 pr-5 backdrop-blur-xl transition-colors hover:bg-paper"
            >
              <span className="relative flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-ink">
                <span className="absolute h-3 w-3 animate-ping rounded-full bg-laser/60" />
                <span className="relative h-2 w-2 rounded-full bg-laser shadow-[0_0_10px_var(--color-laser)]" />
              </span>
              <span>
                <span className="block text-[0.62rem] uppercase tracking-[0.2em] text-stone">Exclusivo Sede Norte</span>
                <span className="block font-display text-lg leading-tight">Láser Fotona y escáner intraoral 3D</span>
              </span>
              <IconArrow className="ml-auto shrink-0 transition-transform group-hover:translate-x-1" />
            </Link>

            <div className="grid grid-cols-2 gap-3">
              {[norte, chapinero].map((s) => (
                <Link
                  key={s.id}
                  href={`/sedes/${s.slug}`}
                  className="group rounded-2xl border border-paper/20 bg-ink/45 p-4 text-paper backdrop-blur-xl transition-colors hover:bg-ink/65"
                >
                  <span className="flex items-center justify-between gap-6">
                    <span className="font-display text-lg leading-none">{s.shortName}</span>
                    <IconArrow width={15} height={15} className="text-paper/60 transition-transform group-hover:translate-x-0.5" />
                  </span>
                  <span className="mt-1.5 block text-xs text-paper/65">{s.address.neighborhood}</span>
                </Link>
              ))}
            </div>
          </div>

          {/* Indicador de diapositivas */}
          <div aria-hidden className="absolute right-6 top-6 hidden gap-1.5 sm:flex">
            {slides.map((s, i) => (
              <span key={s.src} className="relative h-[3px] w-8 overflow-hidden rounded-full bg-paper/25">
                <span className="hero-progress absolute inset-0 origin-left bg-paper" style={{ animationDelay: `${i * 6 - 1.2}s` }} />
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
