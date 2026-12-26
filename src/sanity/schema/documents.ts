import {
  CogIcon,
  CommentIcon,
  DocumentTextIcon,
  HelpCircleIcon,
  HomeIcon,
  ImagesIcon,
  PinIcon,
  SparklesIcon,
  UsersIcon,
} from "../icons";
import { defineArrayMember, defineField, defineType } from "sanity";
import { ayudaTitulo, orden } from "./objects";

const COMODINES =
  "Estos comodines se reemplazan solos con los datos de las sedes: {calificacion}, {resenas}, {telefonoNorte}, {telefonoChapinero}, {direccionNorte}, {direccionChapinero}.";
const SEDES = [
  { title: "Sede Norte", value: "norte" },
  { title: "Sede Chapinero", value: "chapinero" },
];
const nombreSede = (v?: string) => SEDES.find((s) => s.value === v)?.title ?? "Sin sede";

export const configuracion = defineType({
  name: "configuracion",
  title: "Configuración general",
  type: "document",
  icon: CogIcon,
  fields: [
    defineField({ name: "nombre", title: "Nombre de la clínica", type: "string", validation: (r) => r.required() }),
    defineField({
      name: "descripcion",
      title: "Descripción de la clínica",
      description: "La usan Google y los asistentes de IA para saber qué es MAVA.",
      type: "text",
      rows: 4,
      validation: (r) => r.required(),
    }),
    defineField({
      name: "mensajeWhatsapp",
      title: "Mensaje de WhatsApp",
      description: "Texto que aparece escrito cuando un paciente toca un botón de WhatsApp.",
      type: "text",
      rows: 2,
      validation: (r) => r.required(),
    }),
    defineField({ name: "razonSocial", title: "Razón social", type: "string", validation: (r) => r.required() }),
    defineField({ name: "nit", title: "NIT", type: "string", validation: (r) => r.required() }),
  ],
  preview: { prepare: () => ({ title: "Configuración general" }) },
});

export const inicio = defineType({
  name: "inicio",
  title: "Página de inicio",
  type: "document",
  icon: HomeIcon,
  groups: [
    { name: "portada", title: "Portada", default: true },
    { name: "contenido", title: "Contenido" },
    { name: "seo", title: "Google (SEO)" },
  ],
  fields: [
    defineField({ name: "etiqueta", title: "Texto pequeño, línea 1", type: "string", group: "portada", validation: (r) => r.required() }),
    defineField({ name: "etiqueta2", title: "Texto pequeño, línea 2", type: "string", group: "portada" }),
    defineField({
      name: "titulo",
      title: "Titular",
      description: `${ayudaTitulo} En la portada, lo que va en cursiva lleva la línea verde láser.`,
      type: "text",
      rows: 3,
      group: "portada",
      validation: (r) => r.required(),
    }),
    defineField({ name: "introduccion", title: "Introducción", type: "text", rows: 3, group: "portada", validation: (r) => r.required() }),
    defineField({
      name: "fotos",
      title: "Fotos de la portada",
      description: "Deben ser exactamente 4. Mejor horizontales y de al menos 1800 px de ancho.",
      type: "array",
      group: "portada",
      of: [
        defineArrayMember({
          name: "diapositiva",
          title: "Foto de portada",
          type: "object",
          fields: [
            defineField({ name: "foto", title: "Foto", type: "foto", validation: (r) => r.required().assetRequired() }),
            defineField({ name: "titulo", title: "Título", type: "string", validation: (r) => r.required() }),
            defineField({ name: "subtitulo", title: "Subtítulo", type: "string" }),
          ],
          preview: { select: { title: "titulo", subtitle: "subtitulo", media: "foto" } },
        }),
      ],
      validation: (r) => r.required().length(4).error("La portada necesita exactamente 4 fotos."),
    }),
    defineField({
      name: "pilares",
      title: "Datos destacados (debajo de la portada)",
      type: "array",
      group: "contenido",
      of: [defineArrayMember({ type: "bloque" })],
      validation: (r) => r.required().length(4).error("Son 4 columnas."),
    }),
    defineField({ name: "resumen", title: "Frase de «En resumen»", description: COMODINES, type: "text", rows: 3, group: "contenido", validation: (r) => r.required() }),
    defineField({
      name: "experiencia",
      title: "Sección «La experiencia MAVA»",
      type: "object",
      group: "contenido",
      fields: [
        defineField({ name: "etiqueta", title: "Texto pequeño", type: "string" }),
        defineField({ name: "titulo", title: "Título", description: ayudaTitulo, type: "text", rows: 2 }),
        defineField({ name: "introduccion", title: "Texto", type: "text", rows: 4 }),
        defineField({
          name: "fotos",
          title: "Fotos",
          description: "Exactamente 3: la primera sale grande y horizontal; las otras dos, cuadradas.",
          type: "array",
          of: [defineArrayMember({ type: "foto" })],
          validation: (r) => r.length(3).error("Esta sección necesita exactamente 3 fotos."),
        }),
      ],
    }),
    defineField({ name: "seo", title: "Google (SEO)", description: COMODINES, type: "seo", group: "seo", options: { collapsible: false } }),
  ],
  preview: { prepare: () => ({ title: "Página de inicio" }) },
});

