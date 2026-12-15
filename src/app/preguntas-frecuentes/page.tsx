import type { Metadata } from "next";
import { generalFaqs, services } from "@/data/site";
import { PageHero, FaqSection, CtaBand } from "@/components/sections";
import { JsonLd } from "@/components/ui";
import { graph, webPageSchema, faqSchema } from "@/lib/schema";

const description =
  "Preguntas frecuentes sobre MAVA Tecnología Dental en Bogotá: sedes, horarios, odontología láser, blanqueamiento, carillas, implantes, ortodoncia y cómo agendar una valoración.";

export const metadata: Metadata = {
  title: "Preguntas frecuentes",
  description,
  alternates: { canonical: "/preguntas-frecuentes" },
};

export default function FaqPage() {
  return (
    <>
      <PageHero
        eyebrow="Preguntas frecuentes"
        title={<>Todo lo que nos <em className="italic">preguntan</em>.</>}
        intro="Respuestas directas sobre nuestras sedes, tratamientos y tecnología."
        crumbs={[{ name: "Inicio", path: "/" }, { name: "Preguntas frecuentes", path: "/preguntas-frecuentes" }]}
      />
      <FaqSection faqs={generalFaqs} title="Sobre MAVA y nuestras sedes." id="mava" withSchema={false} />
      {services.map((s, i) => (
        <FaqSection key={s.slug} id={s.slug} faqs={s.faqs} title={s.name + "."} tone={i % 2 === 0 ? "bone" : "light"} withSchema={false} />
      ))}
      <CtaBand />
      <JsonLd data={graph(webPageSchema({ path: "/preguntas-frecuentes", name: "Preguntas frecuentes MAVA", description }), faqSchema([...generalFaqs, ...services.flatMap((s) => s.faqs)]))} />
    </>
  );
}
