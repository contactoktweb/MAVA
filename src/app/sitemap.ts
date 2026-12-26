import type { MetadataRoute } from "next";
import { SITE_URL } from "@/data/site";
import { getContent } from "@/lib/content";

const abs = (src: string) => (src.startsWith("http") ? src.replace(/&/g, "&amp;") : `${SITE_URL}${src}`);

const lastModified = new Date("2026-12-26");

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const { sedes, services } = await getContent();
  const staticRoutes: [string, number][] = [
    ["", 1],
    ["/sedes", 0.9],
    ["/servicios", 0.9],
    ["/odontologia-laser", 0.9],
    ["/especialistas", 0.6],
    ["/casos-de-exito", 0.7],
    ["/resenas", 0.7],
    ["/preguntas-frecuentes", 0.6],
    ["/contactanos", 0.8],
    ["/politica-de-privacidad-y-datos", 0.2],
  ];
  return [
    ...staticRoutes.map(([p, priority]) => ({ url: `${SITE_URL}${p}`, lastModified, priority })),
    ...sedes.map((s) => ({
      url: `${SITE_URL}/sedes/${s.slug}`,
      lastModified,
      priority: 0.9,
      images: [abs(s.image)],
    })),
    ...services.map((s) => ({
      url: `${SITE_URL}/servicios/${s.slug}`,
      lastModified,
      priority: 0.8,
      images: [abs(s.image)],
    })),
  ];
}
