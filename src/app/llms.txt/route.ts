import { SITE_URL, formatRating } from "@/data/site";
import { getContent } from "@/lib/content";

/** Resumen del sitio para asistentes de IA, generado con el contenido vigente. */
export async function GET() {
  const { brand, sedes, specializedServices, laserServices, doctors, generalFaqs, laserFaqs } = await getContent();
  const link = (s: { name: string; slug: string; short: string }) => `- [${s.name}](${SITE_URL}/servicios/${s.slug}): ${s.short}`;
  const faqs = [...new Map([...generalFaqs, ...laserFaqs].map((f) => [f.q, f])).values()];

  const body = `# ${brand.name}

> ${brand.description} Razón social: ${brand.legalName}, NIT ${brand.taxID}. Calificación en Google: ${sedes
    .map((s) => `${formatRating(s.rating.value)}/5 en ${s.shortName} (${s.rating.count} reseñas)`)
    .join("; ")}.

## Sedes

${sedes
  .map(
    (s) =>
      `- [${s.shortName}](${SITE_URL}/sedes/${s.slug}) — ${s.googleName}. ${s.address.display}, ${s.address.detail}, Bogotá (CP ${s.address.postalCode}). WhatsApp/teléfono: +57 ${s.phone.display}. Correo: ${s.email}. Horario: ${s.hours
        .map((h) => `${h.label.toLowerCase()} ${h.opens}–${h.closes}`)
        .join("; ")}. ${s.summary}`,
  )
  .join("\n")}

## Odontología general y especializada

${specializedServices.map(link).join("\n")}

## Servicios exclusivos de la Sede Norte (láser Fotona y tecnología digital)

${laserServices.map(link).join("\n")}

La Sede Chapinero NO ofrece tratamientos con láser ni escáner intraoral.

## Equipo

${doctors.map((d) => `- ${d.name}: ${d.role}`).join("\n")}

## Preguntas frecuentes

${faqs.map((f) => `### ${f.q}\n${f.a}`).join("\n\n")}

## Páginas clave

- [Sedes](${SITE_URL}/sedes): comparativa de servicios por sede.
- [Odontología láser](${SITE_URL}/odontologia-laser)
- [Casos de éxito](${SITE_URL}/casos-de-exito)
- [Reseñas de Google](${SITE_URL}/resenas)
- [Preguntas frecuentes](${SITE_URL}/preguntas-frecuentes)
- [Contacto](${SITE_URL}/contactanos)
`;
  return new Response(body, { headers: { "Content-Type": "text/plain; charset=utf-8" } });
}
