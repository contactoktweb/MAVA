import Image from "next/image";
import type { Metadata } from "next";
import { sedes, generalFaqs, brand } from "@/data/site";
import {
  SedesSection,
  ComparisonTable,
  LaserSection,
  ServicesSection,
  CasesSection,
  ReviewsSection,
  TeamSection,
  FaqSection,
  CtaBand,
  MapCard,
} from "@/components/sections";
import { JsonLd, SectionHeader } from "@/components/ui";
import { Hero } from "@/components/Hero";
import { graph, webPageSchema } from "@/lib/schema";

export const metadata: Metadata = {
  alternates: { canonical: "/" },
};

const pillars = [
  { k: "Láser Fotona", v: "Tratamientos mínimamente invasivos, con menos ruido y vibración. Sede Norte." },
  { k: "Escáner 3D", v: "Impresiones digitales sin moldes y planificación por computador. Sede Norte." },
  { k: "15+ años", v: "Trayectoria clínica en Bogotá, con actualización constante y evidencia científica." },
  { k: "Pacientes nerviosos", v: "Protocolos de confort y explicaciones claras en cada paso del tratamiento." },
];

export default function Home() {
  return (
    <>
      <Hero />

      {/* PILARES */}
      <section className="border-b border-ink/8 bg-paper">
        <div className="container-x grid divide-y divide-ink/8 sm:grid-cols-2 sm:divide-y-0 lg:grid-cols-4 lg:divide-x">
          {pillars.map((p) => (
            <div key={p.k} className="py-10 lg:px-8 lg:first:pl-0">
              <p className="font-display text-2xl">{p.k}</p>
              <p className="mt-2 text-sm leading-relaxed text-graphite">{p.v}</p>
            </div>
          ))}
        </div>
      </section>

      <SedesSection />

      {/* RESPUESTA DIRECTA (AEO / GEO) */}
      <section className="bg-paper pb-8">
        <div className="container-x">
          <div className="rounded-[28px] border border-ink/10 p-8 sm:p-12">
            <p className="eyebrow text-stone">En resumen</p>
            <p className="mt-4 max-w-4xl font-display text-2xl leading-snug sm:text-3xl">
              {brand.name} es una clínica odontológica en Bogotá con dos sedes. La <strong className="font-bold">Sede Norte</strong> (Cra. 45 #114-44, Usaquén) ofrece odontología general, especializada y tratamientos con láser Fotona y escáner 3D. La <strong className="font-bold">Sede Chapinero</strong> (Cra. 9 #48-51) ofrece odontología general y especializada. Ambas tienen 5,0★ en Google.
            </p>
          </div>
        </div>
      </section>

      <LaserSection />
      <ComparisonTable />
      <ServicesSection />
      <CasesSection />
      <ReviewsSection />

      {/* EXPERIENCIA */}
      <section className="bg-ink py-24 text-paper sm:py-32">
        <div className="container-x grid gap-14 lg:grid-cols-2 lg:items-center">
          <SectionHeader
            tone="light"
            eyebrow="La experiencia MAVA"
            title={<>Tecnología que se siente. <em className="italic text-paper/80">Trato que se recuerda.</em></>}
            intro="Espacios diseñados para tu tranquilidad, tiempos de espera mínimos y un equipo que explica cada paso. Si le tienes miedo al odontólogo, aquí lo entendemos."
          />
          <div className="grid grid-cols-2 gap-4">
            <div className="relative col-span-2 aspect-[16/10] overflow-hidden rounded-3xl">
              <Image src="/images/clinica-mava-sede-norte-recepcion.webp" alt="Sala de espera de MAVA Sede Norte" fill sizes="(min-width:1024px) 45vw, 100vw" className="object-cover" />
            </div>
            <div className="relative aspect-square overflow-hidden rounded-3xl">
              <Image src="/images/consultorio-sede-norte.webp" alt="Consultorio odontológico MAVA" fill sizes="(min-width:1024px) 22vw, 50vw" className="object-cover" />
            </div>
            <div className="relative aspect-square overflow-hidden rounded-3xl">
              <Image src="/images/escaner-intraoral-3d-valoracion.webp" alt="Escaneo intraoral 3D en MAVA Sede Norte" fill sizes="(min-width:1024px) 22vw, 50vw" className="object-cover" />
            </div>
          </div>
        </div>
      </section>

      <TeamSection />
      <FaqSection faqs={generalFaqs} tone="bone" />

      <section className="bg-paper py-24">
        <div className="container-x">
          <SectionHeader eyebrow="Cómo llegar" title="Encuéntranos en Bogotá." />
          <div className="mt-12 grid gap-6 lg:grid-cols-2">
            {sedes.map((s) => (
              <MapCard key={s.id} sede={s} />
            ))}
          </div>
        </div>
      </section>

      <CtaBand />
      <JsonLd
        data={graph(
          webPageSchema({
            path: "/",
            name: "MAVA Tecnología Dental | Odontología especializada y láser en Bogotá",
            description: brand.description,
          }),
        )}
      />
    </>
  );
}
