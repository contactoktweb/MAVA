export const SITE_URL = "https://mavatecnologiadental.com";

/*
 * Contenido de respaldo y de carga inicial.
 * El contenido que se ve en la web se edita en /admin (Sanity) y se lee con getContent() (src/lib/content.ts).
 * Este archivo solo se usa si Sanity no está disponible al compilar o si el panel está vacío.
 */
export const brand = {
  name: "MAVA Tecnología Dental",
  shortName: "MAVA",
  legalName: "MAVA ODONTOLOGIA SAS",
  taxID: "901686393-1",
  tagline: "Odontología general, especializada y láser en Bogotá",
  description:
    "Clínica odontológica en Bogotá con dos sedes: Sede Norte (Usaquén), con tecnología láser Fotona y escáner intraoral 3D, y Sede Chapinero. Odontología general y especializada: diseño de sonrisa, implantes dentales, rehabilitación oral y ortodoncia.",
  foundingYearsExperience: 15,
  whatsappMessage:
    "Hola, los encontré en su página web y me gustaría agendar una valoración en MAVA.",
};

export type SedeId = "norte" | "chapinero";

export type Sede = {
  id: SedeId;
  slug: string;
  name: string;
  shortName: string;
  googleName: string;
  headline: string;
  summary: string;
  address: {
    street: string;
    display: string;
    detail: string;
    neighborhood: string;
    locality: string;
    postalCode: string;
  };
  geo: { lat: number; lng: number };
  /** `message` es el texto con el que se abre WhatsApp. */
  phone: { display: string; e164: string; whatsapp: string; message?: string };
  email: string;
  hours: { label: string; days: string[]; opens: string; closes: string }[];
  placeId: string;
  cid: string;
  rating: { value: number; count: number };
  hasLaser: boolean;
  image: string;
  imageAlt: string;
  /** Titular de la página de la sede (*cursiva* entre asteriscos). */
  heroTitle: string;
  /** Una frase para el bloque "En resumen" del inicio. */
  brief: string;
  gallery: { src: string; alt: string }[];
  seoTitle?: string;
  seoDescription?: string;
};

