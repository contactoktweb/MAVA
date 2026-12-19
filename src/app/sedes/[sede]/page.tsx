import Image from "next/image";
import Link from "next/link";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { SITE_URL, sedes, servicesForSede, whatsappLink, generalFaqs, formatHour, type Faq } from "@/data/site";
import {
  PageHero,
  ServiceCard,
  ReviewsSection,
  FaqSection,
  CtaBand,
  MapCard,
  CtaButtons,
  CasesSection,
  LaserSection,
} from "@/components/sections";
import { JsonLd, SectionHeader, Stars, IconGoogle, IconClock, IconPhone, IconMail, IconPin, TextLink } from "@/components/ui";
import { graph, webPageSchema } from "@/lib/schema";

export function generateStaticParams() {
  return sedes.map((s) => ({ sede: s.slug }));
}

const getBySlug = (slug: string) => sedes.find((s) => s.slug === slug);

export async function generateMetadata({ params }: PageProps<"/sedes/[sede]">): Promise<Metadata> {
  const { sede: slug } = await params;
  const s = getBySlug(slug);
  if (!s) return {};
  const title = s.hasLaser
    ? "Sede Norte (Usaquén): odontología láser"
    : "Sede Chapinero: odontología especializada";
  const description = `${s.googleName}: ${s.address.display}, ${s.address.detail}, Bogotá. ${
    s.hasLaser ? "Láser Fotona, blanqueamiento láser, retiro de carillas y caries con láser, escáner 3D. " : ""
  }Diseño de sonrisa, implantes, rehabilitación y ortodoncia. 5,0★ en Google.`;
  return {
    title,
    description,
    alternates: { canonical: `/sedes/${s.slug}` },
    openGraph: { title: s.googleName, description, url: `/sedes/${s.slug}`, images: [{ url: s.image, alt: s.imageAlt }] },
  };
}

