import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";
import { whatsappLink, mapsLink, mapsEmbed, googleReviewsLink, formatRating, type Faq, type Sede, type SedeId, type Service } from "@/data/site";
import type { Review } from "@/data/reviews";
import { getContent } from "@/lib/content";
import { BeforeAfter } from "./BeforeAfter";
import {
  SectionHeader,
  Eyebrow,
  LaserBadge,
  TextLink,
  Stars,
  IconArrow,
  IconCheck,
  IconMinus,
  IconPin,
  IconClock,
  IconPhone,
  IconWhatsApp,
  IconGoogle,
  JsonLd,
} from "./ui";
import { breadcrumbSchema, faqSchema, graph } from "@/lib/schema";

/* --------------------------- Page hero --------------------------- */

export function PageHero({
  eyebrow,
  title,
  intro,
  image,
  imageAlt,
  imagePos = "50% 30%",
  children,
  crumbs,
}: {
  eyebrow: string;
  title: ReactNode;
  intro?: ReactNode;
  image?: string;
  imageAlt?: string;
  /** Encuadre de la foto de fondo (object-position de CSS). */
  imagePos?: string;
  children?: ReactNode;
  crumbs?: { name: string; path: string }[];
}) {
  return (
    <section className="relative overflow-hidden bg-ink pt-[72px] text-paper">
      {image && (
        <>
          <Image src={image} alt={imageAlt ?? ""} fill priority sizes="100vw" className="object-cover opacity-45" style={{ objectPosition: imagePos }} />
          <div className="absolute inset-0 bg-gradient-to-r from-ink via-ink/85 to-ink/30" aria-hidden />
        </>
      )}
      <div className="container-x relative py-20 sm:py-28">
        {crumbs && <Breadcrumbs items={crumbs} />}
        <div className="max-w-3xl">
          <Eyebrow tone="light">{eyebrow}</Eyebrow>
          <h1 className="mt-6 text-[2.6rem] leading-[1.02] sm:text-6xl lg:text-7xl">{title}</h1>
          {intro && <p className="mt-7 max-w-2xl text-lg leading-relaxed text-paper/75">{intro}</p>}
          {children && <div className="mt-10">{children}</div>}
        </div>
      </div>
      <div className="laser-line-glow" aria-hidden />
    </section>
  );
}

export function Breadcrumbs({ items }: { items: { name: string; path: string }[] }) {
  return (
    <>
      <nav aria-label="Ruta de navegación" className="mb-10 text-xs text-paper/50">
        <ol className="flex flex-wrap items-center gap-2">
          {items.map((it, i) => (
            <li key={it.path} className="flex items-center gap-2">
              {i > 0 && <span aria-hidden>/</span>}
              {i === items.length - 1 ? (
                <span aria-current="page" className="text-paper/80">{it.name}</span>
              ) : (
                <Link href={it.path} className="hover:text-paper">{it.name}</Link>
              )}
            </li>
          ))}
        </ol>
      </nav>
      <JsonLd data={graph(breadcrumbSchema(items))} />
    </>
  );
}

/* ---------------------------- CTA band ---------------------------- */

export async function CtaButtons({ sede, tone = "light" }: { sede?: Sede; tone?: "light" | "dark" }) {
  const { sedes } = await getContent();
  const targets = sede ? [sede] : sedes;
  return (
    <div className="flex flex-wrap gap-3">
      {targets.map((s, i) => (
        <a
          key={s.id}
          href={whatsappLink(s)}
          target="_blank"
          rel="noopener"
          className={i === 0 ? (tone === "light" ? "btn-light" : "btn-dark") : tone === "light" ? "btn-ghost-light" : "btn-ghost-dark"}
        >
          <IconWhatsApp />
          {targets.length > 1 ? `Agendar en ${s.shortName}` : "Agendar valoración"}
        </a>
      ))}
    </div>
  );
}

