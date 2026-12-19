import Image from "next/image";
import type { Metadata } from "next";
import { SITE_URL, doctors, brand } from "@/data/site";
import { PageHero, CtaBand, ReviewsSection } from "@/components/sections";
import { JsonLd, SectionHeader } from "@/components/ui";
import { graph, webPageSchema } from "@/lib/schema";

const description =
  "Conoce al equipo de MAVA Tecnología Dental en Bogotá: Dr. Luis Carlos Sierra, Dra. Natalia Sánchez y Dra. Andrea Cárdenas. Más de 15 años de experiencia, tecnología láser y calidad humana.";

export const metadata: Metadata = {
  title: "Quiénes somos: nuestro equipo de especialistas",
  description,
  alternates: { canonical: "/especialistas" },
  openGraph: { title: "Equipo MAVA Tecnología Dental", description, url: "/especialistas", images: [{ url: "/images/equipo-mava-tecnologia-dental.webp" }] },
};

export default function EspecialistasPage() {
  return (
    <>
      <PageHero
        eyebrow="Quiénes somos"
        title={<>Personas que cuidan <em className="italic">tu sonrisa</em>.</>}
        intro="Somos un equipo de odontología especializada en Bogotá, con más de 15 años de trayectoria clínica, actualización constante y una convicción: la tecnología solo vale la pena si se acompaña de un trato humano."
        image="/images/equipo-mava-tecnologia-dental.webp"
        imageAlt="Equipo de MAVA Tecnología Dental"
        imagePos="object-[50%_25%]"
        crumbs={[{ name: "Inicio", path: "/" }, { name: "Quiénes somos", path: "/especialistas" }]}
      />

      <section className="bg-paper py-24">
        <div className="container-x grid gap-10 md:grid-cols-2">
          <div className="rounded-3xl bg-bone p-10">
            <p className="eyebrow text-stone">Misión</p>
            <p className="mt-5 font-display text-3xl leading-snug">Ayudar a nuestros pacientes a transformar su sonrisa con tratamientos dentales de alta calidad.</p>
          </div>
          <div className="rounded-3xl bg-ink p-10 text-paper">
            <p className="eyebrow text-paper/50">Visión</p>
            <p className="mt-5 font-display text-3xl leading-snug">Ser la clínica odontológica más confiable y reconocida de Colombia, destacándonos por la excelencia y la tecnología.</p>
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

      <section className="bg-ink py-24 text-paper">
        <div className="container-x grid gap-4 sm:grid-cols-3">
          {["/images/escaner-dental-digital-mava.webp", "/images/recepcion-mava.webp", "/images/odontologia-laser-dra-natalia.webp"].map((src) => (
            <div key={src} className="relative aspect-[3/4] overflow-hidden rounded-3xl">
              <Image src={src} alt="Equipo MAVA en la clínica" fill sizes="(min-width:640px) 33vw, 100vw" className="object-cover" />
            </div>
          ))}
        </div>
      </section>

      <ReviewsSection limit={6} />
      <CtaBand />
      <JsonLd
        data={graph(
          webPageSchema({ path: "/especialistas", name: "Equipo MAVA Tecnología Dental", description }),
          ...doctors.map((d) => ({
            "@type": "Person",
            name: d.name.replace(/^Dra?\.\s/, ""),
            honorificPrefix: d.name.startsWith("Dra.") ? "Dra." : "Dr.",
            jobTitle: d.role.split(" · ")[0],
            image: `${SITE_URL}${d.image}`,
            worksFor: { "@id": `${SITE_URL}/#organization`, name: brand.name },
          })),
        )}
      />
    </>
  );
}
