import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import "./globals.css";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { WhatsAppFloat } from "@/components/WhatsAppFloat";
import { JsonLd } from "@/components/ui";
import { SITE_URL, brand, sedes, whatsappLink } from "@/data/site";
import { graph, organizationSchema, sedeSchema, websiteSchema } from "@/lib/schema";

const clear = localFont({
  variable: "--font-clear",
  display: "swap",
  src: [
    { path: "../fonts/clear-sans-latin-300-normal.woff2", weight: "300", style: "normal" },
    { path: "../fonts/clear-sans-latin-400-normal.woff2", weight: "400", style: "normal" },
    { path: "../fonts/clear-sans-latin-500-normal.woff2", weight: "500", style: "normal" },
    { path: "../fonts/clear-sans-latin-700-normal.woff2", weight: "700", style: "normal" },
  ],
});

const philosopher = localFont({
  variable: "--font-philosopher",
  display: "swap",
  src: [
    { path: "../fonts/philosopher-latin-400-normal.woff2", weight: "400", style: "normal" },
    { path: "../fonts/philosopher-latin-400-italic.woff2", weight: "400", style: "italic" },
    { path: "../fonts/philosopher-latin-700-normal.woff2", weight: "700", style: "normal" },
    { path: "../fonts/philosopher-latin-700-italic.woff2", weight: "700", style: "italic" },
  ],
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "MAVA Tecnología Dental | Odontología especializada y láser en Bogotá",
    template: "%s | MAVA Tecnología Dental",
  },
  description:
    "Clínica dental en Bogotá con dos sedes: Norte (Usaquén), con láser Fotona y escáner intraoral 3D, y Chapinero. Diseño de sonrisa, implantes, rehabilitación oral y ortodoncia. 5,0★ en Google.",
  applicationName: brand.name,
  keywords: [
    "odontología láser Bogotá",
    "clínica dental Bogotá",
    "blanqueamiento láser Bogotá",
    "diseño de sonrisa Bogotá",
    "implantes dentales Bogotá",
    "odontólogo Usaquén",
    "odontólogo Chapinero",
  ],
  authors: [{ name: brand.name, url: SITE_URL }],
  creator: brand.name,
  publisher: brand.name,
  formatDetection: { telephone: true, address: true, email: true },
  openGraph: {
    type: "website",
    locale: "es_CO",
    siteName: brand.name,
    url: SITE_URL,
  },
  twitter: { card: "summary_large_image" },
  robots: { index: true, follow: true, googleBot: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1 } },
  category: "health",
  other: {
    "geo.region": "CO-DC",
    "geo.placename": "Bogotá",
  },
};

export const viewport: Viewport = {
  themeColor: "#0a0a0b",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  const [norte, chapinero] = sedes;
  return (
    <html lang="es-CO" className={`${clear.variable} ${philosopher.variable}`}>
      <body className="flex min-h-screen flex-col">
        <a href="#contenido" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:rounded-full focus:bg-paper focus:px-4 focus:py-2 focus:text-ink">
          Saltar al contenido
        </a>
        <Header
          whatsappHref={whatsappLink(norte)}
          sedes={[
            { id: norte.id, name: norte.shortName, detail: norte.address.neighborhood, href: whatsappLink(norte), laser: true },
            { id: chapinero.id, name: chapinero.shortName, detail: chapinero.address.neighborhood, href: whatsappLink(chapinero) },
          ]}
        />
        <main id="contenido" className="flex-1">
          {children}
        </main>
        <Footer />
        <WhatsAppFloat
          options={[
            { label: norte.shortName, detail: `${norte.address.neighborhood} · ${norte.phone.display}`, href: whatsappLink(norte), laser: true },
            { label: chapinero.shortName, detail: `${chapinero.address.neighborhood} · ${chapinero.phone.display}`, href: whatsappLink(chapinero) },
          ]}
        />
        <JsonLd data={graph(websiteSchema(), organizationSchema(), ...sedes.map(sedeSchema))} />
      </body>
    </html>
  );
}
