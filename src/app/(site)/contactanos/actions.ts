"use server";

import type { SedeId } from "@/data/site";
import { getContent } from "@/lib/content";

export type ContactState =
  | { status: "idle" }
  | { status: "ok" }
  | { status: "error"; message: string; fields?: Record<string, string> };

const clean = (v: FormDataEntryValue | null, max = 500) =>
  String(v ?? "")
    .replace(/[\u0000-\u001f\u007f]/g, " ")
    .trim()
    .slice(0, max);

const escapeHtml = (s: string) =>
  s.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]!);

/**
 * Envía la solicitud de contacto por correo con Resend.
 * Requiere en Vercel: RESEND_API_KEY y CONTACT_FROM_EMAIL (remitente de un dominio verificado en Resend).
 * Opcional: CONTACT_TO_EMAIL para recibir todo en un único buzón en lugar del correo de cada sede.
 */
export async function sendContact(_prev: ContactState, formData: FormData): Promise<ContactState> {
  // Campo trampa para bots: si viene lleno, fingimos éxito.
  if (clean(formData.get("empresa"))) return { status: "ok" };

  const nombre = clean(formData.get("nombre"), 120);
  const telefono = clean(formData.get("telefono"), 40);
  const email = clean(formData.get("email"), 160);
  const sedeId = clean(formData.get("sede"), 20) as SedeId;
  const servicioSlug = clean(formData.get("servicio"), 80);
  const horario = clean(formData.get("horario"), 40);
  const mensaje = clean(formData.get("mensaje"), 2000);
  const acepta = formData.get("acepta") === "on";

  const fields: Record<string, string> = {};
  if (nombre.length < 2) fields.nombre = "Escribe tu nombre.";
  if (telefono.replace(/\D/g, "").length < 7) fields.telefono = "Escribe un teléfono válido.";
  if (email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) fields.email = "Revisa el correo.";
  if (sedeId !== "norte" && sedeId !== "chapinero") fields.sede = "Elige una sede.";
  if (!acepta) fields.acepta = "Debes autorizar el tratamiento de datos.";
  if (Object.keys(fields).length) return { status: "error", message: "Revisa los campos marcados.", fields };

  const apiKey = process.env.RESEND_API_KEY;
  const from = process.env.CONTACT_FROM_EMAIL;
  if (!apiKey || !from) {
    return { status: "error", message: "El envío por correo no está configurado. Escríbenos por WhatsApp." };
  }

  const { sedes, services } = await getContent();
  const sede = sedes.find((s) => s.id === sedeId)!;
  const servicio = services.find((s) => s.slug === servicioSlug)?.name ?? "Valoración general";
  const to = process.env.CONTACT_TO_EMAIL || sede.email;

  const rows: [string, string][] = [
    ["Nombre", nombre],
    ["Teléfono / WhatsApp", telefono],
    ["Correo", email || "—"],
    ["Sede", sede.shortName],
    ["Tratamiento de interés", servicio],
    ["Horario preferido", horario || "—"],
    ["Mensaje", mensaje || "—"],
  ];

  const html = `<div style="font-family:Arial,sans-serif;color:#0a0a0b">
    <h2 style="margin:0 0 16px">Nueva solicitud de valoración · ${escapeHtml(sede.shortName)}</h2>
    <table cellpadding="8" style="border-collapse:collapse">${rows
      .map(([k, v]) => `<tr><td style="color:#8b8780;vertical-align:top">${k}</td><td style="white-space:pre-line">${escapeHtml(v)}</td></tr>`)
      .join("")}</table>
    <p style="color:#8b8780;font-size:12px;margin-top:24px">Enviado desde el formulario de mavatecnologiadental.com. El paciente autorizó el tratamiento de sus datos (Ley 1581 de 2012).</p>
  </div>`;

  try {
    const res = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: { Authorization: `Bearer ${apiKey}`, "Content-Type": "application/json" },
      body: JSON.stringify({
        from,
        to: [to],
        reply_to: email || undefined,
        subject: `Solicitud de valoración — ${nombre} (${sede.shortName})`,
        html,
        text: rows.map(([k, v]) => `${k}: ${v}`).join("\n"),
      }),
    });
    if (!res.ok) throw new Error(`Resend ${res.status}`);
    return { status: "ok" };
  } catch {
    return { status: "error", message: "No pudimos enviar tu solicitud. Inténtalo de nuevo o escríbenos por WhatsApp." };
  }
}
