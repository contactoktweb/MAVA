import Image from "next/image";
import Link from "next/link";
import { sedes, totalReviews, whatsappLink } from "@/data/site";
import { IconWhatsApp, IconGoogle, Stars, IconArrow } from "./ui";

/*
  Hero de inicio — cinematográfico a pantalla completa.
  Fotografías reales de MAVA a sangre, con transición lenta entre ellas,
  titular en blanco y una barra inferior con los datos clave.
*/

const SLIDE = 7; // segundos por foto
const slides = [
  { src: "/images/laser-fotona-tratamiento-dental-bogota.webp", alt: "Tratamiento con láser dental Fotona en MAVA Sede Norte", pos: "object-[68%_40%]", label: "Láser Fotona", sub: "Sede Norte" },
  { src: "/images/dra-andrea-cardenas-clinica.webp", alt: "Dra. Andrea Cárdenas en un consultorio de MAVA Tecnología Dental", pos: "object-[62%_30%]", label: "Especialistas", sub: "Norte y Chapinero" },
  { src: "/images/escaner-intraoral-3d-valoracion.webp", alt: "Valoración con escáner intraoral 3D en MAVA Sede Norte", pos: "object-[55%_40%]", label: "Escáner 3D", sub: "Sede Norte" },
  { src: "/images/clinica-mava-sede-norte-recepcion.webp", alt: "Recepción de MAVA Tecnología Dental Sede Norte", pos: "object-[50%_55%]", label: "Espacios", sub: "Diseñados para ti" },
];
const total = SLIDE * slides.length;
const slideDelay = (i: number) => ({ animationDelay: `${i * SLIDE - 1.4}s`, animationDuration: `${total}s` });
const delay = (ms: number) => ({ animationDelay: `${ms}ms` });

export function Hero() {
  const [norte] = sedes;

  return (
    <section className="relative isolate flex min-h-[100svh] flex-col overflow-hidden bg-ink text-paper">
      {/* Fotografías a sangre */}
      <div className="absolute inset-0 -z-10">
        {slides.map((s, i) => (
          <div key={s.src} className="hero-slide absolute inset-0" style={slideDelay(i)}>
            <Image
              src={s.src}
              alt={s.alt}
              fill
              priority={i === 0}
              sizes="100vw"
              quality={85}
              className={`hero-kenburns object-cover ${s.pos}`}
              style={{ animationDuration: `${total}s` }}
            />
          </div>
        ))}
        {/* Velos para legibilidad */}
        <div aria-hidden className="absolute inset-0 bg-gradient-to-r from-ink/85 via-ink/45 to-ink/5" />
        <div aria-hidden className="absolute inset-0 bg-gradient-to-t from-ink via-ink/20 to-ink/40" />
      </div>

      {/* Contenido */}
      <div className="container-x flex flex-1 flex-col justify-end pb-10 pt-[120px] sm:pb-14">
        <div className="grid items-end gap-10 lg:grid-cols-[1fr_240px]">
          <div className="max-w-[52rem]">
            <div className="hero-rise flex gap-3" style={delay(100)}>
              <span aria-hidden className="mt-[0.45rem] h-px w-8 shrink-0 bg-paper/50" />
              <p className="eyebrow leading-relaxed text-paper/75">
                <span className="block">Clínica dental en Bogotá</span>
                <span className="block text-paper/55">Sede Norte · Sede Chapinero</span>
              </p>
            </div>
            <h1 className="mt-6 text-[2.9rem] leading-[0.98] tracking-[-0.02em] sm:text-[4.6rem] lg:text-[5.6rem] xl:text-[6.2rem]">
              <span className="hero-rise block" style={delay(200)}>Odontología</span>
              <span className="hero-rise block" style={delay(300)}>especializada y</span>
              <span className="hero-rise block" style={delay(400)}>
                <em className="relative inline-block italic">
                  láser dental
                  <span aria-hidden className="hero-underline absolute -bottom-[0.04em] left-0 right-0 h-[3px] origin-left rounded-full" />
                </em>
                <span className="text-paper/85"> en Bogotá.</span>
              </span>
            </h1>
            <p className="hero-rise mt-7 max-w-xl text-lg leading-relaxed text-paper/80" style={delay(550)}>
              Diseño de sonrisa, implantes, rehabilitación oral y ortodoncia en dos sedes. En Sede Norte, además, tecnología láser Fotona y escáner intraoral 3D.
            </p>
            <div className="hero-rise mt-9 flex flex-wrap items-center gap-3" style={delay(680)}>
              <a href={whatsappLink(norte)} target="_blank" rel="noopener" className="btn-light group !py-3 !pl-6 !pr-3">
                <IconWhatsApp /> Agendar valoración
                <span className="ml-1 flex h-8 w-8 items-center justify-center rounded-full bg-ink text-paper transition-transform group-hover:translate-x-0.5">
                  <IconArrow width={15} height={15} />
                </span>
              </a>
              <a href="#sedes" className="btn-ghost-light backdrop-blur-sm">
                Conocer las sedes
              </a>
            </div>
          </div>

          {/* Índice de fotos, sincronizado con la transición */}
          <ol aria-hidden className="hero-rise hidden space-y-5 lg:block" style={delay(800)}>
            {slides.map((s, i) => (
              <li key={s.src} className="flex items-center gap-4">
                <span className="relative h-11 w-[2px] overflow-hidden rounded-full bg-paper/20">
                  <span className="hero-progress-v absolute inset-0 origin-top bg-paper" style={slideDelay(i)} />
                </span>
                <span className="hero-caption" style={slideDelay(i)}>
                  <span className="block text-[0.62rem] tracking-[0.2em] text-paper/60">0{i + 1}</span>
                  <span className="block font-display text-lg leading-tight">{s.label}</span>
                  <span className="block text-xs text-paper/60">{s.sub}</span>
                </span>
              </li>
            ))}
          </ol>
        </div>
      </div>

      {/* Barra de datos clave */}
      <div className="hero-rise border-t border-paper/15 bg-ink/40 backdrop-blur-md" style={delay(900)}>
        <div className="container-x grid grid-cols-2 divide-paper/15 lg:grid-cols-4 lg:divide-x">
          <a href="#resenas" className="flex items-center gap-3 py-5 lg:pr-8">
            <IconGoogle width={22} height={22} />
            <span>
              <span className="flex items-center gap-2">
                <span className="font-display text-xl leading-none">5,0</span>
                <Stars />
              </span>
              <span className="block text-xs text-paper/60">{totalReviews} reseñas en Google</span>
            </span>
          </a>
          <Link href="/odontologia-laser" className="group flex items-center gap-3 py-5 lg:px-8">
            <span className="relative flex h-2 w-2 shrink-0">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-laser opacity-70" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-laser" />
            </span>
            <span>
              <span className="block font-display text-lg leading-tight">Láser Fotona</span>
              <span className="block text-xs text-paper/60 group-hover:text-paper">Exclusivo Sede Norte</span>
            </span>
          </Link>
          <Link href="/servicios/escaner-dental" className="group hidden py-5 lg:block lg:px-8">
            <span className="block font-display text-lg leading-tight">Escáner intraoral 3D</span>
            <span className="block text-xs text-paper/60 group-hover:text-paper">Sin moldes · Sede Norte</span>
          </Link>
          <Link href="/sedes" className="group hidden py-5 lg:block lg:pl-8">
            <span className="block font-display text-lg leading-tight">2 sedes en Bogotá</span>
            <span className="block text-xs text-paper/60 group-hover:text-paper">Usaquén · Chapinero</span>
          </Link>
        </div>
      </div>
    </section>
  );
}
