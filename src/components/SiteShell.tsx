import type { ReactNode } from "react";
import { whatsappLink } from "@/data/site";
import { getContent } from "@/lib/content";
import { clear, philosopher } from "@/lib/fonts";
import { graph, organizationSchema, sedeSchema, websiteSchema } from "@/lib/schema";
import { Footer } from "./Footer";
import { Header } from "./Header";
import { JsonLd } from "./ui";
import { WhatsAppFloat } from "./WhatsAppFloat";

/** Documento HTML de la web pública (encabezado, pie y WhatsApp). El panel /admin tiene el suyo. */
export async function SiteShell({ children }: { children: ReactNode }) {
  const { sedes, services, brand, rating } = await getContent();
  return (
    <html lang="es-CO" className={`${clear.variable} ${philosopher.variable}`}>
      <body className="flex min-h-screen flex-col">
        <a href="#contenido" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:rounded-full focus:bg-paper focus:px-4 focus:py-2 focus:text-ink">
          Saltar al contenido
        </a>
        <Header
          whatsappHref={whatsappLink(sedes[0])}
          rating={rating}
          sedes={sedes.map((s) => ({ id: s.id, name: s.shortName, detail: s.address.neighborhood, href: whatsappLink(s), laser: s.hasLaser }))}
        />
        <main id="contenido" className="flex-1">
          {children}
        </main>
        <Footer />
        <WhatsAppFloat
          options={sedes.map((s) => ({
            label: s.shortName,
            detail: `${s.address.neighborhood} · ${s.phone.display}`,
            href: whatsappLink(s),
            laser: s.hasLaser,
          }))}
        />
        <JsonLd data={graph(websiteSchema(brand), organizationSchema({ brand, sedes }), ...sedes.map((s) => sedeSchema(s, services)))} />
      </body>
    </html>
  );
}
