/*
 * Carga inicial del panel: sube a Sanity los textos y fotos que estaban en el código.
 *
 *   SANITY_API_WRITE_TOKEN=... npx tsx scripts/seed-sanity.mts                solo si el panel está vacío
 *   SANITY_API_WRITE_TOKEN=... npx tsx scripts/seed-sanity.mts --reemplazar   PISA lo editado en el panel
 *
 * En cada despliegue de Vercel se ejecuta con --en-despliegue: sin token no hace nada y,
 * si algo falla, lo avisa en el registro pero no detiene la publicación de la web.
 */
import { createHash } from "node:crypto";
import { readFile } from "node:fs/promises";
import { basename, join } from "node:path";
import { home, pages, type Picture } from "../src/data/pages";
import { laserPhoto, sectionKeys, sections, type SectionText } from "../src/data/sections";
import { reviews } from "../src/data/reviews";
import { brand, cases, doctors, faqs, sedes, services } from "../src/data/site";
import { apiVersion, dataset, projectId } from "../src/sanity/env";

const deploying = process.argv.includes("--en-despliegue");
const token = process.env.SANITY_API_WRITE_TOKEN;
if (!token) {
  if (!deploying) throw new Error("Falta SANITY_API_WRITE_TOKEN (token con permiso Editor).");
  console.log("Carga inicial omitida: no hay SANITY_API_WRITE_TOKEN.");
  process.exit(0);
}
const replace = process.argv.includes("--reemplazar");
const api = `https://${projectId}.api.sanity.io/v${apiVersion}`;
const auth = { Authorization: `Bearer ${token}` };

async function call(url: string, init: RequestInit) {
  const res = await fetch(url, { signal: AbortSignal.timeout(60_000), ...init });
  if (!res.ok) throw new Error(`${res.status} ${url}\n${await res.text()}`);
  return res.json();
}

const uploaded = new Map<string, Promise<string>>();
/** Sube una foto de /public una sola vez y devuelve el id del archivo en Sanity. */
function upload(src: string) {
  let id = uploaded.get(src);
  if (!id) {
    id = readFile(join(process.cwd(), "public", src)).then(async (body) => {
      const r = await call(`${api}/assets/images/${dataset}?filename=${encodeURIComponent(basename(src))}`, {
        method: "POST",
        headers: { ...auth, "Content-Type": "image/webp" },
        body,
      });
      return r.document._id as string;
    });
    uploaded.set(src, id);
  }
  return id;
}

const key = (s: string) => createHash("sha1").update(s).digest("hex").slice(0, 12);
const keyed = <T extends object>(list: T[]) => list.map((x, i) => ({ _key: key(`${i}${JSON.stringify(x)}`), ...x }));

async function foto(p: Picture) {
  const [x, y] = (p.pos ?? "").split(" ").map((n) => parseFloat(n) / 100);
  return {
    _type: "foto",
    asset: { _type: "reference", _ref: await upload(p.src) },
    alt: p.alt,
    ...(p.pos && {
      crop: { _type: "sanity.imageCrop", top: 0, bottom: 0, left: 0, right: 0 },
      hotspot: { _type: "sanity.imageHotspot", x, y, width: 0.4, height: 0.4 },
    }),
  };
}
const fotos = async (list: Picture[]) => {
  const out = [];
  for (const p of list) out.push(await foto(p));
  return keyed(out);
};
const bloques = (list: { title: string; text: string }[] = []) => keyed(list.map((b) => ({ _type: "bloque", titulo: b.title, texto: b.text })));
const seo = (titulo?: string, descripcion?: string) => ({ _type: "seo", ...(titulo && { titulo }), ...(descripcion && { descripcion }) });

