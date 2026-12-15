import type { Metadata } from "next";
import { cases } from "@/data/site";
import { PageHero, CtaBand, ReviewsSection } from "@/components/sections";
import { BeforeAfter } from "@/components/BeforeAfter";
import { JsonLd } from "@/components/ui";
import { graph, webPageSchema } from "@/lib/schema";

const description =
  "Antes y después reales de pacientes de MAVA en Bogotá: diseño de sonrisa, implantes, blanqueamiento láser, armonización, rehabilitación oral y ortodoncia.";

export const metadata: Metadata = {
  title: "Casos de éxito: antes y después",
  description,
  alternates: { canonical: "/casos-de-exito" },
  openGraph: { title: "Casos de éxito | MAVA Tecnología Dental", description, url: "/casos-de-exito", images: [{ url: "/images/caso-diseno-sonrisa-despues.webp" }] },
};

export default function CasosPage() {
  return (
    <>
      <PageHero
        eyebrow="Casos de éxito"
        title={<>Antes y después, <em className="italic">sin filtros</em>.</>}
        intro="Resultados reales de pacientes MAVA. Desliza cada imagen para comparar. Cada caso es único y el resultado depende de una valoración individual."
        image="/images/diseno-de-sonrisa-fotografia-digital.webp"
        imageAlt="Fotografía clínica de paciente MAVA"
        crumbs={[{ name: "Inicio", path: "/" }, { name: "Casos de éxito", path: "/casos-de-exito" }]}
      />
      <section className="bg-paper py-24">
        <div className="container-x grid gap-12 md:grid-cols-2">
          {cases.map((c) => (
            <BeforeAfter key={c.slug} before={c.before} after={c.after} title={c.title} />
          ))}
        </div>
      </section>
      <ReviewsSection limit={6} />
      <CtaBand />
      <JsonLd data={graph(webPageSchema({ path: "/casos-de-exito", name: "Casos de éxito MAVA", description }))} />
    </>
  );
}
