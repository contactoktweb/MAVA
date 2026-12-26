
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
  | "contactanos"
  | "politica-de-privacidad-y-datos";

export type PageContent = {
  eyebrow: string;
  title: string;
  intro: string;
  image?: Picture;
  seoTitle: string;
  seoDescription: string;
  /** "especialistas": 3 por fila. "odontologia-laser": dos fotos junto a "Qué es". */
  gallery?: Picture[];
  /** Solo en "especialistas". */
  mission?: string;
  vision?: string;
  /** Solo en "odontologia-laser". `body` admite **negrita** y viñetas "- ". */
  body?: string;
  comparison?: { aspect: string; laser: string; conventional: string }[];
  note?: string;
  /** Solo en "contactanos": viñetas junto al formulario. */
  bullets?: string[];
  /** Solo en la política de privacidad. */
  parts?: { title: string; text: string }[];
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
    gallery: [
      { src: "/images/equipo-laser-fotona-sede-norte.webp", alt: "Equipo láser Fotona" },
      { src: "/images/odontologia-laser-dra-natalia.webp", alt: "Procedimiento con láser dental en MAVA" },
    ],
    body: "La odontología láser utiliza energía de luz concentrada para trabajar sobre el diente, la encía o el hueso de forma selectiva. El resultado: procedimientos **mínimamente invasivos**, con menos vibración, menos sangrado y, en muchos casos, menos anestesia.\n\nEn MAVA trabajamos con **láser de erbio Fotona (Er:YAG)** para caries, retiro de carillas, blanqueamiento y tejidos blandos, y con **Láser Therapy (fotobiomodulación)** para favorecer la cicatrización, disminuir la inflamación y aliviar el dolor. Ambas tecnologías están en nuestra **Sede Norte**, en Usaquén.",
    comparison: [
      { aspect: "Ruido y vibración", laser: "Mínimos", conventional: "Fresa rotatoria" },
      { aspect: "Anestesia", laser: "En muchos casos, menor", conventional: "Habitual" },
      { aspect: "Sangrado en tejidos blandos", laser: "Menor (el láser coagula)", conventional: "Mayor" },
      { aspect: "Conservación del diente", laser: "Selectivo", conventional: "Depende del caso" },
      { aspect: "Recuperación", laser: "Generalmente más cómoda", conventional: "Estándar" },
    ],
    note: "Información general. La indicación de cada técnica se define en la valoración clínica.",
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
    bullets: [
      "Respuesta en horario de atención, de lunes a sábado.",
      "Tus datos se tratan según la Ley 1581 de 2012.",
      "¿Prefieres hablar ya? Usa el botón de WhatsApp de cada sede.",
    ],
  },
  "politica-de-privacidad-y-datos": {
    eyebrow: "Legal",
    title: "Política de privacidad y datos",
    intro: "",
    seoTitle: "Política de privacidad y tratamiento de datos",
    seoDescription: "Política de tratamiento de datos personales de MAVA ODONTOLOGIA SAS conforme a la Ley 1581 de 2012.",
    parts: [
      {
        title: "Identificación del responsable del tratamiento",
        text: "Dando cumplimiento a lo dispuesto en la Ley Estatutaria 1581 de 2012 y sus decretos reglamentarios, se informa que el responsable del tratamiento de los datos personales es:\n\n- Razón social: MAVA ODONTOLOGIA SAS\n- NIT: 901686393-1\n- Domicilio: Bogotá D.C.\n- Dirección física: Av. 45 No. 114-44 P 3\n- Teléfonos: 3107696636 / 3175051784\n- Correo electrónico para protección de datos: mavaips116@gmail.com",
      },
      {
        title: "Marco legal y objetivo",
        text: "La presente política se elabora en cumplimiento de los artículos 15 y 20 de la Constitución Política de Colombia, la Ley 1581 de 2012, el Decreto 1377 de 2013 y la Circular Externa 002 de 2015 de la Superintendencia de Industria y Comercio.\n\nSu objetivo es garantizar el derecho constitucional que tienen todas las personas (pacientes, empleados, proveedores) a conocer, actualizar y rectificar la información que se haya recogido sobre ellas en las bases de datos o archivos de MAVA ODONTOLOGIA SAS.",
      },
      {
        title: "Definiciones clave",
        text: "- **Dato sensible:** aquel que afecta la intimidad del Titular o cuyo uso indebido puede generar discriminación. En el contexto de esta clínica, se consideran sensibles: datos sobre la salud oral y general, historia clínica, radiografías, fotografías intraorales y datos biométricos.\n- **Titular:** persona natural cuyos datos personales sean objeto de tratamiento.\n- **Tratamiento:** cualquier operación sobre datos personales, tales como la recolección, almacenamiento, uso, circulación o supresión.",
      },
      {
        title: "Finalidad del tratamiento de datos",
        text: "MAVA ODONTOLOGIA SAS, en desarrollo de su actividad económica principal (actividades de la práctica odontológica), recolectará, almacenará y usará los datos personales para:\n\n- **Asistencial:** apertura, gestión y custodia de la historia clínica odontológica, planes de tratamiento, evolución médica y remisión a especialistas.\n- **Administrativa:** agendamiento y confirmación de citas, contacto telefónico o vía WhatsApp, facturación electrónica y gestión de cartera.\n- **Cumplimiento legal:** reportes obligatorios a la Secretaría de Salud (RIPS), a la DIAN y entes de control.\n- **Seguridad:** control de acceso a las instalaciones y videovigilancia (si aplica).",
      },
      {
        title: "Tratamiento de datos sensibles (salud)",
        text: "Se informa al Titular que, dada la naturaleza de los servicios de salud oral, es necesario recolectar datos sensibles. MAVA ODONTOLOGIA SAS garantiza que:\n\n- El tratamiento de datos de la historia clínica se sujetará a la reserva legal establecida en la Resolución 1995 de 1999.\n- El suministro de datos sensibles es facultativo, salvo en los casos que por ley o para salvar la vida del paciente sean requeridos.\n- Se implementarán medidas de seguridad reforzadas para proteger esta información.",
      },
      {
        title: "Derechos de los titulares",
        text: "- Conocer, actualizar y rectificar sus datos personales.\n- Solicitar prueba de la autorización otorgada.\n- Ser informados sobre el uso que se le ha dado a sus datos.\n- Revocar la autorización y/o solicitar la supresión del dato, siempre y cuando no exista un deber legal o contractual que impida su eliminación (como la obligación legal de conservar la historia clínica por los tiempos de ley).",
      },
      {
        title: "Procedimiento de atención (peticiones, quejas y reclamos)",
        text: "Para ejercer sus derechos, el Titular podrá enviar una solicitud al correo electrónico: luisca07@hotmail.com.\n\n- Consultas: serán atendidas en un término máximo de diez (10) días hábiles.\n- Reclamos y rectificaciones: deberán contener la identificación del titular y la descripción de los hechos. Se resolverán en un término máximo de quince (15) días hábiles.",
      },
      {
        title: "Vigencia",
        text: "Esta política entra en vigencia a partir de su publicación. Las bases de datos se mantendrán vigentes mientras subsista la finalidad para la cual fueron recolectados los datos y según los tiempos de retención documental exigidos por las normas de salud vigentes en Colombia.",
      },
    ],
  },
};

