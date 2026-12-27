/** Solicitud de servicio. La usan la página, el bot y la función que envía el correo; por eso no importa nada con `@/`. */
import { nombreServicio, opcionesServicio, type ServicioId } from "./servicios";

export type Solicitud = {
  servicio: ServicioId;
  negocio: string;
  detalle: string;
  nombre: string;
  whatsapp: string;
  autoriza: boolean;
  origen: "formulario" | "bot";
};

const LIMITES = { negocio: 80, detalle: 1500, nombre: 80 } as const;

/** Deja un número de celular colombiano o internacional, solo con dígitos. Vacío si no parece un número. */
export function limpiarNumero(texto: string) {
  const n = texto.replace(/[\s().+-]/g, "");
  if (/^3\d{9}$/.test(n)) return `57${n}`;
  return /^[1-9]\d{9,14}$/.test(n) ? n : "";
}

const texto = (v: unknown, max: number) =>
  // Sin caracteres de control, salvo el salto de línea.
  typeof v === "string" ? v.replace(/[^\P{Cc}\n]/gu, " ").trim().slice(0, max) : "";

export function validar(datos: unknown): { solicitud: Solicitud } | { error: string } {
  const d = (typeof datos === "object" && datos !== null ? datos : {}) as Record<string, unknown>;
  const servicio = opcionesServicio.find((s) => s.id === d.servicio)?.id;
  if (!servicio) return { error: "Elige qué necesitas." };
  const s: Solicitud = {
    servicio,
    negocio: texto(d.negocio, LIMITES.negocio),
    detalle: texto(d.detalle, LIMITES.detalle),
    nombre: texto(d.nombre, LIMITES.nombre),
    whatsapp: limpiarNumero(texto(d.whatsapp, 40)),
    autoriza: d.autoriza === true,
    origen: d.origen === "bot" ? "bot" : "formulario",
  };
  if (!s.negocio) return { error: "Escribe qué tipo de negocio tienes." };
  if (servicio === "otra" && !s.detalle) return { error: "Cuéntanos qué quieres automatizar." };
  if (!s.nombre) return { error: "Escribe tu nombre." };
  if (!s.whatsapp) return { error: "Revisa tu número de WhatsApp. Deben ser 10 dígitos." };
  if (!s.autoriza) return { error: "Necesitamos tu autorización para poder contactarte." };
  return { solicitud: s };
}

export function correo(s: Solicitud) {
  const linea = (v: string) => v.replace(/\s+/g, " ");
  return {
    asunto: `Nueva solicitud: ${nombreServicio(s.servicio)}, ${linea(s.negocio)}`,
    texto: [
      `Servicio: ${nombreServicio(s.servicio)}`,
      `Negocio: ${linea(s.negocio)}`,
      `Nombre: ${linea(s.nombre)}`,
      `WhatsApp: +${s.whatsapp}`,
      `Escribirle: https://wa.me/${s.whatsapp}`,
      "",
      "Lo que contó:",
      s.detalle || "No agregó detalles.",
      "",
      `Llegó por: ${s.origen === "bot" ? "el bot de la página" : "el formulario de la página"}`,
      "Autorizó que ManiBot lo contacte y use sus datos según la política de datos.",
    ].join("\n"),
  };
}

/** Devuelve true solo si el correo salió. Quien llama ofrece WhatsApp cuando es false. */
export async function enviarSolicitud(s: Solicitud): Promise<boolean> {
  try {
    const r = await fetch("/api/solicitud", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(s),
      signal: AbortSignal.timeout(15000),
    });
    return r.ok && ((await r.json()) as { enviado?: boolean }).enviado === true;
  } catch {
    return false;
  }
}
