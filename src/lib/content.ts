import { cacheLife, cacheTag } from "next/cache";
import { createImageUrlBuilder } from "@sanity/image-url";
import * as local from "@/data/site";
import { home as localHome, pages as localPages, type HomeContent, type PageContent, type PageKey, type Picture } from "@/data/pages";
import { laserPhoto, sectionKeys, sections as localSections, type SectionKey, type SectionText } from "@/data/sections";
import { reviews as localReviews, type Review } from "@/data/reviews";
import type { Case, Doctor, Faq, FaqAuto, FaqPlace, FaqSource, Sede, SedeId, Service } from "@/data/site";
import { apiVersion, dataset, projectId } from "@/sanity/env";
import { contentQuery } from "@/sanity/query";

/* ------------------------------------------------------------------ */
/* Contenido del sitio                                                  */
/* ------------------------------------------------------------------ */

export type SiteContent = {
  brand: { name: string; legalName: string; taxID: string; description: string };
  home: HomeContent;
  pages: Record<PageKey, PageContent>;
  sections: Record<SectionKey, SectionText>;
  laserPhoto: Picture;
  sedes: Sede[];
  services: Service[];
  specializedServices: Service[];
  laserServices: Service[];
  doctors: Doctor[];
  cases: Case[];
  reviews: Review[];
  generalFaqs: Faq[];
  laserFaqs: Faq[];
  totalReviews: number;
  /** Promedio de las sedes ponderado por número de reseñas, p. ej. "5,0". */
  rating: string;
  ratingValue: number;
};

type Raw = {
  config: { nombre?: string; descripcion?: string; razonSocial?: string; nit?: string } | null;
  contacto: ({ mensajeWhatsapp?: string } & Partial<Record<SedeId, RawContact | null>>) | null;
  secciones: ({ fotoLaser?: RawImage } & Partial<Record<SectionKey, { etiqueta?: string; titulo?: string; introduccion?: string } | null>>) | null;
  inicio: RawHome | null;
  paginas: RawPage[];
  sedes: RawSede[];
  servicios: RawService[];
  doctores: { nombre?: string; cargo?: string; foto?: RawImage }[];
  casos: { slug: string; titulo?: string; antes?: RawImage; despues?: RawImage }[];
  resenas: { id: string; autor?: string; calificacion?: number; fecha?: string; sede?: SedeId; texto?: string; enlace?: string }[];
  preguntas: RawFaq[];
};
type RawImage = {
  alt?: string;
  asset?: { _ref: string };
  hotspot?: { x: number; y: number };
  crop?: { top: number; bottom: number; left: number; right: number };
} | null;
type RawSeo = { titulo?: string; descripcion?: string } | null;
type RawPair = { titulo?: string; texto?: string };
type RawHome = {
  etiqueta?: string; etiqueta2?: string; titulo?: string; introduccion?: string; resumen?: string; seo?: RawSeo;
  fotos?: { titulo?: string; subtitulo?: string; foto?: RawImage }[] | null;
  pilares?: RawPair[] | null;
  experiencia?: { etiqueta?: string; titulo?: string; introduccion?: string; fotos?: RawImage[] | null } | null;
};
type RawPage = {
  clave?: string; etiqueta?: string; titulo?: string; introduccion?: string; seo?: RawSeo; mision?: string; vision?: string;
  foto?: RawImage; galeria?: RawImage[] | null; cuerpo?: string; nota?: string; puntos?: string[] | null;
  comparacion?: { aspecto?: string; laser?: string; convencional?: string }[] | null; apartados?: RawPair[] | null;
};
type RawContact = {
  direccion?: string; direccionDetalle?: string; barrio?: string; telefono?: string; correo?: string;
  horarios?: { etiqueta?: string; dias?: string[]; abre?: string; cierra?: string }[] | null;
};
type RawSede = {
  clave?: SedeId; nombreCorto?: string; nombreGoogle?: string; titular?: string; descripcion?: string; resumen?: string; seo?: RawSeo;
  codigoPostal?: string; ubicacion?: { lat?: number; lng?: number } | null;
  googlePlaceId?: string; googleCid?: string; calificacion?: number; numeroResenas?: number;
  foto?: RawImage; galeria?: RawImage[] | null;
};
type RawService = {
  slug: string; nombre?: string; resumen?: string; categoria?: Service["category"]; sedes?: SedeId[] | null; titulo?: string;
  introduccion?: string; respuesta?: string; seo?: RawSeo; beneficios?: RawPair[] | null; pasos?: RawPair[] | null;
  opciones?: RawPair[] | null; preguntas?: { pregunta?: string; respuesta?: string }[] | null; caso?: string | null; foto?: RawImage;
};
type RawFaq = {
  pregunta?: string; automatica?: FaqAuto | "no"; respuesta?: string; introduccion?: string;
  filas?: { etiqueta?: string; texto?: string }[] | null; cierre?: string; ubicaciones?: FaqPlace[] | null;
};

