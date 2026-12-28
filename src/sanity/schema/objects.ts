import { defineArrayMember, defineField, defineType, type FieldDefinition } from "sanity";

const CURSIVA = "Pon *entre asteriscos* lo que va en cursiva.";
export const ayudaTitulo = `${CURSIVA} Usa Enter para pasar a otra línea.`;

/** Foto con texto alternativo obligatorio. */
export const foto = defineType({
  name: "foto",
  title: "Foto",
  type: "image",
  options: { hotspot: true, accept: "image/*" },
  description: "Usa el botón de recorte para elegir el encuadre y el punto que siempre debe verse.",
  fields: [
    defineField({
      name: "alt",
      title: "Descripción de la foto",
      description: "Qué se ve en la foto, en una frase. La leen Google y las personas con lector de pantalla.",
      type: "string",
      validation: (r) => r.required().warning("Agrega una descripción: ayuda al SEO y a la accesibilidad."),
    }),
  ],
});

export const seo = defineType({
  name: "seo",
  title: "Google (SEO)",
  type: "object",
  options: { collapsible: true, collapsed: true },
  description: "Cómo aparece esta página en los resultados de búsqueda.",
  fields: [
    defineField({
      name: "titulo",
      title: "Título en Google",
      type: "string",
      validation: (r) => r.max(70).warning("Google suele cortar los títulos de más de 60–70 caracteres."),
    }),
    defineField({
      name: "descripcion",
      title: "Descripción en Google",
      type: "text",
      rows: 3,
      validation: (r) => r.max(200).warning("Google suele cortar las descripciones de más de 160–200 caracteres."),
    }),
  ],
});

export const bloque = defineType({
  name: "bloque",
  title: "Bloque",
  type: "object",
  fields: [
    defineField({ name: "titulo", title: "Título", type: "string", validation: (r) => r.required() }),
    defineField({ name: "texto", title: "Texto", type: "text", rows: 3 }),
  ],
  preview: { select: { title: "titulo", subtitle: "texto" } },
});

export const pregunta = defineType({
  name: "pregunta",
  title: "Pregunta",
  type: "object",
  fields: [
    defineField({ name: "pregunta", title: "Pregunta", type: "string", validation: (r) => r.required() }),
    defineField({ name: "respuesta", title: "Respuesta", type: "text", rows: 4, validation: (r) => r.required() }),
  ],
  preview: { select: { title: "pregunta", subtitle: "respuesta" } },
});

export const fila = defineType({
  name: "fila",
  title: "Fila",
  type: "object",
  fields: [
    defineField({ name: "etiqueta", title: "Etiqueta (sale subrayada)", type: "string", validation: (r) => r.required() }),
    defineField({ name: "texto", title: "Texto", type: "text", rows: 3, validation: (r) => r.required() }),
  ],
  preview: { select: { title: "etiqueta", subtitle: "texto" } },
});

const HORA = /^([01]\d|2[0-3]):[0-5]\d$/;
export const horario = defineType({
  name: "horario",
  title: "Horario",
  type: "object",
  fields: [
    defineField({ name: "etiqueta", title: "Texto", type: "string", placeholder: "Lunes a viernes", validation: (r) => r.required() }),
    defineField({
      name: "dias",
      title: "Días que incluye",
      description: "Google los usa para mostrar si la sede está abierta.",
      type: "array",
      of: [defineArrayMember({ type: "string" })],
      options: {
        layout: "grid",
        list: [
          { title: "Lunes", value: "Monday" },
          { title: "Martes", value: "Tuesday" },
          { title: "Miércoles", value: "Wednesday" },
          { title: "Jueves", value: "Thursday" },
          { title: "Viernes", value: "Friday" },
          { title: "Sábado", value: "Saturday" },
          { title: "Domingo", value: "Sunday" },
        ],
      },
      validation: (r) => r.required().min(1),
    }),
    defineField({ name: "abre", title: "Abre (24 h)", type: "string", placeholder: "08:00", validation: (r) => r.required().regex(HORA, { name: "hora HH:MM" }) }),
    defineField({ name: "cierra", title: "Cierra (24 h)", type: "string", placeholder: "17:00", validation: (r) => r.required().regex(HORA, { name: "hora HH:MM" }) }),
  ],
  preview: {
    select: { title: "etiqueta", abre: "abre", cierra: "cierra" },
    prepare: ({ title, abre, cierra }) => ({ title, subtitle: `${abre ?? "?"} – ${cierra ?? "?"}` }),
  },
});

/** Campo "Orden" común a las listas. */
export const orden = (): FieldDefinition =>
  defineField({
    name: "orden",
    title: "Orden",
    description: "Los números menores salen primero.",
    type: "number",
    initialValue: 100,
    validation: (r) => r.required(),
  });

export const objects = [foto, seo, bloque, pregunta, fila, horario];
