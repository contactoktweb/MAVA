
/*
 * Textos de cada página: respaldo y carga inicial del panel /admin.
 * Formato: *asteriscos* = cursiva; salto de línea = nueva línea.
 * Comodines que se reemplazan con los datos de las sedes: {calificacion}, {resenas},
 * {telefonoNorte}, {telefonoChapinero}, {direccionNorte} y {direccionChapinero}.
 */

export type Picture = { src: string; alt: string; /** object-position CSS */ pos?: string };

export type PageKey =
  | "sedes"
  | "servicios"
  | "odontologia-laser"
  | "especialistas"
  | "casos-de-exito"
  | "resenas"
  | "preguntas-frecuentes"
  | "contactanos";

export type PageContent = {
  eyebrow: string;
  title: string;
  intro: string;
  image?: Picture;
  seoTitle: string;
  seoDescription: string;
  /** Solo en "especialistas". */
  mission?: string;
  vision?: string;
  gallery?: Picture[];
};

export type HomeContent = {
  eyebrow: string;
  eyebrow2: string;
  /** Una línea del titular por renglón; *cursiva* lleva el subrayado láser. */
  title: string;
  intro: string;
  /** Siempre 4: la animación del hero está calculada para cuatro fotos. */
  slides: (Picture & { label: string; sub: string })[];
  pillars: { title: string; text: string }[];
  summary: string;
  experience: { eyebrow: string; title: string; intro: string; images: Picture[] };
  seoTitle: string;
  seoDescription: string;
};

export const home: HomeContent = {
  eyebrow: "Clínica dental en Bogotá",
  eyebrow2: "Sede Norte · Sede Chapinero",
  title: "Odontología\nespecializada y\n*láser dental* en Bogotá.",
  intro:
    "Diseño de sonrisa, implantes, rehabilitación oral y ortodoncia en dos sedes. En Sede Norte, además, tecnología láser Fotona y escáner intraoral 3D.",
  slides: [
    { src: "/images/laser-fotona-tratamiento-dental-bogota.webp", alt: "Tratamiento con láser dental Fotona en MAVA Sede Norte", pos: "68% 40%", label: "Láser Fotona", sub: "Sede Norte" },
    { src: "/images/dra-andrea-cardenas-clinica.webp", alt: "Dra. Andrea Cárdenas en un consultorio de MAVA Tecnología Dental", pos: "62% 30%", label: "Especialistas", sub: "Norte y Chapinero" },
    { src: "/images/escaner-intraoral-3d-valoracion.webp", alt: "Valoración con escáner intraoral 3D en MAVA Sede Norte", pos: "55% 40%", label: "Escáner 3D", sub: "Sede Norte" },
    { src: "/images/clinica-mava-sede-norte-recepcion.webp", alt: "Recepción de MAVA Tecnología Dental Sede Norte", pos: "50% 55%", label: "Espacios", sub: "Diseñados para ti" },
  ],
  pillars: [
    { title: "Láser Fotona", text: "Tratamientos mínimamente invasivos, con menos ruido y vibración. Sede Norte." },
    { title: "Escáner 3D", text: "Impresiones digitales sin moldes y planificación por computador. Sede Norte." },
    { title: "15+ años", text: "Trayectoria clínica en Bogotá, con actualización constante y evidencia científica." },
    { title: "Pacientes nerviosos", text: "Anestesia digital y un trato humanizado para pacientes con miedo al odontólogo. Ambas sedes." },
  ],
  summary: "MAVA Tecnología Dental es una clínica odontológica en Bogotá con dos sedes, ambas con {calificacion}★ en Google.",
  experience: {
    eyebrow: "La experiencia MAVA",
    title: "Tecnología que se siente. *Trato que se recuerda.*",
    intro:
      "Espacios diseñados para tu tranquilidad, tiempos de espera mínimos y un equipo que explica cada paso. Si le tienes miedo al odontólogo, aquí lo entendemos.",
    images: [
      { src: "/images/clinica-mava-sede-norte-recepcion.webp", alt: "Sala de espera de MAVA Sede Norte" },
      { src: "/images/consultorio-sede-norte.webp", alt: "Consultorio odontológico MAVA" },
      { src: "/images/escaner-intraoral-3d-valoracion.webp", alt: "Escaneo intraoral 3D en MAVA Sede Norte" },
    ],
  },
  seoTitle: "MAVA Tecnología Dental | Odontología especializada y láser en Bogotá",
  seoDescription:
    "Clínica dental en Bogotá con dos sedes: Norte (Usaquén), con láser Fotona y escáner intraoral 3D, y Chapinero. Diseño de sonrisa, implantes, rehabilitación oral y ortodoncia. {calificacion}★ en Google.",
};

