# MAVA Tecnología Dental — sitio web

Sitio en Next.js 16 (App Router, generación estática) para MAVA Tecnología Dental, Bogotá.

## Desarrollo

```bash
npm install
npm run dev      # http://localhost:3000
npm run build && npm start
```

## Dónde editar

- `src/data/site.ts`: datos de sedes (dirección, horarios, teléfonos), servicios, FAQs, equipo y casos.
- `src/data/reviews.ts`: reseñas de Google (extraídas el 2026-12-15).
- `public/images/`: fotografías (WebP). `public/brand/`: logos vectorizados.
- `public/llms.txt`: resumen para motores de respuesta con IA.

## SEO / GEO / AEO

- Metadatos y canonical por página, Open Graph, `sitemap.xml`, `robots.txt` (permite bots de IA).
- JSON-LD: Organization/MedicalOrganization, Dentist por sede (NAP, geo, horarios, servicios), Service, FAQPage, BreadcrumbList, Person.
- Redirecciones 301 desde las URLs del WordPress anterior (`next.config.ts`).
