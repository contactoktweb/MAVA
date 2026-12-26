import { CogIcon, CommentIcon, DocumentTextIcon, HelpCircleIcon, HomeIcon, ImagesIcon, PinIcon, SparklesIcon, UsersIcon } from "./icons";
import type { ComponentType } from "react";
import type { StructureResolver } from "sanity/structure";

const PAGINAS: [string, string][] = [
  ["sedes", "Sedes"],
  ["servicios", "Servicios"],
  ["odontologia-laser", "Odontología láser"],
  ["especialistas", "Equipo (Quiénes somos)"],
  ["casos-de-exito", "Casos de éxito"],
  ["resenas", "Reseñas"],
  ["preguntas-frecuentes", "Preguntas frecuentes"],
  ["contactanos", "Contacto"],
];

/** Menú lateral del panel. */
export const structure: StructureResolver = (S) => {
  const unico = (id: string, type: string, title: string, icon: ComponentType) =>
    S.listItem().id(id).title(title).icon(icon).child(S.document().schemaType(type).documentId(id).title(title));
  const lista = (type: string, title: string, icon: ComponentType, by: { field: string; direction: "asc" | "desc" }) =>
    S.listItem().id(type).title(title).icon(icon).schemaType(type).child(S.documentTypeList(type).title(title).defaultOrdering([by]));

  return S.list()
    .id("contenido")
    .title("Contenido")
    .items([
      unico("inicio", "inicio", "Página de inicio", HomeIcon),
      S.listItem()
        .id("sedes")
        .title("Sedes")
        .icon(PinIcon)
        .child(
          S.list().id("sedes").title("Sedes").items([
            unico("sede-norte", "sede", "Sede Norte", PinIcon),
            unico("sede-chapinero", "sede", "Sede Chapinero", PinIcon),
          ]),
        ),
      S.divider(),
      lista("servicio", "Servicios", SparklesIcon, { field: "orden", direction: "asc" }),
      lista("doctor", "Equipo", UsersIcon, { field: "orden", direction: "asc" }),
      lista("caso", "Casos de éxito", ImagesIcon, { field: "orden", direction: "asc" }),
      lista("resena", "Reseñas", CommentIcon, { field: "fecha", direction: "desc" }),
      lista("preguntaFrecuente", "Preguntas frecuentes", HelpCircleIcon, { field: "orden", direction: "asc" }),
      S.divider(),
      S.listItem()
        .id("paginas")
        .title("Portadas y SEO de páginas")
        .icon(DocumentTextIcon)
        .child(S.list().id("paginas").title("Páginas").items(PAGINAS.map(([k, t]) => unico(`pagina-${k}`, "pagina", t, DocumentTextIcon)))),
      unico("configuracion", "configuracion", "Configuración general", CogIcon),
    ]);
};
