import type { Picture } from "./pages";

/*
 * Títulos y textos de las secciones que se repiten en la web: respaldo y carga inicial.
 * En el panel están en "Textos de las secciones". `label` es el nombre que ve quien edita.
 * Mismo formato y comodines que src/data/pages.ts.
 */
export type SectionText = { eyebrow?: string; title: string; intro?: string };

export const sections = {
  sedes: {
    label: "Inicio · Elige tu sede",
    eyebrow: "Dos sedes en Bogotá",
    title: "Elige la sede que *te queda mejor*.",
    intro:
      "Ambas ofrecen odontología general y especializada. La Sede Norte suma tecnología láser Fotona y escáner intraoral 3D para tratamientos exclusivos.",
  },
  comparativa: {
    label: "Tabla de servicios por sede",
    eyebrow: "Servicios por sede",
    title: "¿Qué tratamiento encuentro en cada sede?",
    intro: "Odontología general y especializada en ambas sedes. Los tratamientos con láser y el escáner dental son exclusivos de la Sede Norte.",
  },
  laser: {
    label: "Franja negra de láser",
    title: "Odontología láser, *solo en Sede Norte*.",
    intro: "La tecnología que nos diferencia. Tratamientos más precisos, con menos ruido, menos vibración y, en muchos casos, menos anestesia.",
  },
  laserTarjeta: {
    label: "Franja negra de láser · tarjeta sobre la foto",
    title: "Tecnología Fotona",
    intro: "Láser de precisión para tratamientos mínimamente invasivos y con una recuperación más cómoda.",
  },
  serviciosInicio: {
    label: "Inicio · Tratamientos",
    eyebrow: "Odontología general y especializada",
    title: "Tratamientos disponibles en ambas sedes.",
    intro: "Disponibles en Sede Norte y Sede Chapinero.",
  },
  valoracion: {
    label: "Tarjeta «¿No sabes qué necesitas?»",
    eyebrow: "¿No sabes qué necesitas?",
    title: "Empieza con una valoración. Te proponemos el plan ideal para tu caso.",
  },
  casos: {
    label: "Casos de éxito",
    eyebrow: "Casos reales",
    title: "Cambios de nuestros pacientes.",
    intro: "Resultados de pacientes MAVA. Cada caso es único y requiere valoración.",
  },
  resenas: { label: "Reseñas", eyebrow: "Reseñas verificadas en Google", title: "Lo que dicen *nuestros pacientes*." },
  equipo: {
    label: "Inicio · Equipo",
    eyebrow: "Nuestro equipo",
    title: "Especialistas con calidad humana.",
    intro:
      "Más de 15 años de trayectoria clínica en Bogotá, actualización constante y un trato cercano que nuestros pacientes mencionan una y otra vez.",
  },
  preguntas: { label: "Preguntas frecuentes", eyebrow: "Preguntas frecuentes", title: "Respuestas claras, antes de tu cita." },
  mapas: { label: "Inicio · Mapas", eyebrow: "Cómo llegar", title: "Encuéntranos en Bogotá." },
  llamado: {
    label: "Franja final para agendar",
    eyebrow: "Solicita tu valoración",
    title: "Tu nueva sonrisa empieza con una conversación.",
    intro: "Escríbenos por WhatsApp y uno de nuestros especialistas te responderá para agendar tu valoración en la sede que prefieras.",
  },
  sedesMapas: { label: "Página Sedes · Mapas", eyebrow: "Ubicación", title: "Cómo llegar a cada sede." },
  serviciosGenerales: {
    label: "Página Servicios · Generales",
    eyebrow: "En ambas sedes",
    title: "Odontología general y especializada.",
    intro: "Disponible en Sede Norte (Usaquén) y Sede Chapinero.",
  },
  serviciosLaser: {
    label: "Página Servicios · Láser",
    title: "Tecnología láser y digital en Sede Norte.",
    intro: "Tratamientos con láser Fotona y escáner intraoral 3D, exclusivos de nuestra sede en Usaquén.",
  },
  equipoClinico: { label: "Página Equipo · Especialistas", eyebrow: "Equipo clínico", title: "Nuestros especialistas." },
  laserQueEs: { label: "Página Láser · Qué es", eyebrow: "Qué es", title: "Una luz de precisión, en lugar del ruido de la fresa." },
  laserTratamientos: { label: "Página Láser · Tratamientos", eyebrow: "Tratamientos", title: "Lo que hacemos con láser y tecnología digital." },
  laserComparacion: { label: "Página Láser · Comparación", eyebrow: "Láser vs. técnica convencional", title: "¿Qué cambia para ti?" },
  formulario: {
    label: "Página Contacto · Formulario",
    eyebrow: "Formulario de contacto",
    title: "Solicita tu valoración.",
    intro: "Completa el formulario y elige la sede. Si buscas blanqueamiento láser, retiro de carillas o caries con láser, elige Sede Norte.",
  },
  pie: {
    label: "Pie de página",
    title: "MAVA",
    intro: "Odontología general, especializada y láser en Bogotá. Dos sedes, un mismo estándar de precisión y calidad humana.",
  },
} satisfies Record<string, SectionText & { label: string }>;

export type SectionKey = keyof typeof sections;
export const sectionKeys = Object.keys(sections) as SectionKey[];

export const laserPhoto: Picture = { src: "/images/equipo-laser-fotona-sede-norte.webp", alt: "Equipo de láser dental Fotona en MAVA Sede Norte" };
