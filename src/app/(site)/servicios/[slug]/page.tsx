import Image from "next/image";
import Link from "next/link";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { SITE_URL, whatsappLink } from "@/data/site";
import { getContent } from "@/lib/content";
import { PageHero, CtaBand, FaqSection, CasesSection, ReviewsSection, ServiceCard, CtaButtons } from "@/components/sections";
import { JsonLd, SectionHeader, LaserBadge, IconCheck, IconPin, IconWhatsApp } from "@/components/ui";
import { graph, serviceSchema, webPageSchema } from "@/lib/schema";

export async function generateStaticParams() {
  const { services } = await getContent();
  return services.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({ params }: PageProps<"/servicios/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const s = (await getContent()).services.find((x) => x.slug === slug);
  if (!s) return {};
  return {
    title: s.seoTitle ?? s.title,
    description: s.metaDescription,
    alternates: { canonical: `/servicios/${s.slug}` },
    openGraph: { title: `${s.title} | MAVA`, description: s.metaDescription, url: `/servicios/${s.slug}`, images: [{ url: s.image, alt: s.imageAlt }] },
  };
}

export default async function ServicePage({ params }: PageProps<"/servicios/[slug]">) {
  const { slug } = await params;
  const { services, sedes } = await getContent();
  const s = services.find((x) => x.slug === slug);
  if (!s) notFound();
  const where = sedes.filter((x) => s.sedes.includes(x.id));
  const isLaser = s.category === "laser";
  const related = services.filter((o) => o.slug !== s.slug && o.category === s.category).slice(0, 3);

  return (
    <>
      <PageHero
        eyebrow={isLaser ? "Odontología láser · Sede Norte" : where.length === 1 ? `Odontología especializada · ${where[0].shortName}` : "Odontología especializada · Norte y Chapinero"}
        title={s.title}
        intro={s.intro}
        image={s.image}
        imageAlt={s.imageAlt}
        crumbs={[{ name: "Inicio", path: "/" }, { name: "Servicios", path: "/servicios" }, { name: s.name, path: `/servicios/${s.slug}` }]}
      >
        {isLaser && <LaserBadge className="mb-6" />}
        <CtaButtons sede={where.length === 1 ? where[0] : undefined} />
      </PageHero>

      {/* Respuesta directa + dónde */}
      <section className="bg-paper py-20 sm:py-28">
        <div className="container-x grid gap-12 lg:grid-cols-[1.5fr_1fr]">
          <div>
            <p className="eyebrow text-stone">¿Qué es?</p>
            <h2 className="mt-4 text-3xl sm:text-4xl">{s.name}: respuesta rápida</h2>
            <p className="mt-6 text-xl leading-relaxed text-ink/85">{s.answer}</p>
          </div>
          <aside className="rounded-3xl bg-bone p-8">
            <p className="eyebrow text-stone">Dónde se realiza</p>
            <ul className="mt-5 space-y-5">
              {where.map((w) => (
                <li key={w.id}>
                  <Link href={`/sedes/${w.slug}`} className="font-display text-2xl hover:underline">{w.shortName}</Link>
                  <p className="mt-1 flex gap-2 text-sm text-graphite"><IconPin className="mt-0.5 shrink-0" width={16} height={16} />{w.address.display} · {w.address.detail}</p>
                  <a href={whatsappLink(w, `Hola, quiero información sobre ${s.name.toLowerCase()} en ${w.shortName}.`)} target="_blank" rel="noopener" className="mt-3 inline-flex items-center gap-2 text-sm font-medium underline-offset-4 hover:underline">
                    <IconWhatsApp width={16} height={16} /> Escribir a {w.shortName}
                  </a>
                </li>
              ))}
            </ul>
            {isLaser && <p className="mt-6 border-t border-ink/10 pt-5 text-sm text-graphite">Este tratamiento no está disponible en Sede Chapinero.</p>}
          </aside>
        </div>
      </section>

      {/* Beneficios */}
      <section className={`${isLaser ? "bg-ink text-paper" : "bg-bone"} py-24`}>
        <div className="container-x">
          <SectionHeader tone={isLaser ? "light" : "dark"} eyebrow="Beneficios" title={`Por qué elegir ${s.name.toLowerCase()} en MAVA.`} />
          <ul className="mt-14 grid gap-6 md:grid-cols-3">
            {s.benefits.map((b) => (
              <li key={b.title} className={`rounded-3xl p-8 ${isLaser ? "bg-ink-2 ring-1 ring-paper/10" : "bg-paper"}`}>
                <span className={`inline-flex h-9 w-9 items-center justify-center rounded-full ${isLaser ? "bg-laser/15 text-laser" : "bg-ink text-paper"}`}><IconCheck /></span>
                <h3 className="mt-6 text-2xl">{b.title}</h3>
                <p className={`mt-3 leading-relaxed ${isLaser ? "text-paper/65" : "text-graphite"}`}>{b.text}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {(s.options || s.steps) && (
        <section className="bg-paper py-24">
          <div className="container-x grid gap-14 lg:grid-cols-[1fr_1fr] lg:items-start">
            <div className="relative aspect-[4/5] overflow-hidden rounded-[28px] lg:sticky lg:top-28">
              <Image src={s.image} alt={s.imageAlt} fill sizes="(min-width:1024px) 45vw, 100vw" className="object-cover" />
            </div>
            <div>
              {s.options && (
                <>
                  <SectionHeader eyebrow="Opciones" title="Alternativas de tratamiento." />
                  <ol className="mt-10 divide-y divide-ink/10 border-y border-ink/10">
                    {s.options.map((o, i) => (
                      <li key={o.title} className="flex gap-6 py-7">
                        <span className="font-display text-lg text-stone">0{i + 1}</span>
                        <div><h3 className="text-2xl">{o.title}</h3><p className="mt-2 leading-relaxed text-graphite">{o.text}</p></div>
                      </li>
                    ))}
                  </ol>
                </>
              )}
              {s.steps && (
                <div className={s.options ? "mt-16" : ""}>
                  <SectionHeader eyebrow="Proceso" title="Paso a paso." />
                  <ol className="mt-10 space-y-4">
                    {s.steps.map((st, i) => (
                      <li key={st.title} className="flex gap-5 rounded-2xl bg-bone p-6">
                        <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-ink font-display text-paper">{i + 1}</span>
                        <div><h3 className="font-sans text-lg font-medium">{st.title}</h3><p className="mt-1 text-graphite">{st.text}</p></div>
                      </li>
                    ))}
                  </ol>
                </div>
              )}
            </div>
          </div>
        </section>
      )}

      {s.caseSlug && <CasesSection slugs={[s.caseSlug]} title={`Caso real: ${s.name.toLowerCase()}.`} />}
      <FaqSection faqs={s.faqs} title={`Preguntas sobre ${s.name.toLowerCase()}.`} tone="bone" />
      <ReviewsSection sede={where.length === 1 ? where[0].id : undefined} />

      {related.length > 0 && (
        <section className="bg-paper py-24">
          <div className="container-x">
            <SectionHeader eyebrow="También te puede interesar" title="Tratamientos relacionados." />
            <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {related.map((r) => <ServiceCard key={r.slug} service={r} />)}
            </div>
          </div>
        </section>
      )}

      <CtaBand sede={where.length === 1 ? where[0] : undefined} title={`Agenda tu valoración de ${s.name.toLowerCase()}.`} />
      <JsonLd data={graph(serviceSchema(s, sedes), webPageSchema({ path: `/servicios/${s.slug}`, name: s.title, description: s.metaDescription, about: [{ "@id": `${SITE_URL}/servicios/${s.slug}#service` }] }))} />
    </>
  );
}
