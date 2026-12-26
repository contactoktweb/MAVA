import { getContent } from "@/lib/content";
import { pageMetadata } from "@/lib/metadata";
import { PageHero, FaqSection, CtaBand } from "@/components/sections";
import { JsonLd, RichText } from "@/components/ui";
import { graph, webPageSchema, faqSchema } from "@/lib/schema";

export const generateMetadata = () => pageMetadata("preguntas-frecuentes");

export default async function FaqPage() {
  const { pages, generalFaqs, services } = await getContent();
  const page = pages["preguntas-frecuentes"];
  return (
    <>
      <PageHero
        eyebrow={page.eyebrow}
        title={<RichText text={page.title} />}
        intro={page.intro}
        image={page.image?.src}
        imageAlt={page.image?.alt}
        imagePos={page.image?.pos}
        crumbs={[{ name: "Inicio", path: "/" }, { name: "Preguntas frecuentes", path: "/preguntas-frecuentes" }]}
      />
      <FaqSection faqs={generalFaqs} title="Sobre MAVA y nuestras sedes." id="mava" withSchema={false} />
      {services.map((s, i) => (
        <FaqSection key={s.slug} id={s.slug} faqs={s.faqs} title={s.name + "."} tone={i % 2 === 0 ? "bone" : "light"} withSchema={false} />
      ))}
      <CtaBand />
      <JsonLd data={graph(webPageSchema({ path: "/preguntas-frecuentes", name: "Preguntas frecuentes MAVA", description: page.seoDescription }), faqSchema([...generalFaqs, ...services.flatMap((s) => s.faqs)]))} />
    </>
  );
}
