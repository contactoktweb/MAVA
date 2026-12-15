import type { MetadataRoute } from "next";
import { SITE_URL, sedes, services } from "@/data/site";

const lastModified = new Date("2026-12-15");

export default function sitemap(): MetadataRoute.Sitemap {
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
      images: [`${SITE_URL}${s.image}`],
    })),
    ...services.map((s) => ({
      url: `${SITE_URL}/servicios/${s.slug}`,
      lastModified,
      priority: 0.8,
      images: [`${SITE_URL}${s.image}`],
    })),
  ];
}