export const pagina = defineType({
  name: "pagina",
  title: "Página",
  type: "document",
  icon: DocumentTextIcon,
  fields: [
    defineField({ name: "clave", title: "Dirección en la web", type: "string", readOnly: true, validation: (r) => r.required() }),
    defineField({ name: "etiqueta", title: "Texto pequeño", type: "string", validation: (r) => r.required() }),
    defineField({ name: "titulo", title: "Título", description: `${ayudaTitulo} ${COMODINES}`, type: "text", rows: 2, validation: (r) => r.required() }),
    defineField({ name: "introduccion", title: "Introducción", type: "text", rows: 4, validation: (r) => r.required() }),
    defineField({ name: "foto", title: "Foto de fondo", description: "Opcional. Sin foto, el fondo queda negro.", type: "foto" }),
    defineField({ name: "mision", title: "Misión", type: "text", rows: 3, hidden: ({ document }) => document?.clave !== "especialistas" }),
    defineField({ name: "vision", title: "Visión", type: "text", rows: 3, hidden: ({ document }) => document?.clave !== "especialistas" }),
    defineField({
      name: "galeria",
      title: "Galería",
      description: "Fotos verticales. Se ven de a 3 por fila.",
      type: "array",
      of: [defineArrayMember({ type: "foto" })],
      options: { layout: "grid" },
      hidden: ({ document }) => document?.clave !== "especialistas",
    }),
    defineField({ name: "seo", title: "Google (SEO)", description: COMODINES, type: "seo", options: { collapsed: false } }),
  ],
  preview: { select: { title: "etiqueta", subtitle: "clave", media: "foto" }, prepare: ({ title, subtitle, media }) => ({ title, subtitle: `/${subtitle}`, media }) },
});

