import type { Metadata } from "next";
import { SedesSection, ComparisonTable, CtaBand, PageHero, MapCard } from "@/components/sections";
import { JsonLd, SectionHeader } from "@/components/ui";
import { sedes } from "@/data/site";
import { graph, webPageSchema } from "@/lib/schema";

const description =
  "MAVA Tecnología Dental tiene dos sedes en Bogotá: Sede Norte (Cra. 45 #114-44, Usaquén) con láser Fotona y escáner 3D, y Sede Chapinero (Cra. 9 #48-51). Horarios, direcciones y servicios.";

export const metadata: Metadata = {
  title: "Sedes en Bogotá: Norte (Usaquén) y Chapinero",
  description,
  alternates: { canonical: "/sedes" },
  openGraph: { title: "Sedes MAVA Tecnología Dental en Bogotá", description, url: "/sedes" },
};

export default function SedesPage() {
  return (
    <>
      <PageHero
        eyebrow="Nuestras sedes"
        title={<>Dos sedes en Bogotá, <em className="italic">un mismo estándar</em>.</>}
        intro="Odontología general y especializada en Norte y Chapinero. Los tratamientos con láser y el escáner dental están disponibles en la Sede Norte."
        image="/images/consultorio-mava-usaquen.webp"
        imageAlt="Consultorio de MAVA Tecnología Dental"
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
      <JsonLd data={graph(webPageSchema({ path: "/sedes", name: "Sedes MAVA Tecnología Dental", description }))} />
    </>
  );
}