export const pages: Record<PageKey, PageContent> = {
  sedes: {
    eyebrow: "Nuestras sedes",
    title: "Dos sedes en Bogotá, *un mismo estándar*.",
    intro:
      "Odontología general y especializada en Norte y Chapinero. Los tratamientos con láser y el escáner dental están disponibles en la Sede Norte.",
    image: { src: "/images/consultorio-mava-usaquen.webp", alt: "Consultorio de MAVA Tecnología Dental" },
    seoTitle: "Sedes en Bogotá: Norte (Usaquén) y Chapinero",
    seoDescription:
      "MAVA Tecnología Dental tiene dos sedes en Bogotá: Sede Norte ({direccionNorte}, Usaquén) con láser Fotona y escáner 3D, y Sede Chapinero ({direccionChapinero}). Horarios, direcciones y servicios.",
  },
  servicios: {
    eyebrow: "Servicios",
    title: "Odontología general, especializada *y láser*.",
    intro: "Diseñamos cada tratamiento según tu caso, con tecnología digital y un equipo que te explica cada paso.",
    image: { src: "/images/escaner-intraoral-3d-valoracion.webp", alt: "Valoración odontológica con escáner intraoral en MAVA" },
    seoTitle: "Servicios odontológicos en Bogotá",
    seoDescription:
      "Servicios odontológicos de MAVA en Bogotá: odontología general, diseño de sonrisa, implantes, rehabilitación oral y ortodoncia en Norte y Chapinero; blanqueamiento, carillas, caries y cirugía con láser y escáner 3D en Sede Norte.",
  },
  "odontologia-laser": {
    eyebrow: "Tecnología Fotona · Sede Norte",
    title: "Odontología *láser* en Bogotá.",
    intro:
      "Precisión, confort y recuperación más rápida. La tecnología láser Fotona y el escáner intraoral 3D de nuestra Sede Norte nos permiten tratamientos que la fresa convencional no puede ofrecer.",
    image: { src: "/images/laser-fotona-tratamiento-dental-bogota.webp", alt: "Tratamiento con láser dental Fotona en MAVA Sede Norte" },
    seoTitle: "Odontología láser en Bogotá con tecnología Fotona",
    seoDescription:
      "Odontología láser en Bogotá con tecnología Fotona: blanqueamiento láser, retiro de carillas, retiro de caries y cirugías con láser, más escáner intraoral 3D. Exclusivo en MAVA Sede Norte, Usaquén.",
  },
  especialistas: {
    eyebrow: "Quiénes somos",
    title: "Personas que cuidan *tu sonrisa*.",
    intro:
      "Somos un equipo de odontología especializada en Bogotá, con más de 15 años de trayectoria clínica, actualización constante y una convicción: la tecnología solo vale la pena si se acompaña de un trato humano.",
    image: { src: "/images/equipo-mava-tecnologia-dental.webp", alt: "Equipo de MAVA Tecnología Dental", pos: "50% 25%" },
    seoTitle: "Quiénes somos: nuestro equipo de especialistas",
    seoDescription:
      "Conoce al equipo de MAVA Tecnología Dental en Bogotá: Dr. Luis Carlos Sierra, Dra. Natalia Sánchez y Dra. Andrea Cárdenas. Más de 15 años de experiencia, tecnología láser y calidad humana.",
    mission: "Ayudar a nuestros pacientes a transformar su sonrisa con tratamientos dentales de alta calidad.",
    vision: "Ser la clínica odontológica más confiable y reconocida de Colombia, destacándonos por la excelencia y la tecnología.",
    gallery: [
      { src: "/images/escaner-dental-digital-mava.webp", alt: "Equipo MAVA en la clínica" },
      { src: "/images/recepcion-mava.webp", alt: "Equipo MAVA en la clínica" },
      { src: "/images/odontologia-laser-dra-natalia.webp", alt: "Equipo MAVA en la clínica" },
    ],
  },
  "casos-de-exito": {
    eyebrow: "Casos de éxito",
    title: "Antes y después, *sin filtros*.",
    intro:
      "Resultados reales de pacientes MAVA. Desliza cada imagen para comparar. Cada caso es único y el resultado depende de una valoración individual.",
    image: { src: "/images/diseno-de-sonrisa-fotografia-digital.webp", alt: "Fotografía clínica de paciente MAVA" },
    seoTitle: "Casos de éxito: antes y después",
    seoDescription:
      "Antes y después reales de pacientes de MAVA en Bogotá: diseño de sonrisa, implantes, blanqueamiento láser, armonización, rehabilitación oral y ortodoncia.",
  },
  resenas: {
    eyebrow: "Reseñas de Google",
    title: "{calificacion} estrellas, *en ambas sedes*.",
    intro: "{resenas} pacientes nos han calificado en Google. Estas son sus palabras, tal como las publicaron.",
    seoTitle: "Reseñas y opiniones de pacientes en Google",
    seoDescription:
      "Opiniones reales de pacientes de MAVA Tecnología Dental en Google: {calificacion} de 5 con {resenas} reseñas entre Sede Norte (Usaquén) y Sede Chapinero, Bogotá.",
  },
  "preguntas-frecuentes": {
    eyebrow: "Preguntas frecuentes",
    title: "Todo lo que nos *preguntan*.",
    intro: "Respuestas directas sobre nuestras sedes, tratamientos y tecnología.",
    seoTitle: "Preguntas frecuentes",
    seoDescription:
      "Preguntas frecuentes sobre MAVA Tecnología Dental en Bogotá: sedes, horarios, odontología láser, blanqueamiento, carillas, implantes, ortodoncia y cómo agendar una valoración.",
  },
  contactanos: {
    eyebrow: "Contáctanos",
    title: "Agenda tu *valoración*.",
    intro: "Déjanos tus datos o escríbenos por WhatsApp a la sede que prefieras. Te respondemos lo antes posible para coordinar fecha y hora.",
    seoTitle: "Contacto y citas: agenda tu valoración",
    seoDescription:
      "Contacta a MAVA Tecnología Dental en Bogotá. Sede Norte: {telefonoNorte}, {direccionNorte}. Sede Chapinero: {telefonoChapinero}, {direccionChapinero}. Agenda tu valoración por WhatsApp.",
  },
};