/* ----------------------------- Imágenes ----------------------------- */

const builder = createImageUrlBuilder({ projectId, dataset });

function picture(img: RawImage | undefined, alt = "", width = 1800): Picture | undefined {
  if (!img?.asset?._ref) return undefined;
  const src = builder
    .image({ asset: img.asset, crop: img.crop ?? undefined, hotspot: img.hotspot ? { ...img.hotspot, width: 1, height: 1 } : undefined })
    .width(width)
    .fit("max")
    .auto("format")
    .url();
  const pct = (n: number) => `${Math.round(n * 100)}%`;
  return { src, alt: img.alt || alt, pos: img.hotspot ? `${pct(img.hotspot.x)} ${pct(img.hotspot.y)}` : undefined };
}
const pictures = (list: RawImage[] | null | undefined, alt = "") => (list ?? []).map((i) => picture(i, alt)).filter((p): p is Picture => !!p);
const pairs = (list: RawPair[] | null | undefined) =>
  (list ?? []).filter((x) => x.titulo).map((x) => ({ title: x.titulo!, text: x.texto ?? "" }));

/* ------------------------- Sanity → sitio --------------------------- */

/** "Cra. 45 # 114 – 44, 3er piso" → "Cra. 45 #114-44, 3er piso": el formato que esperan Google y los mapas. */
const shortAddress = (s: string) => s.replace(/#\s+/g, "#").replace(/(\d)\s*[–—-]\s*(\d)/g, "$1-$2").trim();

function mapSede(base: Sede, raw: RawSede | undefined, contact: RawContact | null | undefined, message: string): Sede {
  const c = contact ?? {};
  const digits = c.telefono?.replace(/\D/g, "").slice(-10);
  const photo = picture(raw?.foto);
  const hours = (c.horarios ?? []).filter((h) => h.etiqueta && h.abre && h.cierra);
  const r = raw ?? {};
  return {
    ...base,
    shortName: r.nombreCorto || base.shortName,
    googleName: r.nombreGoogle || base.googleName,
    summary: r.descripcion || base.summary,
    brief: r.resumen || base.brief,
    heroTitle: r.titular || base.heroTitle,
    address: {
      ...base.address,
      display: c.direccion || base.address.display,
      detail: c.direccionDetalle || base.address.detail,
      neighborhood: c.barrio || base.address.neighborhood,
      street: c.direccion ? shortAddress(c.direccion) : base.address.street,
      postalCode: r.codigoPostal || base.address.postalCode,
    },
    geo: r.ubicacion?.lat && r.ubicacion?.lng ? { lat: r.ubicacion.lat, lng: r.ubicacion.lng } : base.geo,
    phone:
      digits?.length === 10
        ? { display: `${digits.slice(0, 3)} ${digits.slice(3, 6)} ${digits.slice(6)}`, e164: `+57${digits}`, whatsapp: `57${digits}`, message }
        : { ...base.phone, message },
    email: c.correo || base.email,
    hours: hours.length ? hours.map((h) => ({ label: h.etiqueta!, days: h.dias ?? [], opens: h.abre!, closes: h.cierra! })) : base.hours,
    placeId: r.googlePlaceId || base.placeId,
    cid: r.googleCid || base.cid,
    rating: { value: r.calificacion ?? base.rating.value, count: r.numeroResenas ?? base.rating.count },
    image: photo?.src ?? base.image,
    imageAlt: photo ? photo.alt || base.imageAlt : base.imageAlt,
    gallery: raw ? pictures(r.galeria, `Instalaciones de MAVA ${base.shortName}`) : base.gallery,
    seoTitle: r.seo?.titulo || base.seoTitle,
    seoDescription: r.seo?.descripcion || base.seoDescription,
  };
}

function mapService(raw: RawService): Service {
  const photo = picture(raw.foto, raw.nombre);
  const category = raw.categoria === "laser" ? "laser" : "especializada";
  const name = raw.nombre ?? raw.slug;
  return {
    slug: raw.slug,
    name,
    short: raw.resumen ?? "",
    category,
    // El láser y el escáner solo están en las sedes que tienen esa tecnología.
    sedes: category === "laser" ? local.sedes.filter((s) => s.hasLaser).map((s) => s.id) : raw.sedes?.length ? raw.sedes : local.sedes.map((s) => s.id),
    title: raw.titulo || raw.seo?.titulo || name,
    metaDescription: raw.seo?.descripcion || raw.resumen || "",
    seoTitle: raw.seo?.titulo || undefined,
    intro: raw.introduccion ?? "",
    answer: raw.respuesta ?? "",
    benefits: pairs(raw.beneficios),
    steps: raw.pasos?.length ? pairs(raw.pasos) : undefined,
    options: raw.opciones?.length ? pairs(raw.opciones) : undefined,
    image: photo?.src ?? "/images/consultorio-mava-bogota.webp",
    imageAlt: photo?.alt || name,
    caseSlug: raw.caso ?? undefined,
    faqs: (raw.preguntas ?? []).filter((p) => p.pregunta && p.respuesta).map((p) => ({ q: p.pregunta!, a: p.respuesta! })),
  };
}

function mapFaq(raw: RawFaq): FaqSource {
  return {
    q: raw.pregunta ?? "",
    a: raw.respuesta,
    auto: raw.automatica && raw.automatica !== "no" ? raw.automatica : undefined,
    intro: raw.introduccion || undefined,
    outro: raw.cierre || undefined,
    rows: raw.filas?.length ? raw.filas.filter((f) => f.etiqueta).map((f) => ({ label: f.etiqueta!, text: f.texto ?? "" })) : undefined,
    places: raw.ubicaciones?.length ? raw.ubicaciones : ["general"],
  };
}

function mapHome(raw: RawHome | null): HomeContent {
  if (!raw) return localHome;
  const slides = (raw.fotos ?? []).flatMap((f) => {
    const p = picture(f.foto, f.titulo, 2400);
    return p ? [{ ...p, label: f.titulo ?? "", sub: f.subtitulo ?? "" }] : [];
  });
  const pillars = pairs(raw.pilares);
  const images = pictures(raw.experiencia?.fotos);
  const x = localHome.experience;
  return {
    eyebrow: raw.etiqueta || localHome.eyebrow,
    eyebrow2: raw.etiqueta2 ?? "",
    title: raw.titulo || localHome.title,
    intro: raw.introduccion || localHome.intro,
    slides: slides.length === 4 ? slides : localHome.slides,
    pillars: pillars.length ? pillars : localHome.pillars,
    summary: raw.resumen || localHome.summary,
    experience: {
      eyebrow: raw.experiencia?.etiqueta || x.eyebrow,
      title: raw.experiencia?.titulo || x.title,
      intro: raw.experiencia?.introduccion || x.intro,
      images: images.length === 3 ? images : x.images,
    },
    seoTitle: raw.seo?.titulo || localHome.seoTitle,
    seoDescription: raw.seo?.descripcion || localHome.seoDescription,
  };
}

function mapPages(raws: RawPage[]): Record<PageKey, PageContent> {
  const keys = Object.keys(localPages) as PageKey[];
  return Object.fromEntries(
    keys.map((key) => {
      const base = localPages[key];
      const raw = raws.find((r) => r.clave === key);
      if (!raw) return [key, base];
      const gallery = pictures(raw.galeria);
      return [
        key,
        {
          ...base,
          eyebrow: raw.etiqueta || base.eyebrow,
          title: raw.titulo || base.title,
          intro: raw.introduccion ?? "",
          image: picture(raw.foto),
          seoTitle: raw.seo?.titulo || base.seoTitle,
          seoDescription: raw.seo?.descripcion || base.seoDescription,
          mission: raw.mision || base.mission,
          vision: raw.vision || base.vision,
          gallery: base.gallery && gallery,
          body: raw.cuerpo || base.body,
          note: raw.nota ?? base.note,
          bullets: raw.puntos?.length ? raw.puntos : base.bullets,
          comparison: raw.comparacion?.length
            ? raw.comparacion.map((c) => ({ aspect: c.aspecto ?? "", laser: c.laser ?? "", conventional: c.convencional ?? "" }))
            : base.comparison,
          parts: raw.apartados?.length ? pairs(raw.apartados) : base.parts,
        },
      ];
    }),
  ) as Record<PageKey, PageContent>;
}

function mapSections(raw: Raw["secciones"]): Record<SectionKey, SectionText> {
  return Object.fromEntries(
    sectionKeys.map((key) => {
      const base: SectionText = localSections[key];
      const r = raw?.[key];
      // Con el panel cargado, dejar vacío un texto opcional lo quita de la web.
      return [key, r ? { eyebrow: r.etiqueta, title: r.titulo || base.title, intro: r.introduccion } : { eyebrow: base.eyebrow, title: base.title, intro: base.intro }];
    }),
  ) as Record<SectionKey, SectionText>;
}

/** Reemplaza los comodines ({calificacion}, {telefonoNorte}…) en todos los textos de un objeto. */
function fill<T>(value: T, vars: Record<string, string>): T {
  if (typeof value === "string") return value.replace(/\{(\w+)\}/g, (m, k: string) => vars[k] ?? m) as T;
  if (Array.isArray(value)) return value.map((v) => fill(v, vars)) as T;
  if (value && typeof value === "object") return Object.fromEntries(Object.entries(value).map(([k, v]) => [k, fill(v, vars)])) as T;
  return value;
}

export function buildContent(raw: Raw | null): SiteContent {
  // Sin el documento "configuracion" el panel aún no se ha cargado: se usa el contenido local.
  const data = raw?.config ? raw : null;
  const message = data?.contacto?.mensajeWhatsapp || local.brand.whatsappMessage;
  const sedes = local.sedes.map((s) => mapSede(s, data?.sedes.find((r) => r.clave === s.id), data?.contacto?.[s.id], message));
  const faqs = data ? data.preguntas.filter((f) => f.pregunta).map(mapFaq) : local.faqs;

  const totalReviews = sedes.reduce((n, s) => n + s.rating.count, 0);
  const ratingValue = totalReviews ? sedes.reduce((n, s) => n + s.rating.value * s.rating.count, 0) / totalReviews : 0;
  const rating = local.formatRating(ratingValue);
  const vars: Record<string, string> = { calificacion: rating, resenas: String(totalReviews) };
  for (const s of sedes) {
    const suffix = s.id[0].toUpperCase() + s.id.slice(1);
    vars[`telefono${suffix}`] = s.phone.display;
    vars[`direccion${suffix}`] = s.address.street.split(",")[0];
  }
  const services = fill(data ? data.servicios.map(mapService) : local.services, vars);
  const faqsFor = (place: FaqPlace) => faqs.filter((f) => f.places.includes(place)).map((f) => fill(local.resolveFaq(f, sedes), vars));

  return {
    brand: {
      name: data?.config?.nombre || local.brand.name,
      legalName: data?.config?.razonSocial || local.brand.legalName,
      taxID: data?.config?.nit || local.brand.taxID,
      description: data?.config?.descripcion || local.brand.description,
    },
    home: fill(mapHome(data?.inicio ?? null), vars),
    pages: fill(mapPages(data?.paginas ?? []), vars),
    sections: fill(mapSections(data?.secciones ?? null), vars),
    laserPhoto: picture(data?.secciones?.fotoLaser) ?? laserPhoto,
    sedes,
    services,
    specializedServices: services.filter((s) => s.category === "especializada"),
    laserServices: services.filter((s) => s.category === "laser"),
    doctors: data
      ? data.doctores.flatMap((d) => {
          const p = picture(d.foto);
          return d.nombre && p ? [{ name: d.nombre, role: d.cargo ?? "", image: p.src }] : [];
        })
      : local.doctors,
    cases: data
      ? data.casos.flatMap((c) => {
          const before = picture(c.antes);
          const after = picture(c.despues);
          return before && after ? [{ slug: c.slug, title: c.titulo ?? "", before: before.src, after: after.src }] : [];
        })
      : local.cases,
    reviews: data
      ? data.resenas.flatMap((r) =>
          r.autor && r.texto && r.fecha && r.sede
            ? [{ id: r.id, author: r.autor, rating: r.calificacion ?? 5, date: r.fecha, sede: r.sede, text: r.texto, url: r.enlace ?? undefined }]
            : [],
        )
      : localReviews,
    generalFaqs: faqsFor("general"),
    laserFaqs: faqsFor("laser"),
    totalReviews,
    rating,
    ratingValue,
  };
}

/* ------------------------------ Lectura ------------------------------ */

async function fetchContent(): Promise<Raw> {
  const url = `https://${projectId}.apicdn.sanity.io/v${apiVersion}/data/query/${dataset}?perspective=published&query=${encodeURIComponent(contentQuery)}`;
  const res = await fetch(url, { signal: AbortSignal.timeout(10_000) });
  if (!res.ok) throw new Error(`Sanity respondió ${res.status}`);
  return ((await res.json()) as { result: Raw }).result;
}

/**
 * Todo el contenido del sitio. Se refresca cada minuto sin volver a desplegar.
 * Si Sanity falla al compilar, se usa el contenido local; si falla con el sitio en
 * marcha, el error hace que Next conserve la última versión buena de la página.
 */
export async function getContent(): Promise<SiteContent> {
  "use cache";
  cacheTag("contenido");
  cacheLife({ stale: 300, revalidate: 60, expire: 60 * 60 * 24 * 365 });
  try {
    return buildContent(await fetchContent());
  } catch (error) {
    if (process.env.NEXT_PHASE !== "phase-production-build") throw error;
    console.warn("Sanity no disponible al compilar; se usa el contenido local.", error);
    return buildContent(null);
  }
}
