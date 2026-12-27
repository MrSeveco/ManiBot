import type { Negocio } from "./negocios";
import { pesos } from "./sitio";

/** `enlace` agrega el botón de WhatsApp; si es un texto, ese es el mensaje que se envía. */
export type Mensaje = { de: "bot" | "cliente" | "aviso"; texto: string; enlace?: boolean | string };
/** `paso` es la pregunta en curso; null cuando no hay una solicitud abierta. */
export type Estado = { paso: number | null; datos: string[] };
export type Respuesta = { mensajes: Mensaje[]; estado: Estado; opciones: string[] };

export const ESTADO_INICIAL: Estado = { paso: null, datos: [] };

const plano = (s: string) =>
  s.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").trim();

const RE = {
  cancelar: /^cancelar/,
  persona: /\b(persona|asesor|asesora|humano|urgen\w*|emergencia)\b/,
  solicitud: /\b(pedir|pedido|cita|turno|cotiza\w*|apartar|reserv\w*|agendar|visita|comprar|cupo)\b/,
  catalogo: /\b(menu|carta|precios?|cuanto|vale\w*|cuesta\w*|servicios?|productos?|cursos?|inmuebles?|tienen)\b/,
  horario: /\b(horarios?|hora|abren|abierto|cierran|atienden)\b/,
  ubicacion: /\b(donde|direccion|ubicacion|ubicados|quedan|queda|envios?|domicilios?)\b/,
  gracias: /\bgracias\b/,
  saludo: /\b(hola|buenas|buenos)\b/,
};

export const listaCatalogo = (n: Negocio) =>
  n.catalogo.map((c) => `${c.nombre}: ${pesos(c.precio)}`).join("\n");

export const opcionesMenu = (n: Negocio) => [
  n.verCatalogo,
  n.solicitud.boton,
  "Horario",
  "Hablar con una persona",
];

const buscarProducto = (n: Negocio, texto: string) => {
  const palabras = new Set(texto.split(/\W+/));
  return n.catalogo.find((c) =>
    plano(c.nombre).split(/\W+/).some((w) => w.length > 3 && (palabras.has(w) || palabras.has(w + "s"))),
  );
};

/** Función pura: recibe el estado y el mensaje, devuelve la respuesta y el estado nuevo. */
export function responder(n: Negocio, estado: Estado, entrada: string): Respuesta {
  const texto = plano(entrada);
  const cerrar = (...mensajes: Mensaje[]): Respuesta => ({
    mensajes,
    estado: ESTADO_INICIAL,
    opciones: opcionesMenu(n),
  });
  const decir = (t: string) => cerrar({ de: "bot", texto: t });

  if (RE.persona.test(texto)) {
    return cerrar(
      { de: "bot", texto: "Claro, ya le aviso al equipo. Desde aquí te contesta una persona." },
      { de: "aviso", texto: "El bot se detiene y al negocio le llega un aviso" },
    );
  }

  if (estado.paso !== null) {
    if (RE.cancelar.test(texto)) return decir("Listo, no registré nada. ¿Te ayudo con algo más?");
    const datos = [...estado.datos, entrada.trim()];
    const paso = estado.paso + 1;
    if (paso < n.solicitud.preguntas.length) {
      return {
        mensajes: [{ de: "bot", texto: n.solicitud.preguntas[paso] }],
        estado: { paso, datos },
        opciones: ["Cancelar"],
      };
    }
    const resumen = datos.map((d) => `• ${d}`).join("\n");
    return cerrar(
      { de: "bot", texto: `Este es el resumen:\n${resumen}\n\nYa lo pasé al equipo. Te confirman por aquí.` },
      { de: "aviso", texto: `Llega al panel: ${n.solicitud.nombre} por confirmar` },
    );
  }

  if (texto === plano(n.verCatalogo)) return decir(listaCatalogo(n));
  if (texto === plano(n.solicitud.boton) || RE.solicitud.test(texto)) {
    return {
      mensajes: [{ de: "bot", texto: n.solicitud.preguntas[0] }],
      estado: { paso: 0, datos: [] },
      opciones: ["Cancelar"],
    };
  }
  const producto = buscarProducto(n, texto);
  if (producto) return decir(`${producto.nombre} cuesta ${pesos(producto.precio)}. ¿Quieres seguir?`);
  if (RE.horario.test(texto)) return decir(n.horario);
  if (RE.ubicacion.test(texto)) return decir(n.ubicacion);
  if (RE.catalogo.test(texto)) return decir(listaCatalogo(n));
  if (RE.gracias.test(texto)) return decir("¡Con gusto! Aquí estoy si necesitas algo más.");
  if (RE.saludo.test(texto)) return decir("¡Hola! ¿En qué te ayudo?");
  return decir("Eso no lo tengo confirmado y prefiero no inventar. ¿Te paso con una persona?");
}
