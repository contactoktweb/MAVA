"use server";

import * as local from "@/data/site";
import { getContent } from "@/lib/content";
import { formsEnabled, saveForm } from "@/lib/forms";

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
 * Recibe el formulario de contacto: lo guarda en /admin → Formularios (SANITY_API_WRITE_TOKEN).
 * Si además existen RESEND_API_KEY y CONTACT_FROM_EMAIL, avisa por correo a la sede elegida.
 */
export async function sendContact(_prev: ContactState, formData: FormData): Promise<ContactState> {
  // Campo trampa para bots: si viene lleno, fingimos éxito.
  if (clean(formData.get("empresa"))) return { status: "ok" };

  const nombre = clean(formData.get("nombre"), 120);
  const telefono = clean(formData.get("telefono"), 40);
  const email = clean(formData.get("email"), 160);
  const sedeId = clean(formData.get("sede"), 20) as local.SedeId;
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

  if (!formsEnabled()) return { status: "error", message: "El formulario no está disponible por ahora." };

  // Solo hace falta para el nombre del tratamiento y el correo de la sede: si falla, no debe frenar el envío.
  const { sedes, services } = await getContent().catch(() => local);
  const sede = sedes.find((s) => s.id === sedeId)!;
  const servicio = services.find((s) => s.slug === servicioSlug)?.name ?? "Valoración general";

  try {
    await saveForm({
      nombre,
      telefono,
      correo: email || undefined,
      sede: sedeId,
      servicio,
      horario: horario || undefined,
      mensaje: mensaje || undefined,
    });
  } catch (error) {
    console.error(error);
    return { status: "error", message: "No pudimos enviar tu solicitud. Inténtalo de nuevo." };
  }

  // El aviso por correo es un extra: si falla, el formulario ya quedó guardado.
  await notifyByEmail(sede.email, sede.shortName, [
    ["Nombre", nombre],
    ["Teléfono / WhatsApp", telefono],
    ["Correo", email || "—"],
    ["Tratamiento de interés", servicio],
    ["Horario preferido", horario || "—"],
    ["Mensaje", mensaje || "—"],
  ], email).catch((error) => console.error(error));
  return { status: "ok" };
}

async function notifyByEmail(to: string, sede: string, rows: [string, string][], replyTo: string) {
  const apiKey = process.env.RESEND_API_KEY;
  const from = process.env.CONTACT_FROM_EMAIL;
  if (!apiKey || !from) return;
  const cells = rows
    .map(([k, v]) => `<tr><td style="color:#8b8780;vertical-align:top">${k}</td><td>${escapeHtml(v)}</td></tr>`)
    .join("");
  const res = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: { Authorization: `Bearer ${apiKey}`, "Content-Type": "application/json" },
    signal: AbortSignal.timeout(8_000),
    body: JSON.stringify({
      from,
      to: [to],
      reply_to: replyTo || undefined,
      subject: `Solicitud de valoración: ${rows[0][1]} (${sede})`,
      html: `<div style="font-family:Arial,sans-serif;color:#0a0a0b"><h2 style="margin:0 0 16px">Nueva solicitud de valoración · ${escapeHtml(sede)}</h2><table cellpadding="8" style="border-collapse:collapse">${cells}</table></div>`,
      text: rows.map(([k, v]) => `${k}: ${v}`).join("\n"),
    }),
  });
  if (!res.ok) throw new Error(`Resend respondió ${res.status}`);
}
