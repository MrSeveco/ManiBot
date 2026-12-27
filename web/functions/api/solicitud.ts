/**
 * Función de Cloudflare Pages: recibe una solicitud de la página y la envía por correo con Resend.
 * Los valores se guardan como secretos en Cloudflare, nunca en el código:
 *   RESEND_API_KEY    clave de Resend
 *   CORREO_ALERTAS    a quién le llegan los avisos; varios se separan con coma
 *   CORREO_REMITENTE  opcional, cuando haya dominio propio
 */
import { correo, validar } from "../../src/lib/solicitud";

type Entorno = { RESEND_API_KEY?: string; CORREO_ALERTAS?: string; CORREO_REMITENTE?: string };

const responder = (estado: number, cuerpo: object) =>
  new Response(JSON.stringify(cuerpo), {
    status: estado,
    headers: { "Content-Type": "application/json; charset=utf-8", "Cache-Control": "no-store" },
  });

export async function onRequestPost({ request, env }: { request: Request; env: Entorno }) {
  const origen = request.headers.get("Origin");
  if (origen !== new URL(request.url).origin) return responder(403, { error: "Origen no permitido." });

  const cuerpo = await request.text();
  if (cuerpo.length > 8000) return responder(413, { error: "El mensaje es muy largo." });
  let datos: unknown;
  try {
    datos = JSON.parse(cuerpo);
  } catch {
    return responder(400, { error: "Solicitud no válida." });
  }

  const r = validar(datos);
  if ("error" in r) return responder(400, r);

  const para = (env.CORREO_ALERTAS ?? "").split(",").map((c) => c.trim()).filter(Boolean);
  if (!env.RESEND_API_KEY || !para.length) return responder(503, { error: "Los avisos por correo no están activos." });

  const { asunto, texto } = correo(r.solicitud);
  try {
    const envio = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: { Authorization: `Bearer ${env.RESEND_API_KEY}`, "Content-Type": "application/json" },
      body: JSON.stringify({ from: env.CORREO_REMITENTE || "ManiBot <onboarding@resend.dev>", to: para, subject: asunto, text: texto }),
    });
    if (envio.ok) return responder(200, { enviado: true });
    // Solo el código: los datos de la persona no van al registro.
    console.error("Resend respondió", envio.status);
  } catch {
    console.error("No se pudo conectar con Resend");
  }
  return responder(502, { error: "No se pudo enviar el correo." });
}