export const sedes: Sede[] = [
  {
    id: "norte",
    slug: "norte",
    name: "MAVA Tecnología Dental · Sede Norte",
    shortName: "Sede Norte",
    googleName: "MAVA Tecnología Dental - Sede Norte",
    headline: "Odontología especializada y láser dental en el norte de Bogotá",
    summary:
      "Nuestra sede en San Patricio, Usaquén. Odontología general y especializada con tecnología láser Fotona y escáner intraoral 3D: blanqueamiento láser, retiro de carillas y de caries con láser, cirugías con láser y escaneo dental digital. Anestesia digital y atención especial a pacientes nerviosos.",
    address: {
      street: "Cra. 45 #114-44, piso 3",
      display: "Cra. 45 # 114 – 44, 3er piso",
      detail: "Barrio San Patricio, Usaquén",
      neighborhood: "San Patricio, Usaquén",
      locality: "Bogotá",
      postalCode: "110121",
    },
    geo: { lat: 4.6982646, lng: -74.0547059 },
    phone: { display: "316 289 8006", e164: "+573162898006", whatsapp: "573162898006" },
    email: "mavaips116@gmail.com",
    hours: [
      { label: "Lunes a viernes", days: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"], opens: "08:00", closes: "17:00" },
      { label: "Sábados", days: ["Saturday"], opens: "08:00", closes: "15:00" },
    ],
    placeId: "ChIJ7VIs2zqbP44R13tjPHy3Q7Y",
    cid: "13133542682559478743",
    rating: { value: 5.0, count: 61 },
    hasLaser: true,
    image: "/images/clinica-mava-sede-norte-recepcion.webp",
    imageAlt: "Recepción de MAVA Tecnología Dental Sede Norte en Bogotá",
    heroTitle: "Sede Norte: odontología *láser* y especializada.",
    brief: "Odontología general y especializada, más tratamientos con láser Fotona y escáner intraoral 3D.",
    gallery: [
      { src: "/images/consultorio-sede-norte.webp", alt: "Instalaciones de MAVA Sede Norte" },
      { src: "/images/recepcion-mava.webp", alt: "Instalaciones de MAVA Sede Norte" },
      { src: "/images/instalaciones-mava.webp", alt: "Instalaciones de MAVA Sede Norte" },
    ],
    seoTitle: "Sede Norte (Usaquén): odontología láser",
  },
  {
    id: "chapinero",
    slug: "chapinero",
    name: "MAVA Tecnología Dental · Sede Chapinero",
    shortName: "Sede Chapinero",
    googleName: "MAVA Tecnología Dental - Sede Chapinero",
    headline: "Odontología general y especializada en Chapinero",
    summary:
      "Nuestra sede en Chapinero (Unidad Médica, consultorio 202). Odontología general y especializada: valoración, diseño de sonrisa, implantes dentales, rehabilitación oral y ortodoncia. Anestesia digital y atención especial a pacientes nerviosos.",
    address: {
      street: "Cra. 9 #48-51, consultorio 202",
      display: "Cra. 9 # 48 – 51, consultorio 202",
      detail: "Unidad Médica · Chapinero",
      neighborhood: "Chapinero",
      locality: "Bogotá",
      postalCode: "110611",
    },
    geo: { lat: 4.6355961, lng: -74.0648989 },
    phone: { display: "322 703 3723", e164: "+573227033723", whatsapp: "573227033723" },
    email: "mava.odontologia27@gmail.com",
    hours: [
      { label: "Lunes a viernes", days: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"], opens: "08:00", closes: "18:00" },
      { label: "Sábados", days: ["Saturday"], opens: "08:00", closes: "15:00" },
    ],
    placeId: "ChIJl3z14wufP44RZSuliIM8ocg",
    cid: "14456902814466911077",
    rating: { value: 5.0, count: 10 },
    hasLaser: false,
    image: "/images/equipo-mava-tecnologia-dental.webp",
    imageAlt: "Equipo de MAVA Tecnología Dental",
    heroTitle: "Sede Chapinero: odontología *general y especializada*.",
    brief: "Odontología general y especializada: diseño de sonrisa, implantes, rehabilitación oral y ortodoncia.",
    gallery: [],
    seoTitle: "Sede Chapinero: odontología especializada",
  },
];

/** 5 → "5,0" */
export const formatRating = (v: number) => v.toFixed(1).replace(".", ",");

export const whatsappLink = (sede: Sede, text = sede.phone.message ?? brand.whatsappMessage) =>
  `https://wa.me/${sede.phone.whatsapp}?text=${encodeURIComponent(text)}`;

export const mapsLink = (sede: Sede) =>
  `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(sede.googleName)}&query_place_id=${sede.placeId}`;

export const mapsEmbed = (sede: Sede) =>
  `https://maps.google.com/maps?q=${encodeURIComponent(sede.googleName + ", " + sede.address.street + ", Bogotá")}&ll=${sede.geo.lat},${sede.geo.lng}&z=16&output=embed`;

export const googleReviewsLink = (sede: Sede) => `https://search.google.com/local/reviews?placeid=${sede.placeId}`;
export const googleWriteReviewLink = (sede: Sede) => `https://search.google.com/local/writereview?placeid=${sede.placeId}`;
export const googleCidLink = (sede: Sede) => `https://maps.google.com/?cid=${sede.cid}`;

/* ------------------------------------------------------------------ */
/* Servicios                                                           */
/* ------------------------------------------------------------------ */

/**
 * Pregunta frecuente. `a` es el texto plano (se usa en los datos estructurados).
 * `rows` (opcional) lo muestra en filas con etiqueta subrayada; `intro` y `outro` lo envuelven.
 */
export type FaqAuto = "direcciones" | "horarios" | "whatsapp" | "calificacion" | "laser";
export type FaqPlace = "general" | "laser";
export type Faq = { q: string; a: string; intro?: string; rows?: { label: string; text: string }[]; outro?: string };

export type Service = {
  slug: string;
  name: string;
  short: string;
  category: "especializada" | "laser";
  sedes: SedeId[];
  title: string;
  metaDescription: string;
  seoTitle?: string;
  intro: string;
  answer: string; // respuesta directa (AEO) a "¿qué es?"
  benefits: { title: string; text: string }[];
  steps?: { title: string; text: string }[];
  options?: { title: string; text: string }[];
  image: string;
  imageAlt: string;
  caseSlug?: string;
  faqs: Faq[];
};

export const services: Service[] = [
  {
    slug: "odontologia-general",
    name: "Odontología general",
    short: "Valoración, limpieza, resinas y prevención para toda la familia.",
    category: "especializada",
    sedes: ["norte", "chapinero"],
    title: "Odontología general en Bogotá",
    metaDescription:
      "Odontología general en Bogotá: valoración, limpieza dental, resinas y prevención en Sede Norte (Usaquén) y Sede Chapinero. Agenda tu cita con MAVA.",
    intro:
      "La base de una sonrisa sana. Diagnosticamos, prevenimos y tratamos los problemas más frecuentes de la boca con un enfoque conservador y explicaciones claras en cada paso.",
    answer:
      "La odontología general en MAVA incluye valoración y diagnóstico, limpieza dental (profilaxis), detección y tratamiento de caries con resinas, control de encías y un plan de prevención. Está disponible en las dos sedes: Sede Norte (Usaquén) y Sede Chapinero.",
    benefits: [
      { title: "Diagnóstico claro", text: "Te mostramos lo que encontramos y te explicamos tus opciones antes de iniciar cualquier tratamiento." },
      { title: "Enfoque conservador", text: "Priorizamos conservar tu estructura dental natural y tratar a tiempo." },
      { title: "Remisión interna", text: "Si necesitas una especialidad, la coordinamos con nuestro equipo sin que empieces de cero." },
    ],
    steps: [
      { title: "Valoración", text: "Revisión completa de dientes, encías y mordida." },
      { title: "Plan de tratamiento", text: "Prioridades, tiempos y alternativas según tu presupuesto." },
      { title: "Tratamiento y control", text: "Ejecución y seguimiento preventivo periódico." },
    ],
    image: "/images/consultorio-mava-bogota.webp",
    imageAlt: "Consultorio odontológico de MAVA en Bogotá",
    faqs: [
      { q: "¿En qué sedes atienden odontología general?", a: "En ambas: Sede Norte ({direccionNorte}, Usaquén) y Sede Chapinero ({direccionChapinero}, consultorio 202)." },
      { q: "¿Cada cuánto debo hacerme una limpieza dental?", a: "Como referencia general, cada seis meses. Tu odontólogo puede recomendar una frecuencia distinta según el estado de tus encías y tu riesgo de caries." },
    ],
  },
  {
    slug: "diseno-de-sonrisa",
    name: "Diseño de sonrisa",
    short: "Carillas, resinas y armonización con resultados naturales.",
    category: "especializada",
    sedes: ["norte", "chapinero"],
    title: "Diseño de sonrisa en Bogotá",
    metaDescription:
      "Diseño de sonrisa en Bogotá con carillas de porcelana (disilicato de litio), resinas de alta gama y zirconio. Planificación digital y resultados naturales. Sedes Norte y Chapinero.",
    intro:
      "No hacemos dientes en serie. Cada diseño se adapta a la forma de tu rostro, tus labios y tu personalidad para lograr un cambio estético natural y funcional.",
    answer:
      "El diseño de sonrisa es un tratamiento estético que planifica la forma, el tamaño y el color de los dientes según tu rostro, y lo ejecuta con carillas de porcelana, resinas de alta gama o coronas de zirconio. En MAVA se realiza en Sede Norte y Sede Chapinero; en Sede Norte la planificación se apoya en escáner intraoral 3D.",
    benefits: [
      { title: "Planificación previa", text: "Analizamos fotografías y proporciones faciales para que veas la propuesta antes de tocar tus dientes." },
      { title: "Materiales de alta estética", text: "Porcelana, zirconio y resinas de alta gama que imitan textura, color y translucidez naturales." },
      { title: "Mínimamente invasivo", text: "Buscamos conservar al máximo tu estructura dental, evitando desgastes innecesarios." },
    ],
    options: [
      { title: "Carillas de porcelana (disilicato de litio)", text: "Máxima estética y durabilidad; imitan el brillo natural del diente y no se manchan con el tiempo." },
      { title: "Resina de alta gama", text: "La opción rápida y conservadora: se modela de forma artesanal, en muchos casos en una sola sesión." },
      { title: "Zirconio libre de metal", text: "Resistencia extrema y biocompatibilidad para una sonrisa fuerte y de apariencia natural." },
    ],
    image: "/images/diseno-de-sonrisa-fotografia-digital.webp",
    imageAlt: "Fotografía clínica para planificación de diseño de sonrisa en MAVA",
    caseSlug: "diseno-de-sonrisa",
    faqs: [
      { q: "¿Cuánto dura un diseño de sonrisa?", a: "Depende del material y de tus hábitos. La porcelana y el zirconio son los más duraderos; las resinas requieren más mantenimiento. Con controles periódicos, un buen diseño puede durar muchos años." },
      { q: "¿El diseño de sonrisa desgasta los dientes?", a: "Nuestro enfoque es mínimamente invasivo: siempre que el caso lo permite, preparamos el diente lo menos posible. El nivel de preparación se define en la valoración." },
      { q: "¿Puedo cambiar unas carillas antiguas?", a: "Sí. En Sede Norte contamos con retiro de carillas asistido con láser, que facilita desprenderlas cuidando el esmalte." },
    ],
  },
  {
    slug: "implantes-dentales",
    name: "Implantes dentales",
    short: "Reemplazo de dientes perdidos con implantes de titanio.",
    category: "especializada",
    sedes: ["norte", "chapinero"],
    title: "Implantes dentales en Bogotá",
    metaDescription:
      "Implantes dentales en Bogotá con titanio de alta compatibilidad (Straumann y Neodent). Planificación precisa y rehabilitación estética. Sedes Norte y Chapinero.",
    intro:
      "Recupera la función y la estética de los dientes perdidos con implantes de titanio, planificados para que la encía tome una forma natural y el resultado sea predecible.",
    answer:
      "Un implante dental es un tornillo de titanio que se integra al hueso y sostiene una corona, un puente o una prótesis fija. En MAVA trabajamos con sistemas de implantes Straumann y Neodent y, si el paciente lo requiere, con implantes de zirconio. Realizamos el tratamiento en Sede Norte y Sede Chapinero.",
    benefits: [
      { title: "Titanio de alta compatibilidad", text: "Alta retención en el hueso y biocompatibilidad comprobada." },
      { title: "Estética de la encía", text: "Planificamos para que la encía tome una forma natural alrededor del diente." },
      { title: "Resultados predecibles", text: "Estudio del caso, planificación y rehabilitación coordinadas por el mismo equipo." },
    ],
    steps: [
      { title: "Valoración y estudio", text: "Examen clínico e imágenes diagnósticas para evaluar el hueso." },
      { title: "Cirugía de implante", text: "Colocación del implante con protocolos de máxima comodidad." },
      { title: "Integración", text: "Periodo de cicatrización en el que el implante se une al hueso." },
      { title: "Corona o prótesis", text: "Rehabilitación final estética y funcional." },
    ],
    image: "/images/implantes-dentales-cirugia.webp",
    imageAlt: "Procedimiento de implantes dentales en MAVA Bogotá",
    caseSlug: "implantes",
    faqs: [
      { q: "¿Qué marcas de implantes usan?", a: "Trabajamos con sistemas Straumann y Neodent (grupo Straumann), fabricados en titanio. También manejamos implantes en zirconio si el paciente lo requiere." },
      { q: "¿Duele ponerse un implante?", a: "El procedimiento se realiza con anestesia local, por lo que durante la cirugía no deberías sentir dolor. Las molestias posteriores suelen ser moderadas y se controlan con indicaciones y medicación." },
      { q: "¿Cualquier persona puede ponerse implantes?", a: "La mayoría de adultos sanos son candidatos, pero depende de la cantidad de hueso y de tu salud general. Lo confirmamos en la valoración." },
    ],
  },
  {
    slug: "rehabilitacion-oral",
    name: "Rehabilitación oral",
    short: "Coronas, prótesis fijas y rehabilitación sobre implantes.",
    category: "especializada",
    sedes: ["norte", "chapinero"],
    title: "Rehabilitación oral en Bogotá",
    metaDescription:
      "Rehabilitación oral en Bogotá: coronas, prótesis fijas y rehabilitación sobre implantes para recuperar función y estética. Sedes Norte (Usaquén) y Chapinero.",
    intro:
      "Restauramos dientes perdidos o dañados con coronas, prótesis y rehabilitación sobre implantes, para devolverte una mordida saludable y una sonrisa estética.",
    answer:
      "La rehabilitación oral es la especialidad que recupera la función masticatoria y la estética cuando hay dientes perdidos, fracturados o muy desgastados, mediante coronas, puentes, prótesis fijas o prótesis sobre implantes. MAVA la ofrece en Sede Norte y Sede Chapinero.",
    benefits: [
      { title: "Casos de alta complejidad", text: "Planificamos rehabilitaciones completas, incluso tras accidentes o pérdidas múltiples." },
      { title: "Función y estética", text: "Una mordida estable es tan importante como una sonrisa bonita." },
      { title: "Coordinación integral", text: "Implantes, estética y rehabilitación en un mismo plan." },
    ],
    image: "/images/caso-rehabilitacion-despues.webp",
    imageAlt: "Resultado de rehabilitación oral en MAVA",
    caseSlug: "rehabilitacion",
    faqs: [
      { q: "¿Qué diferencia hay entre una corona y una carilla?", a: "La carilla cubre solo la cara visible del diente y tiene un fin principalmente estético; la corona cubre todo el diente y se usa cuando está muy debilitado o rehabilitado." },
      { q: "¿Puedo rehabilitar toda la boca?", a: "Sí. Planificamos rehabilitaciones completas con prótesis fijas sobre implantes cuando el caso lo requiere." },
    ],
  },
  {
    slug: "ortodoncia-digital",
    name: "Ortodoncia",
    short: "Alineadores invisibles, brackets estéticos y de autoligado.",
    category: "especializada",
    sedes: ["norte", "chapinero"],
    title: "Ortodoncia en Bogotá: alineadores invisibles y brackets",
    metaDescription:
      "Ortodoncia en Bogotá con alineadores invisibles, brackets estéticos de zafiro o cerámica y brackets de autoligado. Sedes Norte (Usaquén) y Chapinero.",
    intro:
      "Alineamos tu sonrisa con fuerzas ligeras y precisas, cuidando la salud de tus raíces y adaptando el sistema a tu estilo de vida.",
    answer:
      "En MAVA ofrecemos ortodoncia con alineadores invisibles, brackets estéticos (zafiro o cerámica) y brackets de autoligado, en Sede Norte y Sede Chapinero. El sistema ideal se elige en la valoración según tu mordida, tu rostro y tus preferencias.",
    benefits: [
      { title: "Movimientos precisos", text: "Fuerzas ligeras que cuidan tus raíces y evitan molestias innecesarias." },
      { title: "Alta estética", text: "Opciones discretas para que tu tratamiento casi no se note." },
      { title: "Plan personalizado", text: "Cada tratamiento se adapta a tu rostro y tu mordida." },
    ],
    options: [
      { title: "Alineadores invisibles", text: "Placas transparentes removibles que alinean tus dientes de forma discreta y facilitan la higiene." },
      { title: "Brackets estéticos (zafiro o cerámica)", text: "Se mimetizan con el tono de tu diente y no se manchan con el tiempo." },
      { title: "Brackets de autoligado", text: "Sin “gomitas”: menos fricción y citas de control más rápidas." },
    ],
    image: "/images/alineadores-invisibles.webp",
    imageAlt: "Alineadores invisibles de ortodoncia en MAVA",
    caseSlug: "ortodoncia",
    faqs: [
      { q: "¿Qué es mejor, alineadores o brackets?", a: "Ambos funcionan. Los alineadores son más discretos y removibles; los brackets pueden ser más indicados en ciertos movimientos. Te recomendamos la opción adecuada en la valoración." },
      { q: "¿Los adultos pueden usar ortodoncia?", a: "Sí. No hay una edad límite si los dientes y las encías están sanos." },
    ],
  },
  /* -------------------- Láser · solo Sede Norte -------------------- */
  {
    slug: "blanqueamiento-laser",
    name: "Blanqueamiento láser",
    short: "Aclara tu sonrisa con tecnología láser y menor sensibilidad.",
    category: "laser",
    sedes: ["norte"],
    title: "Blanqueamiento dental láser en Bogotá",
    metaDescription:
      "Blanqueamiento dental láser en Bogotá con tecnología Fotona. Resultados rápidos y seguros, con menor sensibilidad. Exclusivo en MAVA Sede Norte (Usaquén).",
    intro:
      "Elimina manchas y aclara el tono de tus dientes con un blanqueamiento activado con láser: resultados visibles desde la primera sesión, de forma segura y con menor sensibilidad.",
    answer:
      "El blanqueamiento láser es un tratamiento en consultorio en el que un gel blanqueador se activa con energía láser para aclarar el tono de los dientes de forma más rápida y controlada. En MAVA se realiza con tecnología láser Fotona, exclusivamente en la Sede Norte ({direccionNorte}, Usaquén).",
    benefits: [
      { title: "Resultados rápidos", text: "Cambio visible desde la primera sesión en consultorio." },
      { title: "Menor sensibilidad", text: "La activación láser controlada ayuda a reducir la sensibilidad frente a métodos convencionales." },
      { title: "Supervisión profesional", text: "Protegemos encías y tejidos durante todo el procedimiento." },
    ],
    image: "/images/blanqueamiento-laser-bogota.webp",
    imageAlt: "Blanqueamiento dental láser en MAVA Sede Norte",
    caseSlug: "blanqueamiento",
    faqs: [
      { q: "¿Dónde puedo hacerme un blanqueamiento láser con MAVA?", a: "Únicamente en la Sede Norte: {direccionNorte}, 3er piso, Usaquén, Bogotá." },
      { q: "¿El blanqueamiento láser daña el esmalte?", a: "No. El láser actúa directamente sobre el gel blanqueador, potenciando su efecto sin actuar directamente sobre el esmalte, lo que ayuda a preservar su integridad." },
      { q: "¿Cuánto dura el resultado?", a: "Depende de tus hábitos (café, té, vino, cigarrillo). Con buenos cuidados, el resultado se mantiene por largo tiempo y puede reforzarse." },
    ],
  },
  {
    slug: "retiro-de-carillas-con-laser",
    name: "Retiro de carillas con láser",
    short: "Desprendimiento de carillas cuidando tu esmalte natural.",
    category: "laser",
    sedes: ["norte"],
    title: "Retiro de carillas con láser en Bogotá",
    metaDescription:
      "Retiro de carillas de resina o porcelana con láser en Bogotá. Técnica conservadora que cuida el esmalte. Exclusivo en MAVA Sede Norte (Usaquén).",
    intro:
      "¿Tienes carillas desgastadas, manchadas o que no te gustan? El láser permite retirarlas de forma conservadora, reduciendo la necesidad de fresar y cuidando el diente que hay debajo.",
    answer:
      "El retiro de carillas con láser usa energía láser para debilitar el cemento que une la carilla al diente, de modo que se desprende con mínima afectación del esmalte en la mayoría de los casos. En MAVA este procedimiento se realiza solo en la Sede Norte, con tecnología láser Fotona.",
    benefits: [
      { title: "Conservador", text: "Menos fresado, más esmalte natural preservado." },
      { title: "Más cómodo", text: "Procedimiento más rápido y con menos vibración que la técnica convencional." },
      { title: "Listo para renovar", text: "Prepara el diente para un nuevo diseño de sonrisa." },
    ],
    image: "/images/odontologia-laser-procedimiento.webp",
    imageAlt: "Procedimiento con láser dental Fotona en MAVA Sede Norte",
    faqs: [
      { q: "¿Se pueden quitar las carillas sin dañar el diente?", a: "Con láser, en la mayoría de los casos sí es posible retirarlas cuidando el esmalte. La viabilidad depende del material y del tipo de cementación, y se confirma en la valoración." },
      { q: "¿En qué sede se hace el retiro de carillas con láser?", a: "Exclusivamente en MAVA Sede Norte, Usaquén." },
    ],
  },
  {
    slug: "caries-con-laser",
    name: "Retiro de caries con láser",
    short: "Tratamiento de caries con menos ruido, vibración y anestesia.",
    category: "laser",
    sedes: ["norte"],
    title: "Tratamiento de caries con láser en Bogotá",
    metaDescription:
      "Retiro de caries con láser en Bogotá: menos ruido, menos vibración y, en muchos casos, menos anestesia. Ideal para pacientes nerviosos. MAVA Sede Norte (Usaquén).",
    intro:
      "Una alternativa más amable a la fresa tradicional: el láser elimina el tejido con caries de forma selectiva, con menos ruido y vibración, ideal si le tienes miedo al odontólogo.",
    answer:
      "El retiro de caries con láser elimina de forma selectiva el tejido dental afectado usando energía láser en lugar de la fresa convencional. Produce menos ruido y vibración y, en muchos casos, requiere menos anestesia. En MAVA está disponible solo en la Sede Norte.",
    benefits: [
      { title: "Sin ruido de fresa", text: "Menos vibración y sonido, una experiencia mucho más tranquila." },
      { title: "Selectivo", text: "Elimina el tejido afectado conservando el diente sano." },
      { title: "Ideal para pacientes nerviosos", text: "En muchos casos se reduce la necesidad de anestesia." },
    ],
    image: "/images/laser-fotona-tratamiento-dental-bogota.webp",
    imageAlt: "Tratamiento dental con láser Fotona en MAVA",
    faqs: [
      { q: "¿El tratamiento de caries con láser duele?", a: "Suele ser más cómodo que la fresa convencional y, en muchos casos, requiere menos anestesia. La sensación depende de la profundidad de la caries." },
      { q: "¿Todas las caries se pueden tratar con láser?", a: "Muchas sí, pero no todas. El odontólogo define la técnica más adecuada según la ubicación y el tamaño de la lesión." },
    ],
  },
  {
    slug: "cirugia-laser",
    name: "Cirugías con láser",
    short: "Procedimientos en encía y tejidos con mejor recuperación.",
    category: "laser",
    sedes: ["norte"],
    title: "Cirugía oral con láser en Bogotá",
    metaDescription:
      "Cirugías orales con láser en Bogotá: procedimientos en tejidos blandos mínimamente invasivos, con menos sangrado y recuperación más rápida. MAVA Sede Norte (Usaquén).",
    intro:
      "Aplicamos el láser en procedimientos quirúrgicos de tejidos blandos para lograr mayor precisión, menos sangrado y una recuperación más cómoda.",
    answer:
      "La cirugía oral con láser utiliza energía láser de precisión para cortar y coagular tejido al mismo tiempo, lo que suele traducirse en menos sangrado, menos inflamación y una recuperación más rápida. En MAVA se realiza con tecnología Fotona, solo en la Sede Norte.",
    benefits: [
      { title: "Precisión", text: "Cortes muy controlados en tejidos blandos." },
      { title: "Menos sangrado", text: "El láser coagula mientras trabaja." },
      { title: "Recuperación más rápida", text: "Menor inflamación postoperatoria en muchos casos." },
    ],
    image: "/images/cirugia-laser-odontologia.webp",
    imageAlt: "Odontólogo de MAVA realizando procedimiento con láser",
    faqs: [
      { q: "¿Qué cirugías se pueden hacer con láser?", a: "Principalmente procedimientos en tejidos blandos, como contorneado o nivelación de encías, frenectomías y apoyo en cirugías de implantes. El especialista define la indicación." },
      { q: "¿La recuperación es más rápida con láser?", a: "Sí. El láser favorece la cicatrización de los tejidos, reduce el sangrado y la inflamación, permitiendo, en muchos casos, una recuperación más rápida y con menos molestias que las técnicas convencionales." },
    ],
  },
  {
    slug: "escaner-dental",
    name: "Escáner dental intraoral 3D",
    short: "Impresiones digitales sin moldes, precisas y cómodas.",
    category: "laser",
    sedes: ["norte"],
    title: "Escáner dental intraoral 3D en Bogotá",
    metaDescription:
      "Escáner dental intraoral 3D en Bogotá: impresiones digitales sin moldes ni pasta, planificación digital de diseño de sonrisa, ortodoncia e implantes. MAVA Sede Norte.",
    intro:
      "Olvídate de los moldes con pasta. Escaneamos tu boca en 3D en minutos para diagnosticar con precisión y planificar tu tratamiento por computador.",
    answer:
      "El escáner intraoral es un dispositivo que captura una réplica digital 3D de tus dientes y encías sin usar moldes de pasta. Permite diagnósticos más precisos y planificar digitalmente diseños de sonrisa, ortodoncia, implantes y rehabilitación. En MAVA está disponible en la Sede Norte.",
    benefits: [
      { title: "Sin moldes", text: "Nada de pasta ni sensación de ahogo: solo una cámara 3D." },
      { title: "Precisión digital", text: "Modelos exactos para planificar y fabricar tus restauraciones." },
      { title: "Visualiza tu resultado", text: "Te mostramos tu caso en pantalla antes de iniciar." },
    ],
    image: "/images/escaner-intraoral-3d-valoracion.webp",
    imageAlt: "Escaneo intraoral 3D durante una valoración en MAVA Sede Norte",
    faqs: [
      { q: "¿El escaneo intraoral es incómodo?", a: "No. Es una cámara pequeña que se desliza por tus dientes; no usa pasta ni bandejas y dura pocos minutos." },
      { q: "¿En qué sede tienen escáner dental?", a: "En MAVA Sede Norte ({direccionNorte}, 3er piso, Usaquén)." },
    ],
  },
];


/* ------------------------------------------------------------------ */
/* Equipo                                                               */
/* ------------------------------------------------------------------ */

export type Doctor = { name: string; role: string; image: string };
export const doctors: Doctor[] = [
  { name: "Dr. Luis Carlos Sierra", role: "Rehabilitador e implantólogo", image: "/images/dr-luis-carlos-sierra.webp" },
  { name: "Dra. Natalia Sánchez", role: "Odontóloga estética", image: "/images/dra-natalia-sanchez.webp" },
  { name: "Dra. Andrea Cárdenas", role: "Gerente y ortodoncista", image: "/images/dra-andrea-cardenas.webp" },
];

/* ------------------------------------------------------------------ */
/* Casos antes / después                                                */
/* ------------------------------------------------------------------ */

export type Case = { slug: string; title: string; before: string; after: string };
export const cases: Case[] = [
  { slug: "diseno-de-sonrisa", title: "Diseño de sonrisa", before: "/images/caso-diseno-sonrisa-antes.webp", after: "/images/caso-diseno-sonrisa-despues.webp" },
  { slug: "implantes", title: "Implante dental", before: "/images/caso-implante-antes.webp", after: "/images/caso-implante-despues.webp" },
  { slug: "blanqueamiento", title: "Blanqueamiento láser", before: "/images/caso-blanqueamiento-antes.webp", after: "/images/caso-blanqueamiento-despues.webp" },
  { slug: "armonizacion", title: "Armonización dental", before: "/images/caso-armonizacion-antes.webp", after: "/images/caso-armonizacion-despues.webp" },
  { slug: "rehabilitacion", title: "Rehabilitación oral", before: "/images/caso-rehabilitacion-antes.webp", after: "/images/caso-rehabilitacion-despues.webp" },
  { slug: "ortodoncia", title: "Ortodoncia", before: "/images/caso-ortodoncia-antes.webp", after: "/images/caso-ortodoncia-despues.webp" },
];

/* ------------------------------------------------------------------ */
/* Preguntas frecuentes generales (AEO)                                 */
/* ------------------------------------------------------------------ */

/** "08:00" → "8:00 a. m."; "17:00" → "5:00 p. m." */
export const formatHour = (hhmm: string) => {
  const [h, m] = hhmm.split(":").map(Number);
  const h12 = h % 12 === 0 ? 12 : h % 12;
  return `${h12}:${String(m).padStart(2, "0")} ${h < 12 ? "a. m." : "p. m."}`;
};

/** Pregunta con dónde se muestra y, si `auto` está definido, respuesta generada con los datos de las sedes. */
export type FaqSource = Omit<Faq, "a"> & { a?: string; auto?: FaqAuto; places: FaqPlace[] };

const hoursText = (s: Sede) => s.hours.map((h) => `${h.label}: ${formatHour(h.opens)} – ${formatHour(h.closes)}`).join("\n");

/** Texto plano equivalente a las filas; es lo que leen buscadores y asistentes de IA. */
const flatten = (f: { intro?: string; rows?: Faq["rows"]; outro?: string }) =>
  [f.intro, ...(f.rows ?? []).map((r) => `${r.label}: ${r.text.replace(/\n/g, ", ").replace(/[.\s]*$/, "")}.`), f.outro].filter(Boolean).join(" ");

export function resolveFaq(f: FaqSource, sedes: Sede[]): Faq {
  const { q, intro, outro } = f;
  const laser = sedes.filter((s) => s.hasLaser);
  const noLaser = sedes.filter((s) => !s.hasLaser);
  switch (f.auto) {
    case "direcciones":
      return {
        q, intro, outro,
        a: sedes.map((s) => `${s.shortName}: ${s.address.display}, ${s.address.detail}, Bogotá.`).join(" "),
        rows: sedes.map((s) => ({ label: s.shortName, text: `${s.address.display}\n${s.address.detail}, Bogotá` })),
      };
    case "horarios":
      return {
        q, intro, outro,
        a: sedes
          .map((s) => `${s.shortName}: ${s.hours.map((h) => `${h.label.toLowerCase()} de ${formatHour(h.opens)} a ${formatHour(h.closes)}`).join(" y ")}.`)
          .join(" "),
        rows: sedes.map((s) => ({ label: s.shortName, text: hoursText(s) })),
      };
    case "whatsapp":
      return {
        q, intro, outro,
        a: [`Escríbenos por WhatsApp: ${sedes.map((s) => `${s.shortName} al ${s.phone.display}`).join(" o ")}.`, outro].filter(Boolean).join(" "),
        rows: sedes.map((s) => ({ label: s.shortName, text: `WhatsApp ${s.phone.display}` })),
      };
    case "calificacion":
      return {
        q,
        a: [
          `Calificación de MAVA en Google: ${sedes.map((s) => `${formatRating(s.rating.value)} sobre 5 en ${s.shortName} (${s.rating.count} reseñas)`).join(" y ")}.`,
          outro,
        ].filter(Boolean).join(" "),
      };
    case "laser":
      return {
        q,
        a: [
          `Exclusivamente en MAVA ${laser.map((s) => `${s.shortName}: ${s.address.display}, ${s.address.detail}, Bogotá`).join("; ")}.`,
          noLaser.length ? `La ${noLaser.map((s) => s.shortName).join(" y la ")} no cuenta con láser.` : "",
          outro,
        ].filter(Boolean).join(" "),
      };
    default:
      return f.rows?.length ? { q, intro, outro, rows: f.rows, a: flatten(f) } : { q, a: f.a ?? "" };
  }
}

export const faqs: FaqSource[] = [
  {
    q: "¿Qué diferencia hay entre la Sede Norte y la Sede Chapinero de MAVA?",
    places: ["general"],
    rows: [
      { label: "Ambas sedes", text: "Odontología general y especializada: diseño de sonrisa, implantes, rehabilitación oral y ortodoncia. Anestesia digital y atención especial a pacientes nerviosos." },
      { label: "Solo Sede Norte", text: "Láser Fotona y escáner intraoral 3D: blanqueamiento láser, retiro de carillas y de caries con láser, cirugías con láser y escaneo dental digital." },
    ],
  },
  { q: "¿Dónde queda MAVA Tecnología Dental en Bogotá?", auto: "direcciones", places: ["general"] },
  { q: "¿Cuál es el horario de atención?", auto: "horarios", places: ["general"] },
  {
    q: "¿Cómo agendo una valoración?",
    auto: "whatsapp",
    outro: "También puedes dejar tus datos en el formulario de contacto. Te confirmamos fecha, hora y sede.",
    places: ["general"],
  },
  {
    q: "¿Qué tecnología manejan en MAVA?",
    places: ["general"],
    rows: [
      { label: "Sede Norte", text: "Láser dental Fotona, escáner intraoral y modelos digitales 3D." },
      { label: "Ambas sedes", text: "Anestesia digital, ortodoncia invisible, planificación digital de tratamientos y opciones de sedación." },
    ],
    outro: "Integramos tecnología y experiencia profesional para ofrecer tratamientos más precisos, seguros y confortables.",
  },
  { q: "¿Qué es la odontología láser?", places: ["laser"], a: "Es el uso de energía láser de precisión en tratamientos dentales para eliminar o modificar tejido de forma selectiva. Permite procedimientos mínimamente invasivos, con menos ruido y vibración que la fresa y, en muchos casos, con menos anestesia y una recuperación más cómoda." },
  { q: "¿Dónde hay odontología láser en MAVA?", auto: "laser", places: ["laser"] },
  { q: "¿Qué tratamientos se hacen con láser en MAVA?", places: ["laser"], a: "Blanqueamiento láser, retiro de carillas con láser, retiro de caries con láser y cirugías con láser en tejidos blandos." },
  {
    q: "¿Qué tipos de láser manejan en MAVA?",
    places: ["general", "laser"],
    intro: "Contamos con dos tecnologías láser en nuestra Sede Norte:",
    rows: [
      { label: "Láser de erbio Fotona (Er:YAG)", text: "Para eliminación de caries, retiro de carillas, blanqueamiento dental y procedimientos en tejidos blandos." },
      { label: "Láser Therapy (fotobiomodulación)", text: "Para favorecer la cicatrización, disminuir la inflamación y aliviar el dolor." },
    ],
  },
  {
    q: "¿Atienden a pacientes con miedo al odontólogo?",
    places: ["general"],
    a: "Sí. En MAVA nos enfocamos en el manejo de pacientes con miedo al odontólogo. Usamos tecnología de última generación junto con un trato humanizado que hace la diferencia.",
  },
  {
    q: "¿Qué opinan los pacientes de MAVA?",
    auto: "calificacion",
    outro: "Los pacientes destacan la calidad humana, las explicaciones claras y la tecnología.",
    places: ["general"],
  },
  { q: "¿El láser dental es seguro?", places: ["laser"], a: "Sí, cuando lo aplica un profesional capacitado con los protocolos y protecciones adecuados (por ejemplo, gafas protectoras para el paciente y el equipo)." },
  { q: "¿Duele el tratamiento con láser?", places: ["laser"], a: "Suele ser más cómodo que las técnicas convencionales. En muchos procedimientos se reduce la necesidad de anestesia, aunque depende de cada caso." },
];
