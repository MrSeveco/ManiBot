import { nombreServicio, opcionesServicio, redactar, type ServicioId } from "./servicios";
import { sitio } from "./sitio";
import { validar, type Solicitud } from "./solicitud";

/** `enlace` agrega el botón de WhatsApp; si es un texto, ese es el mensaje que se envía. */
export type Mensaje = { de: "bot" | "cliente"; texto: string; enlace?: boolean | string };

/** El bot de ManiBot en la página. Contesta con respuestas aprobadas, sin inteligencia artificial, y toma solicitudes. */
type Campo = "servicio" | "negocio" | "detalle" | "nombre" | "whatsapp" | "autoriza";
export type EstadoAsistente = { campo: Campo | null; datos: Partial<Solicitud> };
export type RespuestaAsistente = { mensajes: Mensaje[]; estado: EstadoAsistente; opciones: string[]; enviar?: Solicitud };

export const ASISTENTE_INICIAL: EstadoAsistente = { campo: null, datos: {} };
export const menuAsistente = ["Pedir un servicio", "¿Qué hacen?", "¿Cuánto cuesta?", "Hablar con una persona"];

const plano = (s: string) => s.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").trim();

const preguntas: Record<Campo, string> = {
  servicio: "¿Qué necesitas?",
  negocio: "¿Qué tipo de negocio tienes?",
  detalle: "Cuéntame qué te gustaría automatizar o mejorar.",
  nombre: "¿Cómo te llamas?",
  whatsapp: "¿A qué número de WhatsApp te escribimos?",
  autoriza: "¿Autorizas a ManiBot a usar estos datos para contactarte? La política de datos está al final de la página.",
};
const orden: Campo[] = ["servicio", "negocio", "detalle", "nombre", "whatsapp", "autoriza"];
const opcionesDe = (c: Campo) =>
  c === "servicio" ? [...opcionesServicio.map((s) => s.nombre), "Cancelar"] : c === "autoriza" ? ["Sí, autorizo", "No"] : ["Cancelar"];

/** Se revisan en orden: la primera que coincide responde. */
const respuestas: [RegExp, string][] = [
  [/\b(dominio|hosting|alojamiento)\b/, "El dominio lo ponemos nosotros. También nos encargamos del diseño y de publicar la página."],
  [/\b(demora\w*|tardan?|tiempo|dias|cuando|entregan?|rapido)\b/, "Para un chatbot, la meta es tenerlo listo en 5 días hábiles desde que nos entregas tu información. En una página web, el tiempo se acuerda contigo."],
  [/\b(cuanto|precios?|cuesta\w*|vale\w*|costos?|cobran|tarifas?|mensualidad|cotiza\w*)\b/, "Depende de lo que necesites. Nos cuentas cómo trabajas hoy y te cotizamos antes de empezar. ¿Quieres pedir un servicio?"],
  [/\b(cancel\w*|permanencia|contrato|retir\w*)\b/, "El chatbot es mes a mes, sin permanencia. Para cancelarlo avisas con 15 días."],
  [/\b(datos|privacidad|segur\w*|informacion personal)\b/, "Los datos de tus clientes son de tu negocio. Si te retiras, te los entregamos y los borramos en 30 días."],
  [/\b(mi numero|mismo numero|conservar)\b/, "Depende de cómo uses hoy tu número. Lo revisamos antes de instalar para que no pierdas conversaciones."],
  [/\b(donde|ubicad\w*|ubicacion|quedan|ciudad|manizales|direccion)\b/, "Somos de Manizales, Colombia. De ahí viene el «Mani» de nuestro nombre."],
  [/\b(paginas?|web|sitio|tienda en linea|internet)\b/, "Hacemos páginas web rápidas y listas para el celular. Nos encargamos del diseño, el dominio y la publicación, y lo que lleva lo definimos contigo."],
  [/\b(chatbots?|bots?|whatsapp|asistente|responde\w*)\b/, "Nuestro chatbot atiende el WhatsApp de tu negocio: responde preguntas, muestra precios y recibe pedidos, citas o cotizaciones."],
  [/\b(otra|otro|diferente|automatiz\w*|facturas?|inventario|informes?|excel|correos?)\b/, "Si buscas otra automatización, cuéntanos la idea y la analizamos contigo. Toca «Pedir un servicio» y elige «Otra automatización»."],
  [/\b(negocios?|empresas?|sirve\w*|sector|tipo)\b/, "Trabajamos con micro, pequeñas y medianas empresas de cualquier sector. Lo revisamos contigo antes de cobrarte."],
  [/\b(que hacen|servicios?|ofrecen|que es|quienes son|ayudan?|hacen)\b/, "Ayudamos a micro, pequeñas y medianas empresas a crecer con tecnología. Hacemos chatbots de WhatsApp y páginas web, y si buscas otra automatización, la analizamos."],
  [/\bgracias\b/, "¡Con gusto! Aquí estoy si necesitas algo más."],
  [/\b(hola|buenas|buenos)\b/, "¡Hola! ¿En qué te ayudo?"],
];

