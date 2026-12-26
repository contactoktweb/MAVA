import "server-only";
import { apiVersion, dataset, projectId } from "@/sanity/env";

/*
 * Formularios recibidos en la web → panel /admin → Formularios.
 *
 * El dataset es público, así que cada documento lleva un punto en el _id ("formulario.…"):
 * Sanity solo entrega esos documentos a quien haya iniciado sesión o use un token.
 */
const token = () => process.env.SANITY_API_WRITE_TOKEN;

/** Con el token configurado en Vercel los formularios se guardan; sin él, el botón abre WhatsApp. */
export const formsEnabled = () => Boolean(token());

export type FormSubmission = {
  nombre: string;
  telefono: string;
  correo?: string;
  sede: string;
  servicio: string;
  horario?: string;
  mensaje?: string;
};

export async function saveForm(data: FormSubmission) {
  const res = await fetch(`https://${projectId}.api.sanity.io/v${apiVersion}/data/mutate/${dataset}`, {
    method: "POST",
    headers: { Authorization: `Bearer ${token()}`, "Content-Type": "application/json" },
    signal: AbortSignal.timeout(10_000),
    body: JSON.stringify({
      mutations: [
        {
          create: {
            _id: `formulario.${crypto.randomUUID()}`,
            _type: "formulario",
            ...data,
            autorizoDatos: true,
            fecha: new Date().toISOString(),
            estado: "nuevo",
          },
        },
      ],
    }),
  });
  if (!res.ok) throw new Error(`Sanity respondió ${res.status} al guardar el formulario`);
}