export const sede = defineType({
  name: "sede",
  title: "Sede",
  type: "document",
  icon: PinIcon,
  groups: [
    { name: "datos", title: "Datos de contacto", default: true },
    { name: "textos", title: "Textos y fotos" },
    { name: "google", title: "Google" },
  ],
  fields: [
    defineField({ name: "clave", title: "Clave", type: "string", hidden: true, readOnly: true }),
    defineField({ name: "nombreCorto", title: "Nombre", type: "string", group: "datos", validation: (r) => r.required() }),
    defineField({ name: "direccion", title: "Dirección", type: "string", group: "datos", placeholder: "Cra. 45 # 114 – 44, 3er piso", validation: (r) => r.required() }),
    defineField({ name: "direccionDetalle", title: "Detalle de la dirección", type: "string", group: "datos", placeholder: "Barrio San Patricio, Usaquén", validation: (r) => r.required() }),
    defineField({ name: "barrio", title: "Zona (texto corto)", description: "Sale en las tarjetas, el menú y el formulario.", type: "string", group: "datos", validation: (r) => r.required() }),
    defineField({
      name: "telefono",
      title: "WhatsApp y teléfono",
      description: "Celular de 10 dígitos, sin +57. Se usa en todos los botones de WhatsApp de esta sede.",
      type: "string",
      group: "datos",
      validation: (r) =>
        r.required().custom((v) => (String(v ?? "").replace(/\D/g, "").length === 10 ? true : "Deben ser 10 dígitos, por ejemplo 316 289 8006.")),
    }),
    defineField({ name: "correo", title: "Correo", type: "string", group: "datos", validation: (r) => r.required().email() }),
    defineField({ name: "horarios", title: "Horarios", type: "array", group: "datos", of: [defineArrayMember({ type: "horario" })], validation: (r) => r.required().min(1) }),

    defineField({ name: "titular", title: "Título de su página", description: ayudaTitulo, type: "text", rows: 2, group: "textos", validation: (r) => r.required() }),
    defineField({ name: "descripcion", title: "Descripción", type: "text", rows: 5, group: "textos", validation: (r) => r.required() }),
    defineField({ name: "resumen", title: "Frase para «En resumen» del inicio", type: "text", rows: 2, group: "textos", validation: (r) => r.required() }),
    defineField({ name: "foto", title: "Foto principal", type: "foto", group: "textos", validation: (r) => r.required().assetRequired() }),
    defineField({
      name: "galeria",
      title: "Fotos de las instalaciones",
      description: "Verticales. Se ven de a 3 por fila en la página de la sede.",
      type: "array",
      of: [defineArrayMember({ type: "foto" })],
      options: { layout: "grid" },
      group: "textos",
    }),
    defineField({ name: "seo", title: "Título y descripción en Google", description: "Si dejas la descripción vacía, se arma sola con la dirección y los servicios.", type: "seo", group: "textos" }),

    defineField({ name: "calificacion", title: "Calificación en Google", type: "number", group: "google", validation: (r) => r.required().min(1).max(5).precision(1) }),
    defineField({ name: "numeroResenas", title: "Número de reseñas en Google", type: "number", group: "google", validation: (r) => r.required().integer().min(0) }),
    defineField({ name: "nombreGoogle", title: "Nombre en Google Maps", description: "Igual a como aparece en el perfil de Google.", type: "string", group: "google", validation: (r) => r.required() }),
    defineField({ name: "direccionCorta", title: "Dirección para el mapa", type: "string", group: "google", validation: (r) => r.required() }),
    defineField({ name: "codigoPostal", title: "Código postal", type: "string", group: "google" }),
    defineField({ name: "ubicacion", title: "Punto en el mapa", type: "object", group: "google", options: { columns: 2 }, fields: [
      defineField({ name: "lat", title: "Latitud", type: "number", validation: (r) => r.required().min(-90).max(90) }),
      defineField({ name: "lng", title: "Longitud", type: "number", validation: (r) => r.required().min(-180).max(180) }),
    ] }),
    defineField({ name: "googlePlaceId", title: "Place ID", description: "Identificador del perfil. Cámbialo solo si el perfil de Google cambia.", type: "string", group: "google", validation: (r) => r.required() }),
    defineField({ name: "googleCid", title: "CID", type: "string", group: "google", validation: (r) => r.required() }),
  ],
  preview: { select: { title: "nombreCorto", subtitle: "direccion", media: "foto" } },
});