export function CtaBand({ sede, title, text }: { sede?: Sede; title?: string; text?: string }) {
  return (
    <section className="relative overflow-hidden bg-ink text-paper">
      <div className="laser-line-glow" aria-hidden />
      <div className="container-x grid items-end gap-10 py-24 lg:grid-cols-[1.4fr_1fr]">
        <div>
          <Eyebrow tone="light">Solicita tu valoración</Eyebrow>
          <h2 className="mt-6 text-4xl leading-[1.05] sm:text-6xl">{title ?? "Tu nueva sonrisa empieza con una conversación."}</h2>
          <p className="mt-6 max-w-xl text-lg text-paper/70">
            {text ??
              "Escríbenos por WhatsApp y uno de nuestros especialistas te responderá para agendar tu valoración en la sede que prefieras."}
          </p>
        </div>
        <div className="lg:justify-self-end">
          <CtaButtons sede={sede} />
        </div>
      </div>
    </section>
  );
}

/* ----------------------------- Sedes ------------------------------ */

export async function SedeCard({ sede, priority = false }: { sede: Sede; priority?: boolean }) {
  const { services } = await getContent();
  const dark = sede.hasLaser;
  const offered = services.filter((s) => s.sedes.includes(sede.id));
  return (
    <article
      className={`group relative flex flex-col overflow-hidden rounded-[28px] ${dark ? "bg-ink text-paper" : "bg-bone text-ink"}`}
    >
      <div className="relative aspect-[16/10] overflow-hidden">
        <Image
          src={sede.image}
          alt={sede.imageAlt}
          fill
          priority={priority}
          sizes="(min-width: 1024px) 45vw, 100vw"
          className="object-cover object-[center_35%] transition-transform duration-[1.2s] ease-[var(--ease-out-soft)] group-hover:scale-[1.04]"
        />
        <div className={`absolute inset-0 bg-gradient-to-t ${dark ? "from-ink" : "from-bone"} via-transparent to-transparent`} aria-hidden />
        {dark && <LaserBadge className="absolute left-5 top-5 bg-ink/70 backdrop-blur" />}
      </div>
      <div className="flex flex-1 flex-col p-7 sm:p-9">
        <p className={`eyebrow ${dark ? "text-paper/50" : "text-stone"}`}>{sede.address.neighborhood}</p>
        <h3 className="mt-3 text-3xl sm:text-4xl">{sede.shortName}</h3>
        <p className={`mt-4 leading-relaxed ${dark ? "text-paper/70" : "text-graphite"}`}>{sede.summary}</p>

        <ul className={`mt-6 flex flex-wrap gap-2 text-xs ${dark ? "text-paper/80" : "text-ink/80"}`}>
          {offered.map((s) => (
            <li
              key={s.slug}
              className={`rounded-full border px-3 py-1 ${
                s.category === "laser" ? "border-laser/40 text-laser" : dark ? "border-paper/15" : "border-ink/15"
              }`}
            >
              {s.name}
            </li>
          ))}
        </ul>

        <dl className={`mt-8 grid gap-3 border-t pt-6 text-sm ${dark ? "border-paper/10 text-paper/70" : "border-ink/10 text-graphite"}`}>
          <div className="flex gap-3">
            <dt className="sr-only">Dirección</dt>
            <IconPin className="mt-0.5 shrink-0" />
            <dd>
              {sede.address.display} · {sede.address.detail}
            </dd>
          </div>
          <div className="flex gap-3">
            <dt className="sr-only">Horario</dt>
            <IconClock className="mt-0.5 shrink-0" />
            <dd>{sede.hours.map((h) => `${h.label} ${h.opens}–${h.closes}`).join(" · ")}</dd>
          </div>
          <div className="flex gap-3">
            <dt className="sr-only">Teléfono</dt>
            <IconPhone className="mt-0.5 shrink-0" />
            <dd>{sede.phone.display}</dd>
          </div>
        </dl>

        <div className="mt-8 flex flex-wrap items-center gap-4 pt-2">
          <a href={whatsappLink(sede)} target="_blank" rel="noopener" className={dark ? "btn-light" : "btn-dark"}>
            <IconWhatsApp /> Agendar aquí
          </a>
          <TextLink href={`/sedes/${sede.slug}`} tone={dark ? "light" : "dark"}>
            Ver sede
          </TextLink>
        </div>
      </div>
    </article>
  );
}

