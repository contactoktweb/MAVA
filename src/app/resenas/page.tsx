import type { Metadata } from "next";
import { sedes, totalReviews, googleReviewsLink, googleWriteReviewLink } from "@/data/site";
import { reviews } from "@/data/reviews";
import { PageHero, ReviewCard, CtaBand, RatingSummary } from "@/components/sections";
import { JsonLd, SectionHeader } from "@/components/ui";
import { graph, webPageSchema } from "@/lib/schema";

const description = `Opiniones reales de pacientes de MAVA Tecnología Dental en Google: 5,0 de 5 con ${totalReviews} reseñas entre Sede Norte (Usaquén) y Sede Chapinero, Bogotá.`;

export const metadata: Metadata = {
  title: "Reseñas y opiniones de pacientes en Google",
  description,
  alternates: { canonical: "/resenas" },
  openGraph: { title: "Reseñas de MAVA Tecnología Dental", description, url: "/resenas" },
};

export default function ResenasPage() {
  return (
    <>
      <PageHero
        eyebrow="Reseñas de Google"
        title={<>5,0 estrellas, <em className="italic">en ambas sedes</em>.</>}
        intro={`${totalReviews} pacientes nos han calificado en Google. Estas son sus palabras, tal como las publicaron.`}
        crumbs={[{ name: "Inicio", path: "/" }, { name: "Reseñas", path: "/resenas" }]}
      >
        <RatingSummary tone="light" />
      </PageHero>
      {sedes.map((s) => {
        const list = reviews.filter((r) => r.sede === s.id);
        return (
          <section key={s.id} className={`${s.id === "norte" ? "bg-bone" : "bg-paper"} py-24`}>
            <div className="container-x">
              <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
                <SectionHeader eyebrow={`${s.rating.count} reseñas · 5,0 ★`} title={`Reseñas de ${s.shortName}.`} />
                <div className="flex flex-wrap gap-3">
                  <a href={googleReviewsLink(s)} target="_blank" rel="noopener" className="btn-ghost-dark !py-2.5">Ver en Google</a>
                  <a href={googleWriteReviewLink(s)} target="_blank" rel="noopener" className="btn-dark !py-2.5">Dejar una reseña</a>
                </div>
              </div>
              <div className="mt-12 columns-1 gap-6 sm:columns-2 lg:columns-3 [&>*]:mb-6 [&>*]:break-inside-avoid">
                {list.map((r) => <ReviewCard key={r.id} r={r} />)}
              </div>
            </div>
          </section>
        );
      })}
      <p className="container-x pb-12 text-xs text-stone">
        Reseñas públicas de los perfiles de Google Business de MAVA, actualizadas a diciembre de 2026. Se muestran con nombre abreviado; se omiten calificaciones sin comentario.
      </p>
      <CtaBand />
      <JsonLd data={graph(webPageSchema({ path: "/resenas", name: "Reseñas de MAVA Tecnología Dental", description }))} />
    </>
  );
}
