import type { MetadataRoute } from "next";
import { SITE_URL } from "@/data/site";

// Permitimos explícitamente buscadores y motores de respuesta con IA (GEO/AEO).
const aiBots = [
  "GPTBot",
  "OAI-SearchBot",
  "ChatGPT-User",
  "ClaudeBot",
  "Claude-SearchBot",
  "Claude-User",
  "PerplexityBot",
  "Perplexity-User",
  "Google-Extended",
  "Applebot-Extended",
  "Bingbot",
];

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      { userAgent: "*", allow: "/", disallow: "/admin" },
      ...aiBots.map((ua) => ({ userAgent: ua, allow: "/", disallow: "/admin" })),
    ],
    sitemap: `${SITE_URL}/sitemap.xml`,
    host: SITE_URL,
  };
}
