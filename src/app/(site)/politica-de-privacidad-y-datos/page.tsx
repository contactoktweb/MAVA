import { PageHero } from "@/components/sections";
import { Markup, RichText } from "@/components/ui";
import { getContent } from "@/lib/content";
import { pageMetadata } from "@/lib/metadata";

export const generateMetadata = () => pageMetadata("politica-de-privacidad-y-datos");

export default async function PrivacyPage() {
  const { pages } = await getContent();
  const page = pages["politica-de-privacidad-y-datos"];
  return (
    <>
      <PageHero
        eyebrow={page.eyebrow}
        title={<RichText text={page.title} />}
        intro={page.intro}
        image={page.image?.src}
        imageAlt={page.image?.alt}
        imagePos={page.image?.pos}
        crumbs={[{ name: "Inicio", path: "/" }, { name: "Política de privacidad", path: "/politica-de-privacidad-y-datos" }]}
      />
      <article className="container-x prose-mava max-w-3xl py-20">
        {page.parts?.map((p) => (
          <section key={p.title}>
            <h2>{p.title}</h2>
            <Markup text={p.text} />
          </section>
        ))}
      </article>
    </>
  );
}
