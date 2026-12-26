import { getContent } from "@/lib/content";
import { pageMetadata } from "@/lib/metadata";
import { PageHero, ServiceCard, ComparisonTable, CtaBand, ReviewsSection, generalHeader } from "@/components/sections";
import { JsonLd, SectionHeader, LaserBadge, RichText } from "@/components/ui";
import { graph, webPageSchema, serviceSchema } from "@/lib/schema";

export const generateMetadata = () => pageMetadata("servicios");

export default async function ServiciosPage() {
  const { pages, specializedServices, laserServices, sedes, sections } = await getContent();
  const page = pages.servicios;
  return (
    <>
      <PageHero
        eyebrow={page.eyebrow}
        title={<RichText text={page.title} />}
        intro={page.intro}
        image={page.image?.src}
        imageAlt={page.image?.alt}
        imagePos={page.image?.pos}
        crumbs={[{ name: "Inicio", path: "/" }, { name: "Servicios", path: "/servicios" }]}
      />
      <section className="bg-paper py-24">
        <div className="container-x">
          <SectionHeader {...generalHeader(sections.serviciosGenerales, specializedServices, sedes)} />
          <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {specializedServices.map((s) => <ServiceCard key={s.slug} service={s} />)}
          </div>
        </div>
      </section>
      <section className="bg-ink py-24 text-paper">
        <div className="container-x">
          <LaserBadge />
          <h2 className="mt-6 max-w-3xl text-4xl leading-[1.05] sm:text-5xl"><RichText text={sections.serviciosLaser.title} /></h2>
          <p className="mt-5 max-w-2xl text-lg text-paper/70">{sections.serviciosLaser.intro}</p>
          <div className="mt-14 grid gap-6 text-ink sm:grid-cols-2 lg:grid-cols-3">
            {laserServices.map((s) => <ServiceCard key={s.slug} service={s} />)}
          </div>
        </div>
      </section>
      <ComparisonTable />
      <ReviewsSection />
      <CtaBand />
      <JsonLd
        data={graph(
          webPageSchema({ path: "/servicios", name: "Servicios odontológicos MAVA", description: page.seoDescription }),
          {
            "@type": "ItemList",
            name: "Servicios de MAVA Tecnología Dental",
            itemListElement: [...specializedServices, ...laserServices].map((s, i) => ({ "@type": "ListItem", position: i + 1, item: serviceSchema(s, sedes) })),
          },
        )}
      />
    </>
  );
}
