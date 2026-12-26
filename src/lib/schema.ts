import {
  SITE_URL,
  googleCidLink,
  type Faq,
  type Sede,
  type Service,
} from "@/data/site";
import type { SiteContent } from "@/lib/content";

const ORG_ID = `${SITE_URL}/#organization`;
const sedeId = (s: Sede) => `${SITE_URL}/sedes/${s.slug}#dentist`;
const abs = (path: string) => (path.startsWith("http") ? path : `${SITE_URL}${path}`);

export function organizationSchema({ brand, sedes }: Pick<SiteContent, "brand" | "sedes">) {
  return {
    "@type": ["Organization", "MedicalOrganization"],
    "@id": ORG_ID,
    name: brand.name,
    alternateName: ["MAVA", "MAVA Odontología", "MAVA Odontología Especializada"],
    legalName: brand.legalName,
    taxID: brand.taxID,
    url: SITE_URL,
    logo: { "@type": "ImageObject", url: abs("/brand/logo-512.png"), width: 512, height: 512 },
    image: abs("/brand/og.png"),
    description: brand.description,
    medicalSpecialty: "Dentistry",
    knowsAbout: [
      "Odontología láser",
      "Láser Fotona",
      "Blanqueamiento dental láser",
      "Diseño de sonrisa",
      "Implantes dentales",
      "Rehabilitación oral",
      "Ortodoncia",
      "Escáner intraoral 3D",
    ],
    areaServed: { "@type": "City", name: "Bogotá", containedInPlace: { "@type": "Country", name: "Colombia" } },
    sameAs: sedes.map(googleCidLink),
    subOrganization: sedes.map((s) => ({ "@id": sedeId(s) })),
  };
}

export function sedeSchema(s: Sede, services: Service[]) {
  const offered = services.filter((sv) => sv.sedes.includes(s.id));
  return {
    "@type": "Dentist",
    "@id": sedeId(s),
    name: s.googleName,
    url: `${SITE_URL}/sedes/${s.slug}`,
    parentOrganization: { "@id": ORG_ID },
    image: [abs(s.image)],
    logo: abs("/brand/logo-512.png"),
    description: s.summary,
    telephone: s.phone.e164,
    email: s.email,
    address: {
      "@type": "PostalAddress",
      streetAddress: s.address.street,
      addressLocality: s.address.locality,
      addressRegion: "Bogotá D.C.",
      postalCode: s.address.postalCode,
      addressCountry: "CO",
    },
    geo: { "@type": "GeoCoordinates", latitude: s.geo.lat, longitude: s.geo.lng },
    hasMap: googleCidLink(s),
    openingHoursSpecification: s.hours.map((h) => ({
      "@type": "OpeningHoursSpecification",
      dayOfWeek: h.days,
      opens: h.opens,
      closes: h.closes,
    })),
    areaServed: { "@type": "City", name: "Bogotá" },
    currenciesAccepted: "COP",
    availableService: offered.map((sv) => ({
      "@type": "MedicalProcedure",
      name: sv.name,
      url: `${SITE_URL}/servicios/${sv.slug}`,
    })),
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: `Servicios de ${s.shortName}`,
      itemListElement: offered.map((sv) => ({
        "@type": "Offer",
        itemOffered: { "@type": "Service", name: sv.name, url: `${SITE_URL}/servicios/${sv.slug}` },
      })),
    },
    knowsAbout: s.hasLaser ? ["Odontología láser", "Láser Fotona", "Escáner intraoral 3D"] : undefined,
  };
}

export function serviceSchema(sv: Service, sedes: Sede[]) {
  return {
    "@type": "Service",
    "@id": `${SITE_URL}/servicios/${sv.slug}#service`,
    name: sv.name,
    serviceType: sv.name,
    description: sv.answer,
    url: `${SITE_URL}/servicios/${sv.slug}`,
    image: abs(sv.image),
    category: sv.category === "laser" ? "Odontología láser" : "Odontología especializada",
    areaServed: { "@type": "City", name: "Bogotá" },
    provider: sedes.filter((s) => sv.sedes.includes(s.id)).map((s) => ({ "@id": sedeId(s) })),
    brand: { "@id": ORG_ID },
  };
}

export function faqSchema(faqs: Faq[]) {
  return {
    "@type": "FAQPage",
    mainEntity: faqs.map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: { "@type": "Answer", text: f.a },
    })),
  };
}

export function breadcrumbSchema(items: { name: string; path: string }[]) {
  return {
    "@type": "BreadcrumbList",
    itemListElement: items.map((it, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: it.name,
      item: `${SITE_URL}${it.path}`,
    })),
  };
}

export function webPageSchema(opts: { path: string; name: string; description: string; about?: object[] }) {
  return {
    "@type": "WebPage",
    "@id": `${SITE_URL}${opts.path}#webpage`,
    url: `${SITE_URL}${opts.path}`,
    name: opts.name,
    description: opts.description,
    inLanguage: "es-CO",
    isPartOf: { "@id": `${SITE_URL}/#website` },
    about: opts.about ?? [{ "@id": ORG_ID }],
    dateModified: "2026-12-15",
  };
}

export function websiteSchema(brand: SiteContent["brand"]) {
  return {
    "@type": "WebSite",
    "@id": `${SITE_URL}/#website`,
    url: SITE_URL,
    name: brand.name,
    inLanguage: "es-CO",
    publisher: { "@id": ORG_ID },
  };
}

export function graph(...nodes: object[]) {
  return { "@context": "https://schema.org", "@graph": nodes };
}
