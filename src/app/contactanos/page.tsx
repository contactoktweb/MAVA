import type { Metadata } from "next";
import { sedes, whatsappLink } from "@/data/site";
import { PageHero, MapCard, CtaBand } from "@/components/sections";
import { JsonLd, IconWhatsApp, IconMail, IconClock, IconPin, LaserBadge } from "@/components/ui";
import { graph, webPageSchema } from "@/lib/schema";

const description =
  "Contacta a MAVA Tecnología Dental en Bogotá. Sede Norte: 316 289 8006, Cra. 45 #114-44. Sede Chapinero: 322 703 3723, Cra. 9 #48-51. Agenda tu valoración por WhatsApp.";

export const metadata: Metadata = {
  title: "Contacto y citas: agenda tu valoración",
  description,
  alternates: { canonical: "/contactanos" },
  openGraph: { title: "Contacto | MAVA Tecnología Dental", description, url: "/contactanos" },
};

export default function ContactPage() {
  return (
    <>
      <PageHero
        eyebrow="Contáctanos"
        title={<>Agenda tu <em className="italic">valoración</em>.</>}
        intro="Escríbenos por WhatsApp a la sede que prefieras. Te respondemos lo antes posible para coordinar fecha y hora."
        crumbs={[{ name: "Inicio", path: "/" }, { name: "Contacto", path: "/contactanos" }]}
      />
      <section className="bg-paper py-24">
        <div className="container-x grid gap-6 lg:grid-cols-2">
          {sedes.map((s) => (
            <article key={s.id} className={`rounded-[28px] p-8 sm:p-10 ${s.hasLaser ? "bg-ink text-paper" : "bg-bone"}`}>
              {s.hasLaser && <LaserBadge className="mb-5" />}
              <h2 className="text-4xl">{s.shortName}</h2>
              <p className={`mt-2 ${s.hasLaser ? "text-paper/60" : "text-stone"}`}>{s.googleName}</p>
              <ul className={`mt-8 space-y-4 ${s.hasLaser ? "text-paper/80" : "text-graphite"}`}>
                <li className="flex gap-3"><IconPin className="mt-0.5 shrink-0" />{s.address.display} · {s.address.detail}, Bogotá</li>
                <li className="flex gap-3"><IconClock className="mt-0.5 shrink-0" /><span>{s.hours.map((h) => <span key={h.label} className="block">{h.label}: {h.opens} – {h.closes}</span>)}</span></li>
                <li className="flex gap-3"><IconMail className="mt-0.5 shrink-0" /><a href={`mailto:${s.email}`} className="underline-offset-4 hover:underline">{s.email}</a></li>
              </ul>
              <a href={whatsappLink(s)} target="_blank" rel="noopener" className={`mt-10 w-full sm:w-auto ${s.hasLaser ? "btn-light" : "btn-dark"}`}>
                <IconWhatsApp /> WhatsApp {s.phone.display}
              </a>
            </article>
          ))}
        </div>
        <div className="container-x mt-6 grid gap-6 lg:grid-cols-2">
          {sedes.map((s) => <MapCard key={s.id} sede={s} />)}
        </div>
      </section>
      <CtaBand />
      <JsonLd data={graph({ ...webPageSchema({ path: "/contactanos", name: "Contacto MAVA Tecnología Dental", description }), "@type": "ContactPage" })} />
    </>
  );
}
