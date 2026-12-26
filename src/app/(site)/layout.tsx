import type { Metadata, Viewport } from "next";
import "../globals.css";
import { SiteShell } from "@/components/SiteShell";
import { SITE_URL } from "@/data/site";
import { getContent } from "@/lib/content";

export async function generateMetadata(): Promise<Metadata> {
  const { home, brand } = await getContent();
  return {
    metadataBase: new URL(SITE_URL),
    title: {
      default: home.seoTitle,
      template: "%s | MAVA Tecnología Dental",
    },
    description: home.seoDescription,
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
}

export const viewport: Viewport = {
  themeColor: "#0a0a0b",
  width: "device-width",
  initialScale: 1,
};

export default function SiteLayout({ children }: { children: React.ReactNode }) {
  return <SiteShell>{children}</SiteShell>;
}
