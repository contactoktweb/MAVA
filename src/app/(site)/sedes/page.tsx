import { getContent } from "@/lib/content";
import { pageMetadata } from "@/lib/metadata";
import { SedesSection, ComparisonTable, CtaBand, PageHero, MapCard } from "@/components/sections";
import { JsonLd, SectionHeader, RichText } from "@/components/ui";
import { graph, webPageSchema } from "@/lib/schema";

export const generateMetadata = () => pageMetadata("sedes");

export default async function SedesPage() {
  const { pages, sedes } = await getContent();
  const page = pages.sedes;
  return (
    <>
      <PageHero
        eyebrow={page.eyebrow}
        title={<RichText text={page.title} />}
        intro={page.intro}
        image={page.image?.src}
        imageAlt={page.image?.alt}
        imagePos={page.image?.pos}
        crumbs={[{ name: "Inicio", path: "/" }, { name: "Sedes", path: "/sedes" }]}
      />
      <SedesSection heading={false} />
      <ComparisonTable />
      <section className="bg-paper py-24">
        <div className="container-x">
          <SectionHeader eyebrow="Ubicación" title="Cómo llegar a cada sede." />
          <div className="mt-12 grid gap-6 lg:grid-cols-2">
            {sedes.map((s) => (
              <MapCard key={s.id} sede={s} />
            ))}
          </div>
        </div>
      </section>
      <CtaBand />
      <JsonLd data={graph(webPageSchema({ path: "/sedes", name: "Sedes MAVA Tecnología Dental", description: page.seoDescription }))} />
    </>
  );
}