export default async function SedePage({ params }: PageProps<"/sedes/[sede]">) {
  const { sede: slug } = await params;
  const s = getBySlug(slug);
  if (!s) notFound();
  const offered = servicesForSede(s.id);
  const especializados = offered.filter((o) => o.category === "especializada");
  const laser = offered.filter((o) => o.category === "laser");
  const other = sedes.find((o) => o.id !== s.id)!;

  const faqs: Faq[] = [
    {
      q: `¿Dónde queda ${s.googleName}?`,
      a: `En ${s.address.display}, ${s.address.detail}, Bogotá.`,
    },
    {
      q: `¿Qué horario tiene ${s.shortName}?`,
      a: s.hours.map((h) => `${h.label}: ${formatHour(h.opens)} a ${formatHour(h.closes)}`).join(". ") + ".",
      rows: s.hours.map((h) => ({ label: h.label, text: `${formatHour(h.opens)} – ${formatHour(h.closes)}` })),
    },
    {
      q: `¿Atienden pacientes con miedo al odontólogo en ${s.shortName}?`,
      a: "Sí. En MAVA nos enfocamos en el manejo de pacientes con miedo al odontólogo, con anestesia digital, tecnología de última generación y un trato humanizado que hace la diferencia.",
    },
    {
      q: `¿Qué servicios ofrece ${s.shortName}?`,
      a: `${offered.map((o) => o.name).join(", ")}.`,
    },
    s.hasLaser
      ? { q: "¿Qué tratamientos con láser se hacen en la Sede Norte?", a: "Blanqueamiento láser, retiro de carillas con láser, retiro de caries con láser y cirugías con láser, con tecnología Fotona. También contamos con escáner intraoral 3D." }
      : { q: "¿En la Sede Chapinero hay tratamientos con láser?", a: `No. Los tratamientos con láser y el escáner dental se realizan en la ${other.shortName} (${other.address.display}, ${other.address.detail}). En Chapinero ofrecemos odontología general y especializada.` },
    { q: `¿Cómo agendo una cita en ${s.shortName}?`, a: `Escríbenos por WhatsApp al ${s.phone.display} o al correo ${s.email}.` },
  ];

  const description = s.summary;

  return (
    <>
      <PageHero
        eyebrow={`${s.address.neighborhood} · Bogotá`}
        title={s.hasLaser ? <>Sede Norte: odontología <em className="italic">láser</em> y especializada.</> : <>Sede Chapinero: odontología <em className="italic">general y especializada</em>.</>}
        intro={s.summary}
        image={s.image}
        imageAlt={s.imageAlt}
        crumbs={[{ name: "Inicio", path: "/" }, { name: "Sedes", path: "/sedes" }, { name: s.shortName, path: `/sedes/${s.slug}` }]}
      >
        <CtaButtons sede={s} />
        <div className="mt-8 flex items-center gap-3 text-sm text-paper/80">
          <IconGoogle /> <span className="font-display text-2xl text-paper">5,0</span> <Stars /> <span>{s.rating.count} reseñas en Google</span>
        </div>
      </PageHero>

      {/* Ficha (NAP) */}
      <section className="bg-paper py-20">
        <div className="container-x grid gap-10 lg:grid-cols-[1fr_1.2fr]">
          <div>
            <SectionHeader eyebrow="Información de la sede" title={s.googleName} />
            <dl className="mt-10 grid gap-6 text-[0.95rem]">
              <div className="flex gap-4">
                <IconPin className="mt-1 shrink-0" />
                <div><dt className="text-xs uppercase tracking-[0.2em] text-stone">Dirección</dt><dd className="mt-1">{s.address.display}<br />{s.address.detail}, Bogotá</dd></div>
              </div>
              <div className="flex gap-4">
                <IconClock className="mt-1 shrink-0" />
                <div><dt className="text-xs uppercase tracking-[0.2em] text-stone">Horario</dt><dd className="mt-1">{s.hours.map((h) => (<span key={h.label} className="block">{h.label}: {h.opens} – {h.closes}</span>))}</dd></div>
              </div>
              <div className="flex gap-4">
                <IconPhone className="mt-1 shrink-0" />
                <div><dt className="text-xs uppercase tracking-[0.2em] text-stone">WhatsApp y teléfono</dt><dd className="mt-1"><a className="underline-offset-4 hover:underline" href={whatsappLink(s)} target="_blank" rel="noopener">{s.phone.display}</a></dd></div>
              </div>
              <div className="flex gap-4">
                <IconMail className="mt-1 shrink-0" />
                <div><dt className="text-xs uppercase tracking-[0.2em] text-stone">Correo</dt><dd className="mt-1"><a className="underline-offset-4 hover:underline" href={`mailto:${s.email}`}>{s.email}</a></dd></div>
              </div>
            </dl>
          </div>
          <MapCard sede={s} />
        </div>
      </section>

      {s.hasLaser && <LaserSection />}

      <section className="bg-bone py-24 sm:py-32">
        <div className="container-x">
          <SectionHeader
            eyebrow="Servicios en esta sede"
            title={s.hasLaser ? "Odontología general y especializada." : `Todo lo que puedes hacerte en ${s.shortName}.`}
            intro={s.hasLaser ? "Además de la tecnología láser, en la Sede Norte encuentras todas nuestras especialidades." : `Para tratamientos con láser o escáner dental, te atendemos en la ${other.shortName}.`}
          />
          <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {especializados.map((sv) => <ServiceCard key={sv.slug} service={sv} />)}
            {!s.hasLaser && (
              <Link href={`/sedes/${other.slug}`} className="group flex flex-col justify-between rounded-3xl bg-ink p-8 text-paper">
                <div>
                  <p className="eyebrow text-laser">¿Buscas láser?</p>
                  <p className="mt-4 font-display text-3xl">Blanqueamiento, carillas y caries con láser en {other.shortName}.</p>
                </div>
                <span className="mt-8 text-sm text-paper/70 group-hover:text-paper">Ver {other.shortName} →</span>
              </Link>
            )}
          </div>
          {laser.length > 0 && (
            <p className="mt-10 text-sm text-graphite">
              Tratamientos exclusivos de esta sede: {laser.map((l, i) => (
                <span key={l.slug}>{i > 0 && ", "}<Link className="underline underline-offset-4" href={`/servicios/${l.slug}`}>{l.name.toLowerCase()}</Link></span>
              ))}.
            </p>
          )}
        </div>
      </section>

      {s.hasLaser ? (
        <section className="bg-paper py-24">
          <div className="container-x grid gap-4 sm:grid-cols-3">
            {["/images/consultorio-sede-norte.webp", "/images/recepcion-mava.webp", "/images/instalaciones-mava.webp"].map((src, i) => (
              <div key={src} className={`relative overflow-hidden rounded-3xl ${i === 1 ? "aspect-[3/4] sm:translate-y-10" : "aspect-[3/4]"}`}>
                <Image src={src} alt="Instalaciones de MAVA Sede Norte" fill sizes="(min-width:640px) 33vw, 100vw" className="object-cover" />
              </div>
            ))}
          </div>
        </section>
      ) : (
        <CasesSection slugs={["diseno-de-sonrisa", "ortodoncia"]} />
      )}

      <ReviewsSection sede={s.id} limit={6} />
      <FaqSection faqs={faqs} title={`Preguntas sobre ${s.shortName}.`} />
      <section className="bg-paper pb-20">
        <div className="container-x">
          <TextLink href="/preguntas-frecuentes">Ver todas las preguntas frecuentes ({generalFaqs.length}+)</TextLink>
        </div>
      </section>
      <CtaBand sede={s} title={`Agenda tu valoración en ${s.shortName}.`} />
      <JsonLd data={graph(webPageSchema({ path: `/sedes/${s.slug}`, name: s.googleName, description, about: [{ "@id": `${SITE_URL}/sedes/${s.slug}#dentist` }] }))} />
    </>
  );
}
