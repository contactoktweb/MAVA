import { esESLocale } from "@sanity/locale-es-es";
import { defineConfig } from "sanity";
import { structureTool } from "sanity/structure";
import { dataset, projectId, studioPath } from "./src/sanity/env";
import { documents } from "./src/sanity/schema/documents";
import { objects } from "./src/sanity/schema/objects";
import { structure } from "./src/sanity/structure";

/** Los formularios los crea la web: en el panel solo se les hace seguimiento o se eliminan. */
const ACCIONES_FORMULARIO = new Set(["publish", "discardChanges", "delete"]);
/** Documentos que existen una sola vez: no se crean, duplican ni eliminan desde el panel. */
const FIJOS = new Set(["contacto", "configuracion", "inicio", "secciones", "pagina", "sede"]);
const ACCIONES_FIJOS = new Set(["publish", "discardChanges", "restore"]);

export default defineConfig({
  name: "mava",
  title: "MAVA Tecnología Dental",
  projectId,
  dataset,
  basePath: studioPath,
  plugins: [structureTool({ title: "Contenido", structure }), esESLocale()],
  schema: {
    types: [...objects, ...documents],
    templates: (prev) => prev.filter((t) => !FIJOS.has(t.schemaType) && t.schemaType !== "formulario"),
  },
  document: {
    actions: (prev, { schemaType }) => {
      const permitidas = schemaType === "formulario" ? ACCIONES_FORMULARIO : FIJOS.has(schemaType) ? ACCIONES_FIJOS : null;
      return permitidas ? prev.filter((a) => a.action && permitidas.has(a.action)) : prev;
    },
  },
  releases: { enabled: false },
  scheduledDrafts: { enabled: false },
});
