import { BlockContentIcon, EnvelopeIcon, PhoneIcon, CogIcon, CommentIcon, DocumentTextIcon, HelpCircleIcon, HomeIcon, ImagesIcon, PinIcon, SparklesIcon, UsersIcon } from "./icons";
import type { ComponentType } from "react";
import { apiVersion } from "./env";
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
  ["politica-de-privacidad-y-datos", "Política de privacidad"],
];

/** Menú lateral del panel. */
export const structure: StructureResolver = (S) => {
  const unico = (id: string, type: string, title: string, icon: ComponentType) =>
    S.listItem().id(id).title(title).icon(icon).child(S.document().schemaType(type).documentId(id).title(title));
  const lista = (type: string, title: string, icon: ComponentType, by: { field: string; direction: "asc" | "desc" }) =>
    S.listItem().id(type).title(title).icon(icon).schemaType(type).child(S.documentTypeList(type).title(title).defaultOrdering([by]));

  const formularios = (id: string, title: string, filter: string) =>
    S.listItem().id(id).title(title).icon(EnvelopeIcon).child(
      S.documentList()
        .id(id)
        .title(title)
        .schemaType("formulario")
        .apiVersion(apiVersion)
        .filter(`_type == "formulario" && ${filter}`)
        .defaultOrdering([{ field: "fecha", direction: "desc" }]),
    );

  return S.list()
    .id("contenido")
    .title("Contenido")
    .items([
      S.listItem()
        .id("formularios")
        .title("Formularios")
        .icon(EnvelopeIcon)
        .child(
          S.list()
            .id("formularios")
            .title("Formularios")
            .items([
              formularios("nuevos", "Nuevos", 'estado == "nuevo"'),
              formularios("contactados", "Contactados", 'estado == "contactado"'),
              formularios("agendados", "Citas agendadas", 'estado == "agendado"'),
              formularios("cerrados", "Cerrados", 'estado == "cerrado"'),
              S.divider(),
              formularios("norte", "Sede Norte", 'sede == "norte"'),
              formularios("chapinero", "Sede Chapinero", 'sede == "chapinero"'),
              S.divider(),
              formularios("todos", "Todos", "true"),
            ]),
        ),
      unico("contacto", "contacto", "Contacto (teléfonos, direcciones y horarios)", PhoneIcon),
      S.divider(),
      unico("inicio", "inicio", "Página de inicio", HomeIcon),
      S.listItem()
        .id("sedes")
        .title("Sedes (textos, fotos y Google)")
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
      unico("secciones", "secciones", "Textos de las secciones", BlockContentIcon),
      unico("configuracion", "configuracion", "Configuración general", CogIcon),
    ]);
};
