import type { Metadata } from "next";
import "./globals.css";
import { NotFoundContent } from "@/components/NotFoundContent";
import { SiteShell } from "@/components/SiteShell";
import { SITE_URL } from "@/data/site";

export const metadata: Metadata = { metadataBase: new URL(SITE_URL), title: "Página no encontrada | MAVA Tecnología Dental", robots: { index: false } };

export default function GlobalNotFound() {
  return (
    <SiteShell>
      <NotFoundContent />
    </SiteShell>
  );
}