const pide = /\b(pedir|contratar|solicit\w*|me interesa|quiero|necesito|comprar)\b/;

/** Con `porCorreo` pide nombre, número y autorización; sin él, deja el mensaje listo para WhatsApp. */
export function asistir(estado: EstadoAsistente, entrada: string, porCorreo = sitio.avisosPorCorreo): RespuestaAsistente {
  const texto = plano(entrada);
  const cerrar = (...mensajes: Mensaje[]): RespuestaAsistente => ({ mensajes, estado: ASISTENTE_INICIAL, opciones: menuAsistente });
  const preguntar = (campo: Campo, datos: Partial<Solicitud>, aviso = ""): RespuestaAsistente => ({
    mensajes: [{ de: "bot", texto: aviso || preguntas[campo] }], estado: { campo, datos }, opciones: opcionesDe(campo),
  });

  const { campo } = estado;
  if (campo) {
    if (/^cancelar/.test(texto) || (campo === "autoriza" && /^no\b/.test(texto)))
      return cerrar({ de: "bot", texto: "Listo, no envié nada. ¿Te ayudo con algo más?" });
    const datos = { ...estado.datos };
    if (campo === "servicio") {
      const hallado = opcionesServicio.find((s) => plano(s.nombre) === texto)?.id ?? adivinar(texto);
      if (!hallado) return preguntar("servicio", datos, "Elige una de estas opciones. Si es algo distinto, toca «Otra automatización».");
      datos.servicio = hallado;
    } else if (campo === "autoriza") {
      if (!/^(si|autorizo|claro|acepto)\b/.test(texto)) return preguntar("autoriza", datos, "Para enviarla necesito un sí o un no. ¿Autorizas que te contactemos?");
      const r = validar({ ...datos, autoriza: true, origen: "bot" });
      if ("error" in r) return cerrar({ de: "bot", texto: `${r.error} Empecemos de nuevo cuando quieras.` });
      return { mensajes: [], estado: ASISTENTE_INICIAL, opciones: menuAsistente, enviar: r.solicitud };
    } else {
      datos[campo] = entrada.trim();
      if (campo === "whatsapp") {
        const r = validar({ ...datos, autoriza: true });
        if ("error" in r) return preguntar("whatsapp", estado.datos, "Ese número no parece completo. Escríbelo con sus 10 dígitos.");
        const s = r.solicitud;
        return preguntar("autoriza", datos, `Este es el resumen:\n• ${nombreServicio(s.servicio)}\n• ${s.negocio}\n• ${s.detalle}\n• ${s.nombre}\n• +${s.whatsapp}\n\n${preguntas.autoriza}`);
      }
    }
    if (campo === "detalle" && !porCorreo)
      return cerrar({
        de: "bot",
        texto: "Listo. Envíanos tu solicitud por WhatsApp: el mensaje ya está escrito.",
        enlace: redactar(datos.servicio!, datos.negocio!, datos.detalle),
      });
    return preguntar(orden[orden.indexOf(campo) + 1], datos);
  }

  if (/\b(persona|asesora?|humano|hablar con|contacto|telefono)\b/.test(texto))
    return cerrar({ de: "bot", texto: "Claro. Escríbenos por WhatsApp y te contesta una persona del equipo.", enlace: true });
  const pregunta = /[?¿]/.test(entrada);
  if (pide.test(texto) && !pregunta) {
    const servicio = adivinar(texto);
    return servicio ? preguntar("negocio", { servicio }) : preguntar("servicio", {});
  }
  const r = respuestas.find(([re]) => re.test(texto));
  if (r) return cerrar({ de: "bot", texto: r[1] });
  return cerrar({ de: "bot", texto: "Eso no lo tengo confirmado y prefiero no inventar. Por WhatsApp te contesta una persona del equipo.", enlace: true });
}

function adivinar(texto: string): ServicioId | undefined {
  const bot = /\b(chatbots?|bots?|whatsapp)\b/.test(texto), web = /\b(paginas?|web|sitio)\b/.test(texto);
  if (bot && web) return "ambos";
  if (bot) return "chatbot";
  if (web) return "web";
  return /\b(otra|otro|automatiz\w*)\b/.test(texto) ? "otra" : undefined;
}
