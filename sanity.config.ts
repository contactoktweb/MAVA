import { esESLocale } from "@sanity/locale-es-es";
import { defineConfig } from "sanity";
import { structureTool } from "sanity/structure";
import { dataset, projectId, studioPath } from "./src/sanity/env";
import { documents } from "./src/sanity/schema/documents";
import { objects } from "./src/sanity/schema/objects";
import { structure } from "./src/sanity/structure";

/** Documentos que existen una sola vez: no se crean, duplican ni eliminan desde el panel. */
const FIJOS = new Set(["configuracion", "inicio", "pagina", "sede"]);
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
    templates: (prev) => prev.filter((t) => !FIJOS.has(t.schemaType)),
  },
  document: {
    actions: (prev, { schemaType }) => (FIJOS.has(schemaType) ? prev.filter((a) => a.action && ACCIONES_FIJOS.has(a.action)) : prev),
  },
  releases: { enabled: false },
});
