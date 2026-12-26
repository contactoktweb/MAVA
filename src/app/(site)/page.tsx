import Image from "next/image";
import Link from "next/link";
import type { Metadata } from "next";
import { getContent } from "@/lib/content";
import {
  SedesSection,
  ComparisonTable,
  LaserSection,
  ServicesSection,
  CasesSection,
  ReviewsSection,
  TeamSection,
  FaqSection,
  CtaBand,
  MapCard,
} from "@/components/sections";
import { JsonLd, RichText, SectionHeader } from "@/components/ui";
import { Hero } from "@/components/Hero";
import { graph, webPageSchema } from "@/lib/schema";

export async function generateMetadata(): Promise<Metadata> {
  const { home } = await getContent();
  return {
    title: { absolute: home.seoTitle },
    description: home.seoDescription,
    alternates: { canonical: "/" },
    openGraph: { title: home.seoTitle, description: home.seoDescription, url: "/" },
  };
}

export default async function Home() {
  const { home, sedes, generalFaqs, brand } = await getContent();
  const { experience } = home;
  return (
    <>
      <Hero />

      {/* PILARES */}
      <section className="border-b border-ink/8 bg-paper">
        <div className="container-x grid divide-y divide-ink/8 sm:grid-cols-2 sm:divide-y-0 lg:grid-cols-4 lg:divide-x">
          {home.pillars.map((p) => (
            <div key={p.title} className="py-10 lg:px-8 lg:first:pl-0">
              <p className="font-display text-2xl">{p.title}</p>
              <p className="mt-2 text-sm leading-relaxed text-graphite">{p.text}</p>
            </div>
          ))}
        </div>
      </section>

      <SedesSection />

      {/* RESPUESTA DIRECTA (AEO / GEO) */}
      <section className="bg-paper pb-8">
        <div className="container-x">
          <div className="rounded-[28px] border border-ink/10 p-7 sm:p-12">
            <p className="eyebrow text-stone">En resumen</p>
            <p className="mt-4 max-w-3xl font-display text-2xl leading-snug sm:text-3xl">
              {home.summary}
            </p>
            <dl className="mt-8 grid gap-6 border-t border-ink/10 pt-8 md:grid-cols-2 md:gap-10">
              {sedes.map((s) => (
                <div key={s.id}>
                  <dt>
                    <Link href={`/sedes/${s.slug}`} className="font-display text-2xl underline decoration-laser-deep/60 decoration-2 underline-offset-[7px] hover:decoration-ink">
                      {s.shortName}
                    </Link>
                  </dt>
                  <dd className="mt-3 text-sm text-stone">
                    {s.address.display} · {s.address.detail}
                  </dd>
                  <dd className="mt-3 leading-relaxed text-graphite">
                    {s.brief}
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </section>

      <LaserSection />
      <ComparisonTable />
      <ServicesSection />
      <CasesSection />
      <ReviewsSection />

      {/* EXPERIENCIA */}
      <section className="bg-ink py-24 text-paper sm:py-32">
        <div className="container-x grid gap-14 lg:grid-cols-2 lg:items-center">
          <SectionHeader
            tone="light"
            eyebrow={experience.eyebrow}
            title={<RichText text={experience.title} emClassName="italic text-paper/80" />}
            intro={experience.intro}
          />
          <div className="grid grid-cols-2 gap-4">
            {experience.images.map((img, i) => (
              <div key={i} className={`relative overflow-hidden rounded-3xl ${i === 0 ? "col-span-2 aspect-[16/10]" : "aspect-square"}`}>
                <Image
                  src={img.src}
                  alt={img.alt}
                  fill
                  sizes={i === 0 ? "(min-width:1024px) 45vw, 100vw" : "(min-width:1024px) 22vw, 50vw"}
                  className="object-cover"
                  style={{ objectPosition: img.pos }}
                />
              </div>
            ))}
          </div>
        </div>
      </section>

      <TeamSection />
      <FaqSection faqs={generalFaqs} tone="bone" />

      <section className="bg-paper py-24">
        <div className="container-x">
          <SectionHeader eyebrow="Cómo llegar" title="Encuéntranos en Bogotá." />
          <div className="mt-12 grid gap-6 lg:grid-cols-2">
            {sedes.map((s) => (
              <MapCard key={s.id} sede={s} />
            ))}
          </div>
        </div>
      </section>

      <CtaBand />
      <JsonLd
        data={graph(
          webPageSchema({
            path: "/",
            name: home.seoTitle,
            description: brand.description,
          }),
        )}
      />
    </>
  );
}
