/** Una sola consulta con todo el contenido publicado del sitio. */
const foto = `{ alt, hotspot, crop, asset }`;

export const contentQuery = `{
  "config": *[_id == "configuracion"][0]{ nombre, descripcion, razonSocial, nit },
  "contacto": *[_id == "contacto"][0]{
    mensajeWhatsapp,
    norte{ direccion, direccionDetalle, barrio, telefono, correo, horarios[]{ etiqueta, dias, abre, cierra } },
    chapinero{ direccion, direccionDetalle, barrio, telefono, correo, horarios[]{ etiqueta, dias, abre, cierra } }
  },
  "secciones": *[_id == "secciones"][0]{ ..., "fotoLaser": fotoLaser${foto} },
  "inicio": *[_id == "inicio"][0]{
    etiqueta, etiqueta2, titulo, introduccion, resumen, seo,
    "fotos": fotos[]{ titulo, subtitulo, "foto": foto${foto} },
    pilares[]{ titulo, texto },
    experiencia{ etiqueta, titulo, introduccion, "fotos": fotos[]${foto} }
  },
  "paginas": *[_type == "pagina" && !(_id in path("drafts.**"))]{
    clave, etiqueta, titulo, introduccion, seo, mision, vision, cuerpo, nota, puntos,
    comparacion[]{ aspecto, laser, convencional }, apartados[]{ titulo, texto },
    "foto": foto${foto}, "galeria": galeria[]${foto}
  },
  "sedes": *[_type == "sede"]{
    clave, nombreCorto, nombreGoogle, titular, descripcion, resumen, seo,
    direccionCorta, codigoPostal, ubicacion{ lat, lng },
    googlePlaceId, googleCid, calificacion, numeroResenas,
    "foto": foto${foto}, "galeria": galeria[]${foto}
  },
  "servicios": *[_type == "servicio" && defined(slug.current)] | order(orden asc, nombre asc){
    "slug": slug.current, nombre, resumen, categoria, sedes, titulo, introduccion, respuesta, seo,
    beneficios[]{ titulo, texto }, pasos[]{ titulo, texto }, opciones[]{ titulo, texto },
    preguntas[]{ pregunta, respuesta }, "caso": caso->slug.current, "foto": foto${foto}
  },
  "doctores": *[_type == "doctor"] | order(orden asc, nombre asc){ nombre, cargo, "foto": foto${foto} },
  "casos": *[_type == "caso" && defined(slug.current)] | order(orden asc, titulo asc){
    "slug": slug.current, titulo, "antes": antes${foto}, "despues": despues${foto}
  },
  "resenas": *[_type == "resena"] | order(fecha desc){ "id": _id, autor, calificacion, fecha, sede, texto, enlace },
  "preguntas": *[_type == "preguntaFrecuente"] | order(orden asc){
    pregunta, automatica, respuesta, introduccion, filas[]{ etiqueta, texto }, cierre, ubicaciones
  }
}`;