async function build() {
  const docs: ({ _id: string; _type: string } & Record<string, unknown>)[] = [];

  docs.push({
    _id: "inicio",
    _type: "inicio",
    etiqueta: home.eyebrow,
    etiqueta2: home.eyebrow2,
    titulo: home.title,
    introduccion: home.intro,
    fotos: keyed(await Promise.all(home.slides.map(async (s) => ({ _type: "diapositiva", titulo: s.label, subtitulo: s.sub, foto: await foto(s) })))),
    pilares: bloques(home.pillars),
    resumen: home.summary,
    experiencia: {
      etiqueta: home.experience.eyebrow,
      titulo: home.experience.title,
      introduccion: home.experience.intro,
      fotos: await fotos(home.experience.images),
    },
    seo: seo(home.seoTitle, home.seoDescription),
  });

  docs.push({
    _id: "contacto",
    _type: "contacto",
    mensajeWhatsapp: brand.whatsappMessage,
    ...Object.fromEntries(
      sedes.map((s) => [
        s.id,
        {
          direccion: s.address.display,
          direccionDetalle: s.address.detail,
          barrio: s.address.neighborhood,
          telefono: s.phone.display,
          correo: s.email,
          horarios: keyed(s.hours.map((h) => ({ _type: "horario", etiqueta: h.label, dias: h.days, abre: h.opens, cierra: h.closes }))),
        },
      ]),
    ),
  });

  docs.push({
    _id: "secciones",
    _type: "secciones",
    ...Object.fromEntries(
      sectionKeys.map((k) => {
        const t: SectionText = sections[k];
        return [k, { ...(t.eyebrow && { etiqueta: t.eyebrow }), ...(k !== "pie" && { titulo: t.title }), ...(t.intro && { introduccion: t.intro }) }];
      }),
    ),
    fotoLaser: await foto(laserPhoto),
  });

  for (const [clave, p] of Object.entries(pages)) {
    docs.push({
      _id: `pagina-${clave}`,
      _type: "pagina",
      clave,
      etiqueta: p.eyebrow,
      titulo: p.title,
      introduccion: p.intro,
      ...(p.image && { foto: await foto(p.image) }),
      ...(p.mission && { mision: p.mission }),
      ...(p.vision && { vision: p.vision }),
      ...(p.body && { cuerpo: p.body }),
      ...(p.note && { nota: p.note }),
      ...(p.bullets && { puntos: p.bullets }),
      ...(p.comparison && {
        comparacion: keyed(p.comparison.map((c) => ({ _type: "comparacionFila", aspecto: c.aspect, laser: c.laser, convencional: c.conventional }))),
      }),
      ...(p.parts && { apartados: bloques(p.parts) }),
      ...(p.gallery && { galeria: await fotos(p.gallery) }),
      seo: seo(p.seoTitle, p.seoDescription),
    });
  }

  for (const s of sedes) {
    docs.push({
      _id: `sede-${s.id}`,
      _type: "sede",
      clave: s.id,
      nombreCorto: s.shortName,
      titular: s.heroTitle,
      descripcion: s.summary,
      resumen: s.brief,
      foto: await foto({ src: s.image, alt: s.imageAlt }),
      galeria: await fotos(s.gallery),
      seo: seo(s.seoTitle, s.seoDescription),
      calificacion: s.rating.value,
      numeroResenas: s.rating.count,
      nombreGoogle: s.googleName,
      direccionCorta: s.address.street,
      codigoPostal: s.address.postalCode,
      ubicacion: s.geo,
      googlePlaceId: s.placeId,
      googleCid: s.cid,
    });
  }

  for (const [i, c] of cases.entries()) {
    docs.push({
      _id: `caso-${c.slug}`,
      _type: "caso",
      titulo: c.title,
      slug: { _type: "slug", current: c.slug },
      antes: await foto({ src: c.before, alt: `${c.title}: antes del tratamiento` }),
      despues: await foto({ src: c.after, alt: `${c.title}: después del tratamiento` }),
      orden: (i + 1) * 10,
    });
  }

  for (const [i, s] of services.entries()) {
    docs.push({
      _id: `servicio-${s.slug}`,
      _type: "servicio",
      nombre: s.name,
      slug: { _type: "slug", current: s.slug },
      categoria: s.category,
      sedes: s.sedes,
      resumen: s.short,
      foto: await foto({ src: s.image, alt: s.imageAlt }),
      orden: (i + 1) * 10,
      titulo: s.title,
      introduccion: s.intro,
      respuesta: s.answer,
      beneficios: bloques(s.benefits),
      ...(s.options && { opciones: bloques(s.options) }),
      ...(s.steps && { pasos: bloques(s.steps) }),
      ...(s.caseSlug && { caso: { _type: "reference", _ref: `caso-${s.caseSlug}` } }),
      preguntas: keyed(s.faqs.map((f) => ({ _type: "pregunta", pregunta: f.q, respuesta: f.a }))),
      seo: seo(s.title, s.metaDescription),
    });
  }

  for (const [i, d] of doctors.entries()) {
    docs.push({
      _id: `doctor-${basename(d.image, ".webp")}`,
      _type: "doctor",
      nombre: d.name,
      cargo: d.role,
      foto: await foto({ src: d.image, alt: `${d.name}, ${d.role}` }),
      orden: (i + 1) * 10,
    });
  }

  for (const r of reviews) {
    docs.push({
      _id: `resena-${key(r.id)}`,
      _type: "resena",
      autor: r.author,
      texto: r.text,
      calificacion: r.rating,
      sede: r.sede,
      fecha: r.date,
      ...(r.url && { enlace: r.url }),
    });
  }

  for (const [i, f] of faqs.entries()) {
    docs.push({
      _id: `pregunta-${key(f.q)}`,
      _type: "preguntaFrecuente",
      pregunta: f.q,
      automatica: f.auto ?? "no",
      ...(f.a && { respuesta: f.a }),
      ...(f.intro && { introduccion: f.intro }),
      ...(f.rows && { filas: keyed(f.rows.map((r) => ({ _type: "fila", etiqueta: r.label, texto: r.text }))) }),
      ...(f.outro && { cierre: f.outro }),
      ubicaciones: f.places,
      orden: (i + 1) * 10,
    });
  }

  // Al final: su presencia indica a la web que el panel ya está cargado.
  docs.push({
    _id: "configuracion",
    _type: "configuracion",
    nombre: brand.name,
    descripcion: brand.description,
    razonSocial: brand.legalName,
    nit: brand.taxID,
  });
  return docs;
}

async function main() {
  // Una vez cargado, repetir la carga reviviría lo que se haya eliminado en el panel.
  const loaded = await call(`${api}/data/query/${dataset}?query=${encodeURIComponent('defined(*[_id == "configuracion"][0]._id)')}`, { headers: auth });
  if (loaded.result && !replace) {
    console.log("El panel ya tiene contenido: no se cambia nada.");
    return;
  }

  const docs = await build();
  const op = replace ? "createOrReplace" : "createIfNotExists";
  // Una sola transacción: o se carga todo o nada.
  const result = await call(`${api}/data/mutate/${dataset}?returnIds=true&visibility=sync`, {
    method: "POST",
    headers: { ...auth, "Content-Type": "application/json" },
    body: JSON.stringify({ mutations: docs.map((d) => ({ [op]: d })) }),
  });
  console.log(`${uploaded.size} fotos y ${docs.length} documentos enviados (${op}). Transacción ${result.transactionId}`);
}

try {
  await main();
} catch (error) {
  if (!deploying) throw error;
  console.warn("⚠ No se pudo cargar el contenido inicial en Sanity; la web se publica igual.", error);
}
