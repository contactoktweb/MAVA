import Image from "next/image";
import type { Metadata } from "next";
import { laserServices, sedes, generalFaqs, type Faq } from "@/data/site";
import { PageHero, ServiceCard, CtaBand, FaqSection, CtaButtons, ReviewsSection, CasesSection, MapCard } from "@/components/sections";
import { JsonLd, SectionHeader, LaserBadge } from "@/components/ui";
import { graph, webPageSchema } from "@/lib/schema";

const description =
  "Odontología láser en Bogotá con tecnología Fotona: blanqueamiento láser, retiro de carillas, retiro de caries y cirugías con láser, más escáner intraoral 3D. Exclusivo en MAVA Sede Norte, Usaquén.";

export const metadata: Metadata = {
  title: "Odontología láser en Bogotá con tecnología Fotona",
  description,
  alternates: { canonical: "/odontologia-laser" },
  openGraph: { title: "Odontología láser en Bogotá | MAVA Sede Norte", description, url: "/odontologia-laser", images: [{ url: "/images/laser-fotona-tratamiento-dental-bogota.webp" }] },
};

const faqs: Faq[] = [
  { q: "¿Qué es la odontología láser?", a: "Es el uso de energía láser de precisión en tratamientos dentales para eliminar o modificar tejido de forma selectiva. Permite procedimientos mínimamente invasivos, con menos ruido y vibración que la fresa y, en muchos casos, con menos anestesia y una recuperación más cómoda." },
  { q: "¿Dónde hay odontología láser en MAVA?", a: "Exclusivamente en MAVA Sede Norte: Cra. 45 #114-44, 3er piso, barrio San Patricio, Usaquén, Bogotá. La Sede Chapinero no cuenta con láser." },
  { q: "¿Qué tratamientos se hacen con láser en MAVA?", a: "Blanqueamiento láser, retiro de carillas con láser, retiro de caries con láser y cirugías con láser en tejidos blandos." },
  generalFaqs.find((f) => f.q.startsWith("¿Qué tipos de láser"))!,
  { q: "¿El láser dental es seguro?", a: "Sí, cuando lo aplica un profesional capacitado con los protocolos y protecciones adecuados (por ejemplo, gafas protectoras para el paciente y el equipo)." },
  { q: "¿Duele el tratamiento con láser?", a: "Suele ser más cómodo que las técnicas convencionales. En muchos procedimientos se reduce la necesidad de anestesia, aunque depende de cada caso." },
];

export default function LaserPage() {
  const norte = sedes[0];
  return (
    <>
      <PageHero
        eyebrow="Tecnología Fotona · Sede Norte"
        title={<>Odontología <em className="italic">láser</em> en Bogotá.</>}
        intro="Precisión, confort y recuperación más rápida. La tecnología láser Fotona y el escáner intraoral 3D de nuestra Sede Norte nos permiten tratamientos que la fresa convencional no puede ofrecer."
        image="/images/laser-fotona-tratamiento-dental-bogota.webp"
        imageAlt="Tratamiento con láser dental Fotona en MAVA Sede Norte"
        crumbs={[{ name: "Inicio", path: "/" }, { name: "Odontología láser", path: "/odontologia-laser" }]}
      >
        <LaserBadge className="mb-6" />
        <CtaButtons sede={norte} />
      </PageHero>

      <section className="bg-paper py-24">
        <div className="container-x grid gap-14 lg:grid-cols-2 lg:items-center">
          <div>
            <SectionHeader eyebrow="Qué es" title="Una luz de precisión, en lugar del ruido de la fresa." />
            <div className="prose-mava mt-8 text-lg">
              <p>La odontología láser utiliza energía de luz concentrada para trabajar sobre el diente, la encía o el hueso de forma selectiva. El resultado: procedimientos <strong>mínimamente invasivos</strong>, con menos vibración, menos sangrado y, en muchos casos, menos anestesia.</p>
              <p>En MAVA trabajamos con <strong>láser de erbio Fotona (Er:YAG)</strong> para caries, retiro de carillas, blanqueamiento y tejidos blandos, y con <strong>Láser Therapy (fotobiomodulación)</strong> para favorecer la cicatrización, disminuir la inflamación y aliviar el dolor. Ambas tecnologías están en nuestra <strong>Sede Norte</strong>, en Usaquén.</p>
            </div>
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div className="relative aspect-[3/4] overflow-hidden rounded-3xl"><Image src="/images/equipo-laser-fotona-sede-norte.webp" alt="Equipo láser Fotona" fill sizes="(min-width:1024px) 25vw, 50vw" className="object-cover" /></div>
            <div className="relative mt-12 aspect-[3/4] overflow-hidden rounded-3xl"><Image src="/images/odontologia-laser-dra-natalia.webp" alt="Procedimiento con láser dental en MAVA" fill sizes="(min-width:1024px) 25vw, 50vw" className="object-cover" /></div>
          </div>
        </div>
      </section>

      <section className="bg-ink py-24 text-paper">
        <div className="container-x">
          <SectionHeader tone="light" eyebrow="Tratamientos" title="Lo que hacemos con láser y tecnología digital." />
          <div className="mt-14 grid gap-6 text-ink sm:grid-cols-2 lg:grid-cols-3">
            {laserServices.map((s) => <ServiceCard key={s.slug} service={s} />)}
          </div>
        </div>
      </section>

      <section className="bg-bone py-24">
        <div className="container-x">
          <SectionHeader eyebrow="Láser vs. técnica convencional" title="¿Qué cambia para ti?" />
          <div className="mt-12 overflow-x-auto rounded-3xl bg-paper ring-1 ring-ink/8">
            <table className="w-full min-w-[560px] text-left text-sm">
              <thead><tr className="border-b border-ink/10"><th className="px-6 py-4 text-stone font-medium">Aspecto</th><th className="px-6 py-4">Con láser</th><th className="px-6 py-4 text-stone">Convencional</th></tr></thead>
              <tbody>
                {[
                  ["Ruido y vibración", "Mínimos", "Fresa rotatoria"],
                  ["Anestesia", "En muchos casos, menor", "Habitual"],
                  ["Sangrado en tejidos blandos", "Menor (el láser coagula)", "Mayor"],
                  ["Conservación del diente", "Selectivo", "Depende del caso"],
                  ["Recuperación", "Generalmente más cómoda", "Estándar"],
                ].map(([a, b, c]) => (
                  <tr key={a} className="border-t border-ink/5"><th scope="row" className="px-6 py-4 font-normal">{a}</th><td className="px-6 py-4 font-medium">{b}</td><td className="px-6 py-4 text-graphite">{c}</td></tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="mt-4 text-xs text-stone">Información general. La indicación de cada técnica se define en la valoración clínica.</p>
        </div>
      </section>

      <CasesSection slugs={["blanqueamiento"]} title="Blanqueamiento láser: antes y después." />
      <ReviewsSection sede="norte" limit={6} />
      <FaqSection faqs={faqs} title="Preguntas sobre odontología láser." tone="bone" />
      <section className="bg-paper py-20"><div className="container-x max-w-3xl"><MapCard sede={norte} /></div></section>
      <CtaBand sede={norte} title="Vive la odontología láser en Sede Norte." />
      <JsonLd data={graph(webPageSchema({ path: "/odontologia-laser", name: "Odontología láser en Bogotá", description }))} />
    </>
  );
}
