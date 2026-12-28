import { cacheLife } from "next/cache";
import Link from "next/link";
import { mapsLink, whatsappLink } from "@/data/site";
import { getContent } from "@/lib/content";
import { LogoFull, IconPin, IconClock, IconPhone, IconMail, IconHeart } from "./ui";

/** Año del copyright. Se recalcula solo cada hora. */
async function currentYear() {
  "use cache";
  cacheLife("hours");
  return new Date().getFullYear();
}

export async function Footer() {
  const [{ brand, sedes, services, sections }, year] = await Promise.all([getContent(), currentYear()]);
  return (
    <footer className="bg-ink text-paper">
      <div className="container-x grid gap-14 py-20 lg:grid-cols-[1.1fr_2fr]">
        <div>
          <LogoFull className="h-36 w-auto" />
          <p className="mt-8 max-w-xs text-sm leading-relaxed text-paper/60">
            {sections.pie.intro}
          </p>
        </div>

        <div className="grid gap-12 sm:grid-cols-2 lg:grid-cols-3">
          {sedes.map((s) => (
            <address key={s.id} className="not-italic">
              <h2 className="font-display text-xl">{s.shortName}</h2>
              <ul className="mt-5 space-y-3 text-sm text-paper/65">
                <li className="flex gap-3">
                  <IconPin className="mt-0.5 shrink-0" />
                  <a href={mapsLink(s)} target="_blank" rel="noopener" className="hover:text-paper">
                    {s.address.display}
                    <br />
                    {s.address.detail}, Bogotá
                  </a>
                </li>
                <li className="flex gap-3">
                  <IconClock className="mt-0.5 shrink-0" />
                  <span>
                    {s.hours.map((h) => (
                      <span key={h.label} className="block">
                        {h.label}: {h.opens.replace(":00", "")}–{h.closes.replace(":00", "")} h
                      </span>
                    ))}
                  </span>
                </li>
                <li className="flex gap-3">
                  <IconPhone className="mt-0.5 shrink-0" />
                  <a href={whatsappLink(s)} target="_blank" rel="noopener" className="hover:text-paper">
                    {s.phone.display}
                  </a>
                </li>
                <li className="flex gap-3">
                  <IconMail className="mt-0.5 shrink-0" />
                  <a href={`mailto:${s.email}`} className="min-w-0 break-words hover:text-paper">
                    {/* Si no cabe en una línea, se parte antes de la arroba. */}
                    {s.email.split("@")[0]}
                    <wbr />@{s.email.split("@")[1]}
                  </a>
                </li>
              </ul>
            </address>
          ))}

          <nav aria-label="Pie de página">
            <h2 className="font-display text-xl">Servicios</h2>
            <ul className="mt-5 grid gap-2 text-sm text-paper/65">
              {services.map((sv) => (
                <li key={sv.slug}>
                  <Link href={`/servicios/${sv.slug}`} className="hover:text-paper">
                    {sv.name}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        </div>
      </div>

      <div className="border-t border-paper/10">
        <div className="container-x flex flex-col gap-4 py-8 text-xs text-paper/45 sm:flex-row sm:items-center sm:justify-between">
          <div className="space-y-2">
            <p>
              © {year} {brand.name} · {brand.legalName} · NIT {brand.taxID}
            </p>
            <p>
              <a
                href="https://www.kytcode.lat"
                target="_blank"
                rel="noopener"
                className="inline-flex items-center gap-1.5 text-paper/80 underline-offset-4 hover:text-paper hover:underline"
              >
                Desarrollado por K&amp;T
                <IconHeart width={14} height={14} className="shrink-0 text-white" />
              </a>
            </p>
          </div>
          <ul className="flex flex-wrap gap-5">
            <li><Link href="/preguntas-frecuentes" className="hover:text-paper">Preguntas frecuentes</Link></li>
            <li><Link href="/politica-de-privacidad-y-datos" className="hover:text-paper">Política de privacidad y datos</Link></li>
            <li><Link href="/contactanos" className="hover:text-paper">Contacto</Link></li>
          </ul>
        </div>
      </div>
    </footer>
  );
}