export const servicio = defineType({
  name: "servicio",
  title: "Servicio",
  type: "document",
  icon: SparklesIcon,
  groups: [
    { name: "general", title: "General", default: true },
    { name: "detalle", title: "Detalle" },
    { name: "preguntas", title: "Preguntas" },
    { name: "seo", title: "Google (SEO)" },
  ],
  fields: [
    defineField({ name: "nombre", title: "Nombre", type: "string", group: "general", validation: (r) => r.required() }),
    defineField({
      name: "slug",
      title: "Dirección en la web",
      description: "Se genera a partir del nombre. Si el servicio ya está publicado, cambiarla rompe los enlaces que Google tiene guardados.",
      type: "slug",
      options: { source: "nombre", maxLength: 80 },
      group: "general",
      validation: (r) => r.required(),
    }),
    defineField({
      name: "categoria",
      title: "Categoría",
      type: "string",
      group: "general",
      options: {
        layout: "radio",
        list: [
          { title: "Odontología general y especializada", value: "especializada" },
          { title: "Láser y tecnología digital (solo Sede Norte)", value: "laser" },
        ],
      },
      initialValue: "especializada",
      validation: (r) => r.required(),
    }),
    defineField({
      name: "sedes",
      title: "Sedes donde se ofrece",
      type: "array",
      of: [defineArrayMember({ type: "string" })],
      options: { list: SEDES },
      initialValue: ["norte", "chapinero"],
      group: "general",
      hidden: ({ document }) => document?.categoria === "laser",
      validation: (r) => r.custom((v, { document }) => (document?.categoria === "laser" || (v as string[] | undefined)?.length ? true : "Elige al menos una sede.")),
    }),
    defineField({ name: "resumen", title: "Resumen para la tarjeta", type: "text", rows: 2, group: "general", validation: (r) => r.required() }),
    defineField({ name: "foto", title: "Foto", type: "foto", group: "general", validation: (r) => r.required().assetRequired() }),
    { ...orden(), group: "general" },

    defineField({ name: "titulo", title: "Título de su página", type: "string", group: "detalle", validation: (r) => r.required() }),
    defineField({ name: "introduccion", title: "Introducción", type: "text", rows: 4, group: "detalle", validation: (r) => r.required() }),
    defineField({ name: "respuesta", title: "¿Qué es? (respuesta rápida)", description: `Respuesta directa y completa. Es lo que suelen citar Google y los asistentes de IA. ${COMODINES}`, type: "text", rows: 5, group: "detalle", validation: (r) => r.required() }),
    defineField({ name: "beneficios", title: "Beneficios", type: "array", of: [defineArrayMember({ type: "bloque" })], group: "detalle", validation: (r) => r.max(6) }),
    defineField({ name: "opciones", title: "Opciones de tratamiento", type: "array", of: [defineArrayMember({ type: "bloque" })], group: "detalle" }),
    defineField({ name: "pasos", title: "Paso a paso", type: "array", of: [defineArrayMember({ type: "bloque" })], group: "detalle" }),
    defineField({ name: "caso", title: "Caso de antes y después", type: "reference", to: [{ type: "caso" }], group: "detalle" }),

    defineField({ name: "preguntas", title: "Preguntas frecuentes del servicio", type: "array", of: [defineArrayMember({ type: "pregunta" })], group: "preguntas" }),
    defineField({ name: "seo", title: "Google (SEO)", type: "seo", group: "seo", options: { collapsible: false } }),
  ],
  orderings: [{ title: "Orden en la web", name: "orden", by: [{ field: "orden", direction: "asc" }] }],
  preview: {
    select: { title: "nombre", categoria: "categoria", media: "foto" },
    prepare: ({ title, categoria, media }) => ({ title, subtitle: categoria === "laser" ? "Láser · Sede Norte" : "General y especializada", media }),
  },
});

export const doctor = defineType({
  name: "doctor",
  title: "Especialista",
  type: "document",
  icon: UsersIcon,
  fields: [
    defineField({ name: "nombre", title: "Nombre", type: "string", placeholder: "Dra. Nombre Apellido", validation: (r) => r.required() }),
    defineField({ name: "cargo", title: "Cargo o especialidad", type: "string", validation: (r) => r.required() }),
    defineField({ name: "foto", title: "Foto", description: "Vertical.", type: "foto", validation: (r) => r.required().assetRequired() }),
    orden(),
  ],
  orderings: [{ title: "Orden en la web", name: "orden", by: [{ field: "orden", direction: "asc" }] }],
  preview: { select: { title: "nombre", subtitle: "cargo", media: "foto" } },
});

export const caso = defineType({
  name: "caso",
  title: "Caso de éxito",
  type: "document",
  icon: ImagesIcon,
  fields: [
    defineField({ name: "titulo", title: "Tratamiento", type: "string", validation: (r) => r.required() }),
    defineField({ name: "slug", title: "Identificador", type: "slug", options: { source: "titulo" }, validation: (r) => r.required() }),
    defineField({
      name: "antes",
      title: "Foto de antes",
      description: "Usa fotos solo con autorización del paciente. Las dos deben tener el mismo encuadre horizontal (16:9).",
      type: "foto",
      validation: (r) => r.required().assetRequired(),
    }),
    defineField({ name: "despues", title: "Foto de después", type: "foto", validation: (r) => r.required().assetRequired() }),
    orden(),
  ],
  orderings: [{ title: "Orden en la web", name: "orden", by: [{ field: "orden", direction: "asc" }] }],
  preview: { select: { title: "titulo", media: "despues" } },
});

