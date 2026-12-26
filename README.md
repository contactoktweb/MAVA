# MAVA Tecnología Dental — sitio web

Sitio en Next.js 16 (App Router, generación estática) para MAVA Tecnología Dental, Bogotá.

## Desarrollo

```bash
npm install
npm run dev      # http://localhost:3000
npm run build && npm start
```

## Panel de administración

El contenido se edita en `/admin` (Sanity Studio, proyecto `wdzyp0yq`, dataset `production`). Se entra con una cuenta invitada al proyecto en sanity.io/manage. Lo publicado aparece en la web en alrededor de un minuto, sin desplegar.

- `sanity.config.ts`, `src/sanity/`: esquemas, menú del panel y consulta.
- `src/lib/content.ts`: `getContent()` lee todo el contenido y lo cachea 60 segundos. Si Sanity falla, la web conserva la última versión buena; si falla al compilar, usa el contenido local.
- `src/data/`: contenido de respaldo y de carga inicial. Editarlo **no** cambia la web una vez cargado el panel.
- `scripts/seed-sanity.mts`: carga inicial. Solo crea lo que falta; con `--reemplazar` pisa lo editado en el panel.
- La dirección de cada despliegue debe estar en los orígenes CORS del proyecto (con credenciales) para poder entrar a `/admin`.

El token de Sanity solo se usa para la carga inicial. No va en el código ni en Vercel: la web lee un dataset público.

Siguen en el código: los títulos de las secciones internas, la comparación láser/convencional y la política de privacidad.

`public/images/` y `public/brand/` guardan las fotos de respaldo y los logos. `/llms.txt` se genera con el contenido vigente.

## SEO / GEO / AEO

- Metadatos y canonical por página, Open Graph, `sitemap.xml`, `robots.txt` (permite bots de IA).
- JSON-LD: Organization/MedicalOrganization, Dentist por sede (NAP, geo, horarios, servicios), Service, FAQPage, BreadcrumbList, Person.
- Redirecciones 301 desde las URLs del WordPress anterior (`next.config.ts`).
