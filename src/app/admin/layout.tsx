import type { Metadata } from "next";
import { SITE_URL } from "@/data/site";

export { viewport } from "next-sanity/studio";
export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: "Administración | MAVA",
  robots: { index: false, follow: false },
  referrer: "same-origin",
};

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="es">
      <body style={{ margin: 0 }}>{children}</body>
    </html>
  );
}
