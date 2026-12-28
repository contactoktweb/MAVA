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
- `scripts/seed-sanity.mts`: carga inicial. Se ejecuta en cada despliegue (`vercel.json`) y solo actúa si el panel está vacío; con `--reemplazar` pisa lo editado.
- La dirección de cada despliegue debe estar en los orígenes CORS del proyecto (con credenciales) para poder entrar a `/admin`.

### Formularios

Lo que llenan los pacientes en `/contactanos` se guarda en `/admin` → Formularios. Requiere en Vercel la variable `SANITY_API_WRITE_TOKEN` (token con permiso Editor, marcada como sensible). Sin ella, el botón abre WhatsApp con los datos. Con `RESEND_API_KEY` y `CONTACT_FROM_EMAIL` además avisa por correo a la sede.

El dataset es público: los formularios llevan un punto en el `_id` (`formulario.…`) para que Sanity no los entregue sin iniciar sesión. No cambiar ese prefijo.

El token nunca va en el código: el repositorio es público.

`public/images/` y `public/brand/` guardan las fotos de respaldo y los logos. `/llms.txt` se genera con el contenido vigente.

## SEO / GEO / AEO

- Metadatos y canonical por página, Open Graph, `sitemap.xml`, `robots.txt` (permite bots de IA).
- JSON-LD: Organization/MedicalOrganization, Dentist por sede (NAP, geo, horarios, servicios), Service, FAQPage, BreadcrumbList, Person.
- Redirecciones 301 desde las URLs del WordPress anterior (`next.config.ts`).
