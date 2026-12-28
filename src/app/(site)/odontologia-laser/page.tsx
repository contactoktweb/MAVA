import Image from "next/image";
import { getContent } from "@/lib/content";
import { pageMetadata } from "@/lib/metadata";
import { PageHero, ServiceCard, CtaBand, FaqSection, CtaButtons, ReviewsSection, CasesSection, MapCard, header } from "@/components/sections";
import { JsonLd, SectionHeader, LaserBadge, Markup, RichText } from "@/components/ui";
import { graph, webPageSchema } from "@/lib/schema";

export const generateMetadata = () => pageMetadata("odontologia-laser");

export default async function LaserPage() {
  const { pages, laserServices, sedes, laserFaqs, sections } = await getContent();
  const page = pages["odontologia-laser"];
  const norte = sedes[0];
  return (
    <>
      <PageHero
        eyebrow={page.eyebrow}
        title={<RichText text={page.title} />}
        intro={page.intro}
        image={page.image?.src}
        imageAlt={page.image?.alt}
        imagePos={page.image?.pos}
        crumbs={[{ name: "Inicio", path: "/" }, { name: "Odontología láser", path: "/odontologia-laser" }]}
      >
        <LaserBadge className="mb-6" />
        <CtaButtons sede={norte} />
      </PageHero>

      <section className="bg-paper py-24">
        <div className="container-x grid gap-14 lg:grid-cols-2 lg:items-center">
          <div>
            <SectionHeader {...header(sections.laserQueEs)} />
            <div className="prose-mava mt-8 text-lg">
              <Markup text={page.body ?? ""} />
            </div>
          </div>
          <div className="grid grid-cols-2 gap-4">
            {page.gallery?.slice(0, 2).map((g, i) => (
              <div key={g.src} className={`relative aspect-[3/4] overflow-hidden rounded-3xl ${i ? "mt-12" : ""}`}>
                <Image src={g.src} alt={g.alt} fill sizes="(min-width:1024px) 25vw, 50vw" className="object-cover" />
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-ink py-24 text-paper">
        <div className="container-x">
          <SectionHeader tone="light" {...header(sections.laserTratamientos)} />
          <div className="mt-14 grid gap-6 text-ink sm:grid-cols-2 lg:grid-cols-3">
            {laserServices.map((s) => <ServiceCard key={s.slug} service={s} />)}
          </div>
        </div>
      </section>

      <section className="bg-bone py-24">
        <div className="container-x">
          <SectionHeader {...header(sections.laserComparacion)} />
          <div className="mt-12 overflow-x-auto rounded-3xl bg-paper ring-1 ring-ink/8">
            <table className="w-full min-w-[560px] text-left text-sm">
              <thead><tr className="border-b border-ink/10"><th className="px-6 py-4 text-stone font-medium">Aspecto</th><th className="px-6 py-4">Con láser</th><th className="px-6 py-4 text-stone">Convencional</th></tr></thead>
              <tbody>
                {page.comparison?.map((c) => (
                  <tr key={c.aspect} className="border-t border-ink/5"><th scope="row" className="px-6 py-4 font-normal">{c.aspect}</th><td className="px-6 py-4 font-medium">{c.laser}</td><td className="px-6 py-4 text-graphite">{c.conventional}</td></tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="mt-4 text-xs text-stone">{page.note}</p>
        </div>
      </section>

      <CasesSection of={["blanqueamiento-laser"]} title="Blanqueamiento láser: antes y después." />
      <ReviewsSection sede="norte" />
      <FaqSection faqs={laserFaqs} title="Preguntas sobre odontología láser." tone="bone" />
      <section className="bg-paper py-20"><div className="container-x max-w-3xl"><MapCard sede={norte} /></div></section>
      <CtaBand sede={norte} title="Vive la odontología láser en Sede Norte." />
      <JsonLd data={graph(webPageSchema({ path: "/odontologia-laser", name: "Odontología láser en Bogotá", description: page.seoDescription }))} />
    </>
  );
}
