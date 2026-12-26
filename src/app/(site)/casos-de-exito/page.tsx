import { getContent } from "@/lib/content";
import { pageMetadata } from "@/lib/metadata";
import { PageHero, CtaBand, ReviewsSection } from "@/components/sections";
import { BeforeAfter } from "@/components/BeforeAfter";
import { JsonLd, RichText } from "@/components/ui";
import { graph, webPageSchema } from "@/lib/schema";

export const generateMetadata = () => pageMetadata("casos-de-exito");

export default async function CasosPage() {
  const { pages, cases } = await getContent();
  const page = pages["casos-de-exito"];
  return (
    <>
      <PageHero
        eyebrow={page.eyebrow}
        title={<RichText text={page.title} />}
        intro={page.intro}
        image={page.image?.src}
        imageAlt={page.image?.alt}
        imagePos={page.image?.pos}
        crumbs={[{ name: "Inicio", path: "/" }, { name: "Casos de éxito", path: "/casos-de-exito" }]}
      />
      <section className="bg-paper py-24">
        <div className="container-x grid gap-12 md:grid-cols-2">
          {cases.map((c) => (
            <BeforeAfter key={c.slug} before={c.before} after={c.after} title={c.title} />
          ))}
        </div>
      </section>
      <ReviewsSection />
      <CtaBand />
      <JsonLd data={graph(webPageSchema({ path: "/casos-de-exito", name: "Casos de éxito MAVA", description: page.seoDescription }))} />
    </>
  );
}
