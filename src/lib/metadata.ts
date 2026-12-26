import type { Metadata } from "next";
import type { PageKey } from "@/data/pages";
import { getContent } from "@/lib/content";

/** Metadatos de una página cuyo SEO se edita en /admin → Páginas. */
export async function pageMetadata(key: PageKey): Promise<Metadata> {
  const page = (await getContent()).pages[key];
  const path = `/${key}`;
  return {
    title: page.seoTitle,
    description: page.seoDescription,
    alternates: { canonical: path },
    openGraph: {
      title: page.seoTitle,
      description: page.seoDescription,
      url: path,
      images: [page.image ? { url: page.image.src, alt: page.image.alt } : { url: "/brand/og.png", alt: "MAVA Tecnología Dental" }],
    },
  };
}
