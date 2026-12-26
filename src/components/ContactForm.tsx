"use client";

import Link from "next/link";
import { startTransition, useActionState, useState, type FormEvent } from "react";
import { sendContact, type ContactState } from "@/app/(site)/contactanos/actions";
import { IconWhatsApp, IconArrow, IconCheck } from "./ui";

type SedeOption = { id: "norte" | "chapinero"; name: string; detail: string; whatsapp: string; laser: boolean };
type ServiceOption = { slug: string; name: string; sedes: SedeOption["id"][] };

const horarios = ["Mañana", "Tarde", "Sábado", "Cualquier horario"];

const field =
  "w-full rounded-2xl border border-ink/12 bg-white px-4 py-3.5 text-[0.95rem] text-ink outline-none transition-colors placeholder:text-stone/70 focus:border-ink/60";
const label = "mb-2 block text-xs font-medium uppercase tracking-[0.16em] text-graphite";

export function ContactForm({
  sedes,
  services,
  saveEnabled,
}: {
  sedes: SedeOption[];
  services: ServiceOption[];
  /** true: se guarda en el panel /admin. false: abre WhatsApp con los datos. */
  saveEnabled: boolean;
}) {
  const [state, formAction, pending] = useActionState<ContactState, FormData>(sendContact, { status: "idle" });
  const [sede, setSede] = useState<SedeOption["id"]>("norte");
  const [waHref, setWaHref] = useState("");
  const current = sedes.find((s) => s.id === sede)!;
  const available = services.filter((s) => s.sedes.includes(sede));
  const errors = state.status === "error" ? state.fields ?? {} : {};

  function whatsappHref(form: HTMLFormElement) {
    const d = new FormData(form);
    const servicio = services.find((s) => s.slug === d.get("servicio"))?.name ?? "Valoración general";
    const lines = [
      `Hola MAVA, quiero agendar una valoración en ${current.name}.`,
      `Nombre: ${d.get("nombre")}`,
      `Teléfono: ${d.get("telefono")}`,
      d.get("email") ? `Correo: ${d.get("email")}` : "",
      `Tratamiento de interés: ${servicio}`,
      d.get("horario") ? `Horario preferido: ${d.get("horario")}` : "",
      d.get("mensaje") ? `Mensaje: ${d.get("mensaje")}` : "",
    ].filter(Boolean);
    return `https://wa.me/${current.whatsapp}?text=${encodeURIComponent(lines.join("\n"))}`;
  }

  function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const href = whatsappHref(form);
    setWaHref(href);
    if (!saveEnabled) {
      window.open(href, "_blank", "noopener");
      return;
    }
    // Se llama a mano (y no con <form action>) para que React no borre lo escrito si algo falla.
    startTransition(() => formAction(new FormData(form)));
  }

  if (state.status === "ok") {
    return (
      <div className="flex min-h-[420px] flex-col items-start justify-center rounded-[28px] bg-ink p-10 text-paper">
        <span className="flex h-12 w-12 items-center justify-center rounded-full bg-laser/15 text-laser">
          <IconCheck width={22} height={22} />
        </span>
        <h3 className="mt-6 text-4xl">¡Gracias! Recibimos tu solicitud.</h3>
        <p className="mt-4 max-w-md text-paper/70">
          Te contactaremos pronto desde {current.name} para confirmar tu valoración. Si prefieres, también puedes escribirnos por WhatsApp.
        </p>
        <a href={waHref || `https://wa.me/${current.whatsapp}`} target="_blank" rel="noopener" className="btn-light mt-8">
          <IconWhatsApp /> Escribir por WhatsApp
        </a>
      </div>
    );
  }

  return (
    <form onSubmit={onSubmit} className="relative rounded-[28px] bg-bone p-6 sm:p-10">
      {/* Sede */}
      <fieldset>
        <legend className={label}>¿En qué sede quieres tu cita? *</legend>
        <div className="grid gap-3 sm:grid-cols-2">
          {sedes.map((s) => (
            <label
              key={s.id}
              className={`relative flex cursor-pointer flex-col rounded-2xl border p-4 transition-colors ${
                sede === s.id ? "border-ink bg-ink text-paper" : "border-ink/12 bg-white hover:border-ink/40"
              }`}
            >
              <input
                type="radio"
                name="sede"
                value={s.id}
                checked={sede === s.id}
                onChange={() => setSede(s.id)}
                className="sr-only"
              />
              <span className="flex items-center justify-between">
                <span className="font-display text-xl">{s.name}</span>
                {s.laser && (
                  <span className={`rounded-full px-2 py-0.5 text-[0.6rem] uppercase tracking-widest ${sede === s.id ? "bg-laser/15 text-laser" : "bg-ink text-laser"}`}>
                    Láser
                  </span>
                )}
              </span>
              <span className={`mt-1 text-xs ${sede === s.id ? "text-paper/65" : "text-stone"}`}>{s.detail}</span>
            </label>
          ))}
        </div>
      </fieldset>

      <div className="mt-6 grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="cf-nombre" className={label}>Nombre completo *</label>
          <input id="cf-nombre" name="nombre" required minLength={2} autoComplete="name" placeholder="Tu nombre" className={field} aria-invalid={!!errors.nombre} />
          {errors.nombre && <p className="mt-1.5 text-xs text-red-700">{errors.nombre}</p>}
        </div>
        <div>
          <label htmlFor="cf-telefono" className={label}>Celular / WhatsApp *</label>
          <input id="cf-telefono" name="telefono" type="tel" required inputMode="tel" autoComplete="tel" placeholder="300 000 0000" className={field} aria-invalid={!!errors.telefono} />
          {errors.telefono && <p className="mt-1.5 text-xs text-red-700">{errors.telefono}</p>}
        </div>
        <div>
          <label htmlFor="cf-email" className={label}>Correo electrónico</label>
          <input id="cf-email" name="email" type="email" autoComplete="email" placeholder="opcional" className={field} aria-invalid={!!errors.email} />
          {errors.email && <p className="mt-1.5 text-xs text-red-700">{errors.email}</p>}
        </div>
        <div>
          <label htmlFor="cf-servicio" className={label}>Tratamiento de interés</label>
          <select id="cf-servicio" name="servicio" defaultValue="" className={`${field} appearance-none`}>
            <option value="">Valoración general / no estoy seguro</option>
            {available.map((s) => (
              <option key={s.slug} value={s.slug}>
                {s.name}
              </option>
            ))}
          </select>
        </div>
      </div>

      <fieldset className="mt-6">
        <legend className={label}>Horario preferido</legend>
        <div className="flex flex-wrap gap-2">
          {horarios.map((h) => (
            <label key={h} className="cursor-pointer">
              <input type="radio" name="horario" value={h} className="peer sr-only" />
              <span className="inline-block rounded-full border border-ink/12 bg-white px-4 py-2 text-sm transition-colors peer-checked:border-ink peer-checked:bg-ink peer-checked:text-paper peer-focus-visible:ring-2 peer-focus-visible:ring-laser-deep">
                {h}
              </span>
            </label>
          ))}
        </div>
      </fieldset>

      <div className="mt-6">
        <label htmlFor="cf-mensaje" className={label}>Cuéntanos qué necesitas</label>
        <textarea id="cf-mensaje" name="mensaje" rows={4} maxLength={2000} placeholder="Por ejemplo: quiero blanquear mis dientes, tengo sensibilidad…" className={`${field} resize-y`} />
      </div>

      {/* Campo trampa anti-spam (oculto para personas) */}
      <div aria-hidden className="absolute -left-[9999px] h-0 w-0 overflow-hidden">
        <label htmlFor="cf-empresa">Empresa</label>
        <input id="cf-empresa" name="empresa" tabIndex={-1} autoComplete="off" />
      </div>

      <label className="mt-6 flex cursor-pointer items-start gap-3 text-sm text-graphite">
        <input type="checkbox" name="acepta" required className="mt-0.5 h-4 w-4 shrink-0 accent-ink" />
        <span>
          Autorizo a MAVA ODONTOLOGIA SAS a tratar mis datos para contactarme y agendar mi cita, según la{" "}
          <Link href="/politica-de-privacidad-y-datos" className="text-ink underline underline-offset-4">
            política de privacidad
          </Link>{" "}
          (Ley 1581 de 2012). *
        </span>
      </label>
      {errors.acepta && <p className="mt-1.5 text-xs text-red-700">{errors.acepta}</p>}

      {state.status === "error" && (
        <p role="alert" className="mt-6 rounded-2xl bg-red-50 px-4 py-3 text-sm text-red-800">
          {state.message}
          {!state.fields && waHref && (
            <a href={waHref} target="_blank" rel="noopener" className="ml-1 font-medium underline underline-offset-4">
              Enviar por WhatsApp
            </a>
          )}
        </p>
      )}

      <div className="mt-8 flex flex-wrap items-center gap-4">
        <button type="submit" disabled={pending} className="btn-dark group !py-3 !pl-6 !pr-3 disabled:opacity-60">
          {saveEnabled ? (pending ? "Enviando…" : "Enviar solicitud") : <><IconWhatsApp /> Enviar por WhatsApp</>}
          <span className="ml-1 flex h-8 w-8 items-center justify-center rounded-full bg-paper text-ink transition-transform group-hover:translate-x-0.5">
            <IconArrow width={15} height={15} />
          </span>
        </button>
        <p className="text-xs text-stone">
          {saveEnabled ? "Te respondemos en horario de atención." : `Se abrirá WhatsApp de ${current.name} con tus datos listos para enviar.`}
        </p>
      </div>
    </form>
  );
}
