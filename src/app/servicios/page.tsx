import type { Metadata } from "next";
import { specializedServices, laserServices } from "@/data/site";
import { PageHero, ServiceCard, ComparisonTable, CtaBand, ReviewsSection } from "@/components/sections";
import { JsonLd, SectionHeader, LaserBadge } from "@/components/ui";
import { graph, webPageSchema, serviceSchema } from "@/lib/schema";

const description =
  "Servicios odontológicos de MAVA en Bogotá: odontología general, diseño de sonrisa, implantes, rehabilitación oral y ortodoncia en Norte y Chapinero; blanqueamiento, carillas, caries y cirugía con láser y escáner 3D en Sede Norte.";

export const metadata: Metadata = {
  title: "Servicios odontológicos en Bogotá",
  description,
  alternates: { canonical: "/servicios" },
  openGraph: { title: "Servicios odontológicos | MAVA Tecnología Dental", description, url: "/servicios" },
};

export default function ServiciosPage() {
  return (
    <>
      <PageHero
        eyebrow="Servicios"
        title={<>Odontología general, especializada <em className="italic">y láser</em>.</>}
        intro="Diseñamos cada tratamiento según tu caso, con tecnología digital y un equipo que te explica cada paso."
        image="/images/escaner-intraoral-3d-valoracion.webp"
        imageAlt="Valoración odontológica con escáner intraoral en MAVA"
        crumbs={[{ name: "Inicio", path: "/" }, { name: "Servicios", path: "/servicios" }]}
      />
      <section className="bg-paper py-24">
        <div className="container-x">
          <SectionHeader eyebrow="En ambas sedes" title="Odontología general y especializada." intro="Disponible en Sede Norte (Usaquén) y Sede Chapinero." />
          <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {specializedServices.map((s) => <ServiceCard key={s.slug} service={s} />)}
          </div>
        </div>
      </section>
      <section className="bg-ink py-24 text-paper">
        <div className="container-x">
          <LaserBadge />
          <h2 className="mt-6 max-w-3xl text-4xl leading-[1.05] sm:text-5xl">Tecnología láser y digital en Sede Norte.</h2>
          <p className="mt-5 max-w-2xl text-lg text-paper/70">Tratamientos con láser Fotona y escáner intraoral 3D, exclusivos de nuestra sede en Usaquén.</p>
          <div className="mt-14 grid gap-6 text-ink sm:grid-cols-2 lg:grid-cols-3">
            {laserServices.map((s) => <ServiceCard key={s.slug} service={s} />)}
          </div>
        </div>
      </section>
      <ComparisonTable />
      <ReviewsSection limit={6} />
      <CtaBand />
      <JsonLd
        data={graph(
          webPageSchema({ path: "/servicios", name: "Servicios odontológicos MAVA", description }),
          {
            "@type": "ItemList",
            name: "Servicios de MAVA Tecnología Dental",
            itemListElement: [...specializedServices, ...laserServices].map((s, i) => ({ "@type": "ListItem", position: i + 1, item: serviceSchema(s) })),
          },
        )}
      />
    </>
  );
}
