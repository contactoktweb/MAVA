import Image from "next/image";
import { getContent } from "@/lib/content";
import { pageMetadata } from "@/lib/metadata";
import { SITE_URL } from "@/data/site";
import { PageHero, CtaBand, ReviewsSection } from "@/components/sections";
import { JsonLd, SectionHeader, RichText } from "@/components/ui";
import { graph, webPageSchema } from "@/lib/schema";

export const generateMetadata = () => pageMetadata("especialistas");

export default async function EspecialistasPage() {
  const { pages, doctors, brand } = await getContent();
  const page = pages.especialistas;
  return (
    <>
      <PageHero
        eyebrow={page.eyebrow}
        title={<RichText text={page.title} />}
        intro={page.intro}
        image={page.image?.src}
        imageAlt={page.image?.alt}
        imagePos={page.image?.pos}
        crumbs={[{ name: "Inicio", path: "/" }, { name: "Quiénes somos", path: "/especialistas" }]}
      />

      <section className="bg-paper py-24">
        <div className="container-x grid gap-10 md:grid-cols-2">
          <div className="rounded-3xl bg-bone p-10">
            <p className="eyebrow text-stone">Misión</p>
            <p className="mt-5 font-display text-3xl leading-snug">{page.mission}</p>
          </div>
          <div className="rounded-3xl bg-ink p-10 text-paper">
            <p className="eyebrow text-paper/50">Visión</p>
            <p className="mt-5 font-display text-3xl leading-snug">{page.vision}</p>
          </div>
        </div>
      </section>

      <section className="bg-paper pb-24">
        <div className="container-x">
          <SectionHeader eyebrow="Equipo clínico" title="Nuestros especialistas." />
          <ul className="mt-14 grid gap-8 sm:grid-cols-3">
            {doctors.map((d) => (
              <li key={d.name}>
                <figure>
                  <div className="relative aspect-[3/4] overflow-hidden rounded-3xl bg-bone">
                    <Image src={d.image} alt={`${d.name}, ${d.role}`} fill sizes="(min-width:640px) 30vw, 100vw" className="object-cover" />
                  </div>
                  <figcaption className="mt-5">
                    <h3 className="text-2xl">{d.name}</h3>
                    <p className="text-sm text-stone">{d.role}</p>
                  </figcaption>
                </figure>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {!!page.gallery?.length && (
        <section className="bg-ink py-24 text-paper">
          <div className="container-x grid gap-4 sm:grid-cols-3">
            {page.gallery.map((g) => (
              <div key={g.src} className="relative aspect-[3/4] overflow-hidden rounded-3xl">
                <Image src={g.src} alt={g.alt} fill sizes="(min-width:640px) 33vw, 100vw" className="object-cover" />
              </div>
            ))}
          </div>
        </section>
      )}

      <ReviewsSection />
      <CtaBand />
      <JsonLd
        data={graph(
          webPageSchema({ path: "/especialistas", name: "Equipo MAVA Tecnología Dental", description: page.seoDescription }),
          ...doctors.map((d) => ({
            "@type": "Person",
            name: d.name.replace(/^Dra?\.\s/, ""),
            honorificPrefix: d.name.startsWith("Dra.") ? "Dra." : "Dr.",
            jobTitle: d.role.split(" · ")[0],
            image: d.image.startsWith("http") ? d.image : `${SITE_URL}${d.image}`,
            worksFor: { "@id": `${SITE_URL}/#organization`, name: brand.name },
          })),
        )}
      />
    </>
  );
}