export const resena = defineType({
  name: "resena",
  title: "Reseña",
  type: "document",
  icon: CommentIcon,
  description: "Copia reseñas reales de Google. Las de más de 70 letras también salen en el carrusel.",
  fields: [
    defineField({ name: "autor", title: "Paciente", description: "Nombre e inicial del apellido, por privacidad: «Jessica C.»", type: "string", validation: (r) => r.required() }),
    defineField({ name: "texto", title: "Reseña", type: "text", rows: 5, validation: (r) => r.required() }),
    defineField({ name: "calificacion", title: "Estrellas", type: "number", options: { list: [5, 4, 3, 2, 1], layout: "radio", direction: "horizontal" }, initialValue: 5, validation: (r) => r.required().integer().min(1).max(5) }),
    defineField({ name: "sede", title: "Sede", type: "string", options: { list: SEDES, layout: "radio", direction: "horizontal" }, validation: (r) => r.required() }),
    defineField({ name: "fecha", title: "Fecha", type: "date", validation: (r) => r.required() }),
    defineField({ name: "enlace", title: "Enlace en Google", type: "url" }),
  ],
  orderings: [{ title: "Más recientes", name: "fecha", by: [{ field: "fecha", direction: "desc" }] }],
  preview: {
    select: { autor: "autor", n: "calificacion", sede: "sede", texto: "texto" },
    prepare: ({ autor, n, sede, texto }) => ({ title: `${autor ?? "Sin nombre"} · ${"★".repeat(n ?? 0)}`, subtitle: `${nombreSede(sede)} — ${texto ?? ""}` }),
  },
});

const esAutomatica = (doc?: Record<string, unknown>) => !!doc?.automatica && doc.automatica !== "no";
export const preguntaFrecuente = defineType({
  name: "preguntaFrecuente",
  title: "Pregunta frecuente",
  type: "document",
  icon: HelpCircleIcon,
  fields: [
    defineField({ name: "pregunta", title: "Pregunta", type: "string", validation: (r) => r.required() }),
    defineField({
      name: "automatica",
      title: "Respuesta automática",
      description: "Con una respuesta automática, los datos salen de cada sede y se actualizan solos.",
      type: "string",
      options: {
        list: [
          { title: "No, la escribo yo", value: "no" },
          { title: "Direcciones de las sedes", value: "direcciones" },
          { title: "Horarios de las sedes", value: "horarios" },
          { title: "WhatsApp de las sedes", value: "whatsapp" },
          { title: "Calificación en Google", value: "calificacion" },
          { title: "Dónde hay láser", value: "laser" },
        ],
      },
      initialValue: "no",
    }),
    defineField({
      name: "respuesta",
      title: "Respuesta",
      type: "text",
      rows: 5,
      hidden: ({ document }) => esAutomatica(document) || !!(document?.filas as unknown[] | undefined)?.length,
      validation: (r) =>
        r.custom((v, { document }) => (v || esAutomatica(document) || (document?.filas as unknown[] | undefined)?.length ? true : "Escribe la respuesta o agrega filas.")),
    }),
    defineField({ name: "introduccion", title: "Frase antes de las filas", type: "text", rows: 2, hidden: ({ document }) => !(document?.filas as unknown[] | undefined)?.length }),
    defineField({
      name: "filas",
      title: "Respuesta por filas",
      description: "Para separar por sede o por tema: cada fila lleva un título subrayado. Si agregas filas, reemplazan la respuesta de texto.",
      type: "array",
      of: [defineArrayMember({ type: "fila" })],
      hidden: ({ document }) => esAutomatica(document),
    }),
    defineField({ name: "cierre", title: "Frase al final", type: "text", rows: 2, hidden: ({ document }) => !esAutomatica(document) && !(document?.filas as unknown[] | undefined)?.length }),
    defineField({
      name: "ubicaciones",
      title: "Dónde se muestra",
      type: "array",
      of: [defineArrayMember({ type: "string" })],
      options: {
        list: [
          { title: "Inicio y Preguntas frecuentes", value: "general" },
          { title: "Odontología láser", value: "laser" },
        ],
      },
      initialValue: ["general"],
      validation: (r) => r.required().min(1),
    }),
    orden(),
  ],
  orderings: [{ title: "Orden en la web", name: "orden", by: [{ field: "orden", direction: "asc" }] }],
  preview: { select: { title: "pregunta", subtitle: "respuesta" } },
});

export const documents = [configuracion, inicio, pagina, sede, servicio, doctor, caso, resena, preguntaFrecuente];