export async function SedesSection({ heading = true }: { heading?: boolean }) {
  const { sedes } = await getContent();
  return (
    <section id="sedes" className="bg-paper py-24 sm:py-32">
      <div className="container-x">
        {heading && (
          <SectionHeader
            eyebrow="Dos sedes en Bogotá"
            title={
              <>
                Elige la sede que <em className="italic">te queda mejor</em>.
              </>
            }
            intro="Ambas ofrecen odontología general y especializada. La Sede Norte suma tecnología láser Fotona y escáner intraoral 3D para tratamientos exclusivos."
          />
        )}
        <div className="mt-14 grid gap-6 lg:grid-cols-2">
          {sedes.map((s, i) => (
            <SedeCard key={s.id} sede={s} priority={i === 0} />
          ))}
        </div>
      </div>
    </section>
  );
}

/* ------------------------ Tabla comparativa ----------------------- */

export async function ComparisonTable() {
  const { sedes, specializedServices, laserServices } = await getContent();
  return (
    <section id="comparativa" className="bg-bone py-24 sm:py-32">
      <div className="container-x">
        <SectionHeader
          eyebrow="Servicios por sede"
          title="¿Qué tratamiento encuentro en cada sede?"
          intro="Odontología general y especializada en ambas sedes. Los tratamientos con láser y el escáner dental son exclusivos de la Sede Norte."
        />
        <div className="relative mt-12 overflow-x-auto rounded-3xl border border-ink/10 bg-paper">
          <table className="w-full text-left text-sm">
            <caption className="sr-only">Comparativa de servicios entre MAVA Sede Norte y Sede Chapinero</caption>
            <thead>
              <tr className="border-b border-ink/10">
                <th scope="col" className="px-4 py-5 font-medium text-stone sm:px-6">Tratamiento</th>
                {sedes.map((s) => (
                  <th key={s.id} scope="col" className="px-2 py-5 text-center sm:px-6">
                    <Link href={`/sedes/${s.slug}`} className="font-display text-base text-ink hover:underline sm:text-lg">
                      {s.shortName}
                    </Link>
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {[
                { label: "Odontología general y especializada", rows: specializedServices },
                { label: "Tecnología láser y digital", rows: laserServices },
              ].map((group) => (
                <ComparisonGroup key={group.label} label={group.label} rows={group.rows} sedes={sedes} />
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
}

function ComparisonGroup({ label, rows, sedes }: { label: string; rows: Service[]; sedes: Sede[] }) {
  return (
    <>
      <tr className="bg-bone/60">
        <th colSpan={3} scope="colgroup" className="px-4 py-3 sm:px-6 text-[0.68rem] font-medium uppercase tracking-[0.22em] text-stone">
          {label}
        </th>
      </tr>
      {rows.map((sv) => (
        <tr key={sv.slug} className="border-t border-ink/5">
          <th scope="row" className="px-4 py-4 font-normal sm:px-6">
            <Link href={`/servicios/${sv.slug}`} className="hover:underline">
              {sv.name}
            </Link>
          </th>
          {sedes.map((s) => {
            const yes = sv.sedes.includes(s.id);
            return (
              <td key={s.id} className="px-2 py-4 text-center sm:px-6">
                {yes ? (
                  <span className={`inline-flex h-7 w-7 items-center justify-center rounded-full ${sv.category === "laser" ? "bg-ink text-laser" : "bg-ink text-paper"}`}>
                    <IconCheck width={15} height={15} />
                    <span className="sr-only">Disponible</span>
                  </span>
                ) : (
                  <span className="inline-flex h-7 w-7 items-center justify-center rounded-full text-ink/25">
                    <IconMinus />
                    <span className="sr-only">No disponible</span>
                  </span>
                )}
              </td>
            );
          })}
        </tr>
      ))}
    </>
  );
}

/* ------------------------------ Láser ------------------------------ */

export async function LaserSection() {
  const { sedes, laserServices } = await getContent();
  return (
    <section id="laser" className="relative overflow-hidden bg-ink py-24 text-paper sm:py-32">
      <div
        aria-hidden
        className="pointer-events-none absolute -right-40 top-20 h-[520px] w-[520px] rounded-full bg-laser/10 blur-[120px]"
      />
      <div className="container-x relative grid gap-16 lg:grid-cols-[1fr_1.1fr] lg:items-center">
        <div className="relative">
          <div className="relative aspect-[4/5] overflow-hidden rounded-[28px]">
            <Image
              src="/images/equipo-laser-fotona-sede-norte.webp"
              alt="Equipo de láser dental Fotona en MAVA Sede Norte"
              fill
              sizes="(min-width: 1024px) 40vw, 100vw"
              className="object-cover"
            />
          </div>
          <div className="absolute -bottom-6 left-6 right-6 rounded-2xl border border-paper/10 bg-ink-2/90 p-5 backdrop-blur sm:left-auto sm:w-72">
            <p className="eyebrow text-laser">Tecnología Fotona</p>
            <p className="mt-2 text-sm text-paper/70">
              Láser de precisión para tratamientos mínimamente invasivos y con una recuperación más cómoda.
            </p>
          </div>
        </div>

        <div>
          <LaserBadge />
          <h2 className="mt-6 text-4xl leading-[1.05] sm:text-6xl">
            Odontología láser, <em className="italic text-paper/80">solo en Sede Norte</em>.
          </h2>
          <p className="mt-6 text-lg leading-relaxed text-paper/70">
            La tecnología que nos diferencia. Tratamientos más precisos, con menos ruido, menos vibración y, en muchos casos, menos anestesia.
          </p>
          <ul className="mt-10 divide-y divide-paper/10 border-y border-paper/10">
            {laserServices.map((sv) => (
              <li key={sv.slug}>
                <Link href={`/servicios/${sv.slug}`} className="group flex items-start justify-between gap-6 py-5">
                  <span>
                    <span className="block font-display text-2xl">{sv.name}</span>
                    <span className="mt-1 block text-sm text-paper/55">{sv.short}</span>
                  </span>
                  <IconArrow className="mt-2 shrink-0 text-paper/40 transition-all group-hover:translate-x-1 group-hover:text-laser" />
                </Link>
              </li>
            ))}
          </ul>
          <div className="mt-10 flex flex-wrap items-center gap-5">
            <a href={whatsappLink(sedes[0])} target="_blank" rel="noopener" className="btn-light">
              <IconWhatsApp /> Agendar en Sede Norte
            </a>
            <TextLink href="/odontologia-laser" tone="light">
              Conoce la odontología láser
            </TextLink>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ---------------------------- Servicios ---------------------------- */

export async function ServiceCard({ service }: { service: Service }) {
  const { sedes } = await getContent();
  const only = service.sedes.length === 1 ? sedes.find((s) => s.id === service.sedes[0]) : undefined;
  return (
    <Link
      href={`/servicios/${service.slug}`}
      className="group relative flex flex-col overflow-hidden rounded-3xl bg-paper ring-1 ring-ink/8 transition-shadow hover:shadow-xl hover:shadow-ink/5"
    >
      <div className="relative aspect-[4/3] overflow-hidden">
        <Image
          src={service.image}
          alt={service.imageAlt}
          fill
          sizes="(min-width: 1024px) 30vw, (min-width: 640px) 50vw, 100vw"
          className="object-cover transition-transform duration-[1.2s] ease-[var(--ease-out-soft)] group-hover:scale-[1.05]"
        />
      </div>
      <div className="flex flex-1 flex-col p-7">
        <div className="flex items-center gap-2 text-[0.65rem] uppercase tracking-[0.2em] text-stone">
          {only ? <span className="text-laser-deep">Solo {only.shortName}</span> : "Norte · Chapinero"}
        </div>
        <h3 className="mt-3 text-2xl">{service.name}</h3>
        <p className="mt-3 flex-1 text-sm leading-relaxed text-graphite">{service.short}</p>
        <span className="mt-6 inline-flex items-center gap-2 text-sm font-medium">
          Ver tratamiento <IconArrow width={16} height={16} className="transition-transform group-hover:translate-x-1" />
        </span>
      </div>
    </Link>
  );
}

export async function ServicesSection({ title, intro, eyebrow }: { title?: ReactNode; intro?: string; eyebrow?: string }) {
  const { specializedServices: list } = await getContent();
  return (
    <section id="servicios" className="bg-paper py-24 sm:py-32">
      <div className="container-x">
        <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
          <SectionHeader
            eyebrow={eyebrow ?? "Odontología general y especializada"}
            title={title ?? "Tratamientos disponibles en ambas sedes."}
            intro={intro ?? "Disponibles en Sede Norte y Sede Chapinero."}
          />
          <TextLink href="/servicios">Todos los servicios</TextLink>
        </div>
        <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {list.map((s) => (
            <ServiceCard key={s.slug} service={s} />
          ))}
          {list.length % 3 !== 0 && <ValoracionCard />}
        </div>
      </div>
    </section>
  );
}

export function ValoracionCard() {
  return (
    <div className="relative flex flex-col justify-between overflow-hidden rounded-3xl bg-ink p-8 text-paper">
      <div aria-hidden className="pointer-events-none absolute -right-24 -top-24 h-64 w-64 rounded-full bg-laser/10 blur-3xl" />
      <div className="relative">
        <p className="eyebrow text-paper/50">¿No sabes qué necesitas?</p>
        <p className="mt-5 font-display text-3xl leading-tight">Empieza con una valoración. Te proponemos el plan ideal para tu caso.</p>
      </div>
      <div className="relative mt-10">
        <CtaButtons tone="light" />
      </div>
    </div>
  );
}

/* ------------------------------ Casos ------------------------------ */

export async function CasesSection({ slugs, title }: { slugs?: string[]; title?: string }) {
  const { cases: allCases } = await getContent();
  const list = slugs ? allCases.filter((c) => slugs.includes(c.slug)) : allCases.slice(0, 4);
  if (!list.length) return null;
  return (
    <section id="casos" className="bg-paper py-24 sm:py-32">
      <div className="container-x">
        <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
          <SectionHeader eyebrow="Casos reales" title={title ?? "Cambios de nuestros pacientes."} intro="Resultados de pacientes MAVA. Cada caso es único y requiere valoración." />
          <TextLink href="/casos-de-exito">Ver todos los casos</TextLink>
        </div>
        <div className={`mt-14 grid gap-10 ${list.length > 1 ? "md:grid-cols-2" : "max-w-3xl"}`}>
          {list.map((c) => (
            <BeforeAfter key={c.slug} before={c.before} after={c.after} title={c.title} />
          ))}
        </div>
      </div>
    </section>
  );
}

/* ----------------------------- Reseñas ----------------------------- */

export async function RatingSummary({ tone = "dark" }: { tone?: "dark" | "light" }) {
  const { sedes, rating, ratingValue, totalReviews } = await getContent();
  return (
    <div className={`flex flex-wrap items-center gap-x-6 gap-y-3 ${tone === "light" ? "text-paper" : "text-ink"}`}>
      <div className="flex items-center gap-3">
        <IconGoogle width={26} height={26} />
        <span className="font-display text-4xl">{rating}</span>
        <span className="flex flex-col">
          <Stars value={ratingValue} />
          <span className={`text-xs ${tone === "light" ? "text-paper/60" : "text-stone"}`}>{totalReviews} reseñas en Google</span>
        </span>
      </div>
      <span className={`hidden h-8 w-px sm:block ${tone === "light" ? "bg-paper/20" : "bg-ink/15"}`} aria-hidden />
      <ul className={`flex flex-wrap gap-x-5 gap-y-1 text-xs ${tone === "light" ? "text-paper/70" : "text-graphite"}`}>
        {sedes.map((s) => (
          <li key={s.id}>
            <a href={googleReviewsLink(s)} target="_blank" rel="noopener" className="hover:underline">
              {s.shortName}: <strong className="font-medium">{formatRating(s.rating.value)} ★</strong> ({s.rating.count})
            </a>
          </li>
        ))}
      </ul>
    </div>
  );
}

const fmtDate = (d: string) =>
  new Intl.DateTimeFormat("es-CO", { month: "long", year: "numeric", timeZone: "UTC" }).format(new Date(d + "T12:00:00Z"));

export function ReviewCard({ r, clamp = false }: { r: Review; clamp?: boolean }) {
  return (
    <figure className="flex h-full flex-col rounded-3xl bg-paper p-7 ring-1 ring-ink/8">
      <div className="flex items-center justify-between">
        <Stars value={r.rating} />
        <IconGoogle width={16} height={16} />
      </div>
      <blockquote className={`mt-5 flex-1 whitespace-pre-line text-[0.95rem] leading-relaxed text-ink/85 ${clamp ? "line-clamp-6" : ""}`}>“{r.text}”</blockquote>
      <figcaption className="mt-6 flex items-center gap-3 border-t border-ink/8 pt-5">
        <span className="flex h-9 w-9 items-center justify-center rounded-full bg-ink font-display text-sm text-paper" aria-hidden>
          {r.author[0]}
        </span>
        <span className="text-sm">
          <span className="block font-medium">{r.author}</span>
          <span className="block text-xs text-stone">
            {r.sede === "norte" ? "Sede Norte" : "Sede Chapinero"} · {fmtDate(r.date)}
          </span>
        </span>
      </figcaption>
    </figure>
  );
}

/**
 * Fila de reseñas en movimiento continuo. Cada fila repite su contenido dos veces
 * (la segunda copia, oculta para lectores de pantalla) y se desplaza -50 % en bucle.
 */
function ReviewMarquee({ items, reverse = false, className = "" }: { items: Review[]; reverse?: boolean; className?: string }) {
  // Asegura suficientes tarjetas para cubrir pantallas anchas aunque haya pocas reseñas.
  const reps = Math.max(1, Math.ceil(8 / Math.max(items.length, 1)));
  const base = Array.from({ length: reps }, () => items).flat();
  const seconds = Math.max(30, base.length * 7);
  return (
    <div className={`review-marquee overflow-hidden ${className}`}>
      <div
        className="review-track flex w-max items-stretch"
        style={{ animationDuration: `${seconds}s`, animationDirection: reverse ? "reverse" : "normal" }}
      >
        {[0, 1].map((copy) => (
          <ul key={copy} className="flex items-stretch" aria-hidden={copy === 1 || undefined}>
            {base.map((r, i) => (
              <li key={`${r.id}-${i}`} className="w-[300px] shrink-0 pr-5 sm:w-[360px] sm:pr-6">
                <ReviewCard r={r} clamp />
              </li>
            ))}
          </ul>
        ))}
      </div>
    </div>
  );
}

export async function ReviewsSection({ sede, limit = 16, showAllLink = true }: { sede?: SedeId; limit?: number; showAllLink?: boolean }) {
  const { reviews, sedes } = await getContent();
  const list = reviews.filter((r) => (!sede || r.sede === sede) && r.text.length > 70).slice(0, limit);
  if (!list.length) return null;
  const rowA = list.filter((_, i) => i % 2 === 0);
  const rowB = list.filter((_, i) => i % 2 === 1);
  return (
    <section id="resenas" className="group/reviews bg-bone py-24 sm:py-32">
      <div className="container-x">
        <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
          <SectionHeader
            eyebrow="Reseñas verificadas en Google"
            title={<>Lo que dicen <em className="italic">nuestros pacientes</em>.</>}
          />
          <RatingSummary />
        </div>
      </div>

      {/* Carrusel en movimiento: una fila en móvil, dos filas opuestas desde lg */}
      <div
        className="review-fade mt-14 space-y-5 sm:space-y-6"
        aria-label="Reseñas de pacientes en Google"
        role="region"
      >
        <ReviewMarquee items={list} className="lg:hidden" />
        {rowB.length > 0 ? (
          <>
            <ReviewMarquee items={rowA} className="hidden lg:block" />
            <ReviewMarquee items={rowB} reverse className="hidden lg:block" />
          </>
        ) : (
          <ReviewMarquee items={list} className="hidden lg:block" />
        )}
      </div>

      <div className="container-x">
        {showAllLink && (
          <div className="mt-10 flex flex-wrap items-center gap-6">
            <TextLink href="/resenas">Leer todas las reseñas</TextLink>
            {(sede ? sedes.filter((s) => s.id === sede) : sedes).map((s) => (
              <a key={s.id} href={googleReviewsLink(s)} target="_blank" rel="noopener" className="text-sm text-graphite underline-offset-4 hover:underline">
                Ver en Google · {s.shortName}
              </a>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}

/* ------------------------------ Equipo ----------------------------- */

export async function TeamSection() {
  const { doctors } = await getContent();
  return (
    <section id="equipo" className="bg-paper py-24 sm:py-32">
      <div className="container-x">
        <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
          <SectionHeader
            eyebrow="Nuestro equipo"
            title="Especialistas con calidad humana."
            intro="Más de 15 años de trayectoria clínica en Bogotá, actualización constante y un trato cercano que nuestros pacientes mencionan una y otra vez."
          />
          <TextLink href="/especialistas">Conoce al equipo</TextLink>
        </div>
        <ul className="mt-14 grid gap-6 sm:grid-cols-3">
          {doctors.map((d) => (
            <li key={d.name}>
              <figure>
                <div className="relative aspect-[3/4] overflow-hidden rounded-3xl bg-bone">
                  <Image src={d.image} alt={`${d.name}, ${d.role}`} fill sizes="(min-width: 640px) 30vw, 100vw" className="object-cover" />
                </div>
                <figcaption className="mt-4">
                  <span className="block font-display text-2xl">{d.name}</span>
                  <span className="text-sm text-stone">{d.role}</span>
                </figcaption>
              </figure>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

/* ------------------------------- FAQ ------------------------------- */

export function FaqSection({ faqs, title, intro, tone = "light", id = "preguntas", withSchema = true }: { faqs: Faq[]; title?: string; intro?: string; tone?: "light" | "bone"; id?: string; withSchema?: boolean }) {
  return (
    <section id={id} className={`${tone === "bone" ? "bg-bone" : "bg-paper"} py-24 sm:py-32`}>
      <div className="container-x grid gap-12 lg:grid-cols-[1fr_1.5fr]">
        <SectionHeader eyebrow="Preguntas frecuentes" title={title ?? "Respuestas claras, antes de tu cita."} intro={intro} />
        <div className="divide-y divide-ink/10 border-y border-ink/10">
          {faqs.map((f) => (
            <details key={f.q} className="group py-6 [&_summary::-webkit-details-marker]:hidden">
              <summary className="flex cursor-pointer list-none items-start justify-between gap-6">
                <h3 className="font-sans text-lg font-medium leading-snug">{f.q}</h3>
                <span className="mt-1 flex h-6 w-6 shrink-0 items-center justify-center rounded-full border border-ink/20 text-sm transition-transform group-open:rotate-45" aria-hidden>
                  +
                </span>
              </summary>
              <FaqAnswer f={f} />
            </details>
          ))}
        </div>
      </div>
      {withSchema && <JsonLd data={graph(faqSchema(faqs))} />}
    </section>
  );
}

function FaqAnswer({ f }: { f: Faq }) {
  if (!f.rows) return <p className="mt-4 max-w-2xl leading-relaxed text-graphite">{f.a}</p>;
  return (
    <div className="mt-4 max-w-2xl leading-relaxed text-graphite">
      {f.intro && <p>{f.intro}</p>}
      <dl className={`space-y-4 ${f.intro ? "mt-4" : ""}`}>
        {f.rows.map((r) => (
          <div key={r.label}>
            <dt className="font-medium text-ink underline decoration-laser-deep/60 decoration-2 underline-offset-[6px]">{r.label}</dt>
            <dd className="mt-1.5 whitespace-pre-line">{r.text}</dd>
          </div>
        ))}
      </dl>
      {f.outro && <p className="mt-4">{f.outro}</p>}
    </div>
  );
}

/* ------------------------------- Mapa ------------------------------ */

export function MapCard({ sede }: { sede: Sede }) {
  return (
    <div className="overflow-hidden rounded-3xl bg-bone ring-1 ring-ink/8">
      <iframe
        title={`Mapa de ${sede.googleName}`}
        src={mapsEmbed(sede)}
        loading="lazy"
        referrerPolicy="no-referrer-when-downgrade"
        className="h-72 w-full grayscale-[0.6] sm:h-80"
      />
      <div className="flex flex-wrap items-center justify-between gap-4 p-6">
        <div>
          <p className="font-display text-xl">{sede.shortName}</p>
          <p className="text-sm text-graphite">
            {sede.address.display} · {sede.address.detail}
          </p>
        </div>
        <a href={mapsLink(sede)} target="_blank" rel="noopener" className="btn-dark !py-2.5">
          Cómo llegar
        </a>
      </div>
    </div>
  );
}
