/**
 * Motor local inteligente para la demostración interactiva de la portada.
 * Mantiene una interfaz única `responder(estado, entrada)` para poder conectar
 * una IA real (p. ej. POST /api/demo) más adelante sin rehacer la interfaz.
 */
import { pesos } from "./sitio";

export type ModoDemoId = "pedidos" | "citas" | "cotizaciones";
export type RegistroTipo = "pedido" | "cita" | "cotizacion";
export type EstadoTicket = "en_curso" | "confirmado" | "humano";

export type ItemPedido = {
  id: string;
  nombre: string;
  precio: number;
  cantidad: number;
  nota?: string;
};

export type RegistroPanel = {
  id: string;
  tipo: RegistroTipo;
  estado: EstadoTicket;
  titulo: string;
  detalle: string;
  total?: number;
  hora: string;
};

export type MensajeDemo = {
  de: "bot" | "cliente" | "sistema";
  texto: string;
  audio?: { duracion: string; transcripcion: string };
};

export type ChipDemo = {
  etiqueta: string;
  texto: string;
  esAudio?: boolean;
  duracion?: string;
};

export type ProductoDemo = {
  id: string;
  nombre: string;
  precio: number;
  alias: string[];
  extra?: string;
};

export type ModoDemo = {
  id: ModoDemoId;
  etiqueta: string;
  negocio: string;
  rubro: string;
  saludo: string;
  catalogo: ProductoDemo[];
  chips: ChipDemo[];
  horarioTexto: string;
  ubicacionTexto: string;
};

export type EstadoDemo = {
  modo: ModoDemoId;
  botActivo: boolean;
  paso: "libre" | "direccion" | "confirmar_cita" | "cotiz_nombre";
  carrito: ItemPedido[];
  direccion?: string;
  citaBorrador: { servicio?: string; precio?: number; dia?: string; hora?: string; nombre?: string };
  cotizBorrador: { items: ItemPedido[]; libre?: string; zona?: string; nombre?: string };
  registros: RegistroPanel[];
  completado: boolean;
};

export type RespuestaDemo = {
  mensajes: MensajeDemo[];
  estado: EstadoDemo;
  opciones: string[];
  /** Se dispara cuando cambia el panel del dueño (útil para el punto de notificación en móvil). */
  eventoPanel?: "actualizado" | "confirmado" | "humano";
};

export const modosDemo: ModoDemo[] = [
  {
    id: "pedidos",
    etiqueta: "Pedidos",
    negocio: "La Fonda del Centro",
    rubro: "Restaurante o tienda",
    saludo:
      "¡Hola! Soy el asistente automático de La Fonda del Centro. Pide lo que necesites en un solo mensaje (con cantidades o cambios) y mira cómo llega al panel en vivo.",
    catalogo: [
      { id: "bandeja", nombre: "Bandeja paisa", precio: 28000, alias: ["bandeja paisa", "bandeja", "bandejas", "paisa", "paisas"] },
      { id: "combo", nombre: "Combo clásico", precio: 26000, alias: ["combo clasico", "combo", "combos"] },
      { id: "hamburguesa", nombre: "Hamburguesa artesanal", precio: 22000, alias: ["hamburguesa artesanal", "hamburguesa", "hamburguesas", "burger", "burgers", "burguer"] },
      { id: "limonada", nombre: "Limonada de coco", precio: 9000, alias: ["limonada de coco", "limonada", "limonadas", "jugo", "jugos", "bebida", "bebidas"] },
    ],
    chips: [
      { etiqueta: "Mensaje difícil", texto: "hola mandame 2 combos pero uno sin gaseosa cuanto me sale" },
      { etiqueta: "Nota de voz 0:06", texto: "Buenas, quiero 1 bandeja paisa sin chicharrón y 2 limonadas de coco para el Cable", esAudio: true, duracion: "0:06" },
      { etiqueta: "¿Aceptan criptomonedas?", texto: "¿Aceptan criptomonedas?" },
      { etiqueta: "Ver el menú", texto: "Ver el menú" },
    ],
    horarioTexto: "Abrimos todos los días de 11:00 a. m. a 9:00 p. m.",
    ubicacionTexto: "Estamos en el centro de Manizales y llevamos domicilios a toda la ciudad.",
  },
  {
    id: "citas",
    etiqueta: "Citas",
    negocio: "Barbería El Cable",
    rubro: "Barbería, spa o taller",
    saludo:
      "¡Hola! Soy el asistente automático de Barbería El Cable. Escríbeme el servicio y el día que prefieres, y te lo agendo de una.",
    catalogo: [
      { id: "combo_cb", nombre: "Corte y barba", precio: 38000, extra: "45 min", alias: ["corte y barba", "corte con barba", "completo", "paquete"] },
      { id: "corte", nombre: "Corte clásico", precio: 25000, extra: "30 min", alias: ["corte clasico", "corte", "cortar", "motilada", "motilar", "fade", "cabello", "pelo"] },
      { id: "barba", nombre: "Arreglo de barba", precio: 18000, extra: "20 min", alias: ["arreglo de barba", "barba", "afeitada", "afeitar", "perfilar"] },
      { id: "cejas", nombre: "Diseño de cejas", precio: 12000, extra: "15 min", alias: ["diseno de cejas", "cejas", "ceja"] },
    ],
    chips: [
      { etiqueta: "Mensaje real", texto: "parce tiene espacio mañana a las 4 pa corte y barba?" },
      { etiqueta: "Nota de voz 0:05", texto: "Hola, me agendas un corte hoy a las 5 de la tarde a nombre de Mateo", esAudio: true, duracion: "0:05" },
      { etiqueta: "¿Aceptan criptomonedas?", texto: "¿Aceptan criptomonedas?" },
      { etiqueta: "Ver servicios", texto: "Ver servicios" },
    ],
    horarioTexto: "Atendemos de martes a domingo, de 9:00 a. m. a 7:00 p. m.",
    ubicacionTexto: "Estamos cerca de la estación del cable en Manizales.",
  },
  {
    id: "cotizaciones",
    etiqueta: "Cotizaciones",
    negocio: "Ferretería La Montaña",
    rubro: "Ferretería o servicios",
    saludo:
      "¡Hola! Soy el asistente automático de Ferretería La Montaña. Dime qué materiales necesitas y en qué barrio entregas para armarte la cotización.",
    catalogo: [
      { id: "cemento", nombre: "Bulto de cemento 50 kg", precio: 34000, alias: ["bultos de cemento", "bulto de cemento", "cemento", "cementos"] },
      { id: "pintura", nombre: "Galón de pintura", precio: 62000, alias: ["galones de pintura", "galon de pintura", "pintura", "pinturas", "vinilo"] },
      { id: "taladro", nombre: "Taladro percutor", precio: 189000, alias: ["taladro percutor", "taladro", "taladros"] },
      { id: "arena", nombre: "Bulto de arena", precio: 14000, alias: ["bultos de arena", "bulto de arena", "arena", "arenas"] },
    ],
    chips: [
      { etiqueta: "Cotizar varios ítems", texto: "necesito 10 bultos de cemento y 2 galones de pintura para Chipre" },
      { etiqueta: "Nota de voz 0:07", texto: "Buenas, me cotiza 5 bultos de arena y un taladro percutor para entregar en Palermo", esAudio: true, duracion: "0:07" },
      { etiqueta: "¿Envían a otro país?", texto: "¿Hacen envíos a otro país?" },
      { etiqueta: "Ver referencias", texto: "Ver referencias" },
    ],
    horarioTexto: "Abrimos de lunes a sábado, de 7:00 a. m. a 6:00 p. m.",
    ubicacionTexto: "Tenemos bodega en Manizales y entregas a domicilio en la ciudad.",
  },
];

export const obtenerModo = (id: ModoDemoId): ModoDemo =>
  modosDemo.find((m) => m.id === id) ?? modosDemo[0];

export function crearEstadoInicial(modo: ModoDemoId): EstadoDemo {
  return {
    modo,
    botActivo: true,
    paso: "libre",
    carrito: [],
    citaBorrador: {},
    cotizBorrador: { items: [] },
    registros: [],
    completado: false,
  };
}

export const opcionesIniciales = (modo: ModoDemo): string[] => {
  if (modo.id === "pedidos") return ["Ver el menú", "Horario", "Confirmar pedido", "Hablar con una persona"];
  if (modo.id === "citas") return ["Ver servicios", "Horario", "Hablar con una persona"];
  return ["Ver referencias", "Horario", "Hablar con una persona"];
};

const plano = (s: string) =>
  s.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/\s+/g, " ").trim();

const NUMEROS_PALABRA: Record<string, number> = {
  un: 1, una: 1, uno: 1, dos: 2, tres: 3, cuatro: 4, cinco: 5,
  seis: 6, siete: 7, ocho: 8, nueve: 9, diez: 10, doce: 12, quince: 15, veinte: 20,
};

const RE = {
  humano: /\b(persona|asesor\w*|humano|queja\w*|reclamo\w*|urgen\w*|emergencia|hablar con|alguien real)\b/,
  desconocido: /\b(cripto\w*|bitcoin|btc|eth|ethereum|dolar\w*|euro\w*|otro pais|exterior|internacional\w*|marte|wifi|fiado|credito|prestamo|rifa)\b/,
  cancelar: /^(cancelar|vaciar|borrar todo|empezar de nuevo)\b/,
  confirmar: /\b(confirmar|confirmo|listo|eso es todo|asi esta bien|pedir|enviar pedido|lo llevo|agendalo|agendarla)\b/,
  horario: /\b(horario\w*|a que hora|abren|abierto|cierran|atienden|dias atienden)\b/,
  ubicacion: /\b(donde|direccion|ubicacion|ubicados|quedan|domicilio\w*|envios?|llevan)\b/,
  catalogo: /\b(ver el menu|ver menu|menu|carta|ver servicios|ver referencias|referencias|productos?|catalogo|lista de precios)\b/,
  precioSolo: /\b(cuanto vale|cuanto cuesta|precio de|precios de|a como)\b/,
  gracias: /\bgracias\b/,
  saludo: /^(hola|buenas|buenos|hey|que tal|parce|saludos)\b/,
};

const escapar = (s: string) => s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");

function formatoCatalogo(modo: ModoDemo) {
  return modo.catalogo
    .map((p) => `• ${p.nombre}: ${pesos(p.precio)}${p.extra ? ` (${p.extra})` : ""}`)
    .join("\n");
}

function sumarItems(items: ItemPedido[]) {
  return items.reduce((acc, i) => acc + i.precio * i.cantidad, 0);
}

function extraerCantidad(prefijo: string): number {
  const limpio = prefijo.trim().split(/\s+/).slice(-4);
  for (let i = limpio.length - 1; i >= 0; i--) {
    const token = limpio[i].replace(/[^a-z0-9]/g, "");
    if (/^\d{1,2}$/.test(token)) return Math.max(1, Math.min(50, Number(token)));
    if (NUMEROS_PALABRA[token]) return NUMEROS_PALABRA[token];
  }
  return 1;
}

/** Extrae notas tipo «sin gaseosa», «sin chicharrón», «extra queso» y las separa del texto para no confundirlas con productos. */
function extraerNotas(textoPlano: string): { limpio: string; notas: string[] } {
  const notas: string[] = [];
  const regexNota = /\b(?:(?:un[oa]?|el|la)\s+)?(sin|extra)\s+([a-z]+)(?:\s+(?:de|en|el|la))?(?:\s+([a-z]+))?\b/g;
  const parada = new Set(["y", "cuanto", "para", "pa", "con", "pero", "me", "te", "lo", "el", "la", "a", "en", "por", "porfa", "dime", "sale", "vale", "cuesta", "quiero", "mandame"]);
  const limpio = textoPlano.replace(regexNota, (match, prep: string, p1: string, p2?: string) => {
    const textoNota = p2 && !parada.has(p2) ? `${prep} ${p1} ${p2}` : `${prep} ${p1}`;
    const prefix = match.startsWith("un") ? match.replace(new RegExp(`\\s+${prep}.*$`), "") + " " : "";
    notas.push(`${prefix}${textoNota}`.trim());
    return " ";
  });
  return { limpio, notas };
}

function extraerItems(modo: ModoDemo, entrada: string): ItemPedido[] {
  const { limpio, notas } = extraerNotas(plano(entrada));
  const encontrados: { inicio: number; fin: number; prod: ProductoDemo; cantidad: number }[] = [];
  const ocupados: [number, number][] = [];

  // Ordenar por longitud de alias para que «corte y barba» tenga prioridad sobre «corte».
  const pares = modo.catalogo
    .flatMap((prod) => prod.alias.map((alias) => ({ prod, alias })))
    .sort((a, b) => b.alias.length - a.alias.length);

  for (const { prod, alias } of pares) {
    const re = new RegExp(`\\b${escapar(alias)}\\b`, "g");
    let m: RegExpExecArray | null;
    while ((m = re.exec(limpio)) !== null) {
      const inicio = m.index;
      const fin = inicio + m[0].length;
      if (ocupados.some(([a, b]) => inicio < b && fin > a)) continue;
      if (encontrados.some((e) => e.prod.id === prod.id)) continue;
      ocupados.push([inicio, fin]);
      const inicioClausula = Math.max(0, limpio.lastIndexOf(",", inicio), limpio.lastIndexOf(" y ", inicio));
      const prefijo = limpio.slice(inicioClausula, inicio);
      encontrados.push({ inicio, fin, prod, cantidad: extraerCantidad(prefijo) });
      break;
    }
  }

  encontrados.sort((a, b) => a.inicio - b.inicio);
  return encontrados.map((e, idx) => ({
    id: e.prod.id,
    nombre: e.prod.nombre,
    precio: e.prod.precio,
    cantidad: e.cantidad,
    nota: idx === 0 && notas.length ? notas.join(", ") : undefined,
  }));
}

function fusionarItems(actual: ItemPedido[], nuevos: ItemPedido[]): ItemPedido[] {
  const mapa = new Map(actual.map((i) => [i.id, { ...i }]));
  for (const n of nuevos) {
    const previo = mapa.get(n.id);
    if (previo) {
      previo.cantidad += n.cantidad;
      if (n.nota) previo.nota = previo.nota ? `${previo.nota}, ${n.nota}` : n.nota;
    } else {
      mapa.set(n.id, { ...n });
    }
  }
  return Array.from(mapa.values());
}

function extraerZona(entrada: string): string | undefined {
  const m = entrada.match(/\b(?:para|en|al|barrio|sector|dir\.?|direccion)\s+((?:el|la|los|las)\s+)?([A-Za-zÁÉÍÓÚáéíóúñÑ]+(?:\s+[A-Za-zÁÉÍÓÚáéíóúñÑ0-9#.-]+){0,2})/i);
  if (!m) return undefined;
  const candidato = `${m[1] ?? ""}${m[2]}`.trim().replace(/[?.!,]+$/, "");
  const p = plano(candidato);
  if (/^(hoy|manana|la tarde|la manana|el sabado|el domingo|el lunes|el martes|el miercoles|el jueves|el viernes|entregar|corte|barba|mi casa|domicilio|llevar)$/.test(p)) {
    return undefined;
  }
  if (/^(chipre|palermo|milan|centro|cable|el cable|estadio|la sultana|fatima|arboleda|palogrande|belen|san jorge|la enea|bosques)$/i.test(p) || /\d/.test(candidato) || /\b(barrio|sector)\b/i.test(m[0])) {
    return candidato.replace(/\s+(porfa|por favor|gracias)$/i, "").trim();
  }
  return undefined;
}

function extraerDia(textoPlano: string): string | undefined {
  if (/\bpasado manana\b/.test(textoPlano)) return "Pasado mañana";
  if (/\bmanana\b/.test(textoPlano)) return "Mañana";
  if (/\bhoy\b/.test(textoPlano)) return "Hoy";
  const dias = ["lunes", "martes", "miercoles", "jueves", "viernes", "sabado", "domingo"];
  const hallado = dias.find((d) => new RegExp(`\\b${d}\\b`).test(textoPlano));
  if (!hallado) return undefined;
  const etiquetas: Record<string, string> = {
    lunes: "Lunes", martes: "Martes", miercoles: "Miércoles", jueves: "Jueves",
    viernes: "Viernes", sabado: "Sábado", domingo: "Domingo",
  };
  return etiquetas[hallado];
}

function extraerHora(textoPlano: string): string | undefined {
  const m = textoPlano.match(/\b(?:a las?|sobre las?)\s*(\d{1,2})(?::(\d{2}))?\s*(a\.?\s*m\.?|p\.?\s*m\.?|de la manana|de la tarde|de la noche)?\b/)
    ?? textoPlano.match(/\b(\d{1,2})(?::(\d{2}))\s*(a\.?\s*m\.?|p\.?\s*m\.?)?\b/)
    ?? textoPlano.match(/\b(\d{1,2})\s*(am|pm|a\.m\.|p\.m\.)\b/);
  if (!m) return undefined;
  const h = Number(m[1]);
  if (h < 1 || h > 23) return undefined;
  const min = m[2] && m[2].length === 2 ? m[2] : "00";
  const suf = m[3] ?? "";
  if (/p|tarde|noche/.test(suf) || (h >= 1 && h <= 7 && !/a|manana/.test(suf))) {
    const hh = h > 12 ? h - 12 : h;
    return `${hh}:${min} p. m.`;
  }
  if (h > 12) return `${h - 12}:${min} p. m.`;
  return `${h}:${min} a. m.`;
}

function extraerNombre(entrada: string): string | undefined {
  const m = entrada.match(/\b(?:a nombre de|me llamo|soy|mi nombre es)\s+([A-Za-zÁÉÍÓÚáéíóúñÑ]+(?:\s+[A-Za-zÁÉÍÓÚáéíóúñÑ]+)?)/i);
  if (!m) return undefined;
  return m[1].replace(/\s+(porfa|por favor|gracias|para)$/i, "").trim();
}

function upsertRegistro(actuales: RegistroPanel[], nuevo: RegistroPanel): RegistroPanel[] {
  const idx = actuales.findIndex((r) => r.id === nuevo.id);
  if (idx === -1) return [nuevo, ...actuales];
  const copia = [...actuales];
  copia[idx] = nuevo;
  return copia;
}

function resumirItems(items: ItemPedido[]): string {
  return items.map((i) => `${i.cantidad}× ${i.nombre}${i.nota ? ` (${i.nota})` : ""}`).join("\n");
}

function escalar(estado: EstadoDemo, texto: string, hora: string): RespuestaDemo {
  const alerta: RegistroPanel = {
    id: `alerta-${estado.modo}`,
    tipo: estado.modo === "pedidos" ? "pedido" : estado.modo === "citas" ? "cita" : "cotizacion",
    estado: "humano",
    titulo: "Pide una persona",
    detalle: `Consulta sin confirmar: «${texto.slice(0, 90)}${texto.length > 90 ? "…" : ""}»`,
    hora,
  };
  return {
    mensajes: [
      { de: "bot", texto: "No tengo confirmado ese dato y prefiero no inventarlo. Ya le avisé al equipo y me detuve para que te responda una persona." },
      { de: "sistema", texto: "El bot se pausó · Alerta enviada al panel del dueño" },
    ],
    estado: { ...estado, botActivo: false, registros: upsertRegistro(estado.registros, alerta) },
    opciones: [],
    eventoPanel: "humano",
  };
}

export function reactivarBot(estado: EstadoDemo): RespuestaDemo {
  const modo = obtenerModo(estado.modo);
  const registros = estado.registros.map((r) =>
    r.estado === "humano" ? { ...r, estado: "confirmado" as const, titulo: "Atendido por el equipo" } : r,
  );
  return {
    mensajes: [{ de: "sistema", texto: "Equipo devolvió la conversación al asistente automático" }],
    estado: { ...estado, botActivo: true, registros },
    opciones: opcionesIniciales(modo),
    eventoPanel: "actualizado",
  };
}

/** Función pura principal: procesa un mensaje dentro del modo activo y actualiza el panel en vivo. */
export function responderDemo(estado: EstadoDemo, entrada: string, hora = "Ahora"): RespuestaDemo {
  const modo = obtenerModo(estado.modo);
  const limpio = entrada.trim();
  const t = plano(limpio);

  if (!estado.botActivo) {
    return {
      mensajes: [{ de: "sistema", texto: "El asistente está en pausa porque tomó la conversación una persona. Pulsa «Reactivar IA» en el panel." }],
      estado,
      opciones: [],
    };
  }

  if (RE.cancelar.test(t)) {
    const reiniciado = crearEstadoInicial(estado.modo);
    return {
      mensajes: [{ de: "bot", texto: "Listo, limpié esta conversación. ¿En qué te ayudo ahora?" }],
      estado: reiniciado,
      opciones: opcionesIniciales(modo),
      eventoPanel: "actualizado",
    };
  }

  if (/\bagregar algo mas\b/.test(t)) {
    return {
      mensajes: [{ de: "bot", texto: `Claro, ¿qué más te agrego?\n${formatoCatalogo(modo)}` }],
      estado: { ...estado, paso: "libre" },
      opciones: ["Confirmar pedido", "Ver el menú", "Cancelar"],
    };
  }

  if (RE.humano.test(t) || RE.desconocido.test(t)) {
    return escalar(estado, limpio, hora);
  }

  // --- FLUJO 1: PEDIDOS ---
  if (estado.modo === "pedidos") {
    if (estado.paso === "direccion" && !RE.catalogo.test(t) && !RE.horario.test(t)) {
      const total = sumarItems(estado.carrito);
      const reg: RegistroPanel = {
        id: "pedido-activo",
        tipo: "pedido",
        estado: "confirmado",
        titulo: `Pedido listo · ${limpio}`,
        detalle: resumirItems(estado.carrito),
        total,
        hora,
      };
      return {
        mensajes: [{
          de: "bot",
          texto: `¡Pedido confirmado!\n${resumirItems(estado.carrito)}\n\nTotal: ${pesos(total)}\nEntrega: ${limpio}\n\nYa quedó en el panel del negocio listo para preparar.`,
        }],
        estado: { ...estado, paso: "libre", direccion: limpio, completado: true, registros: upsertRegistro(estado.registros, reg) },
        opciones: ["Ver el menú", "Empezar de nuevo"],
        eventoPanel: "confirmado",
      };
    }

    const items = extraerItems(modo, limpio);
    const zona = extraerZona(limpio);
    if (items.length && !RE.precioSolo.test(t)) {
      const carrito = fusionarItems(estado.carrito, items);
      const total = sumarItems(carrito);
      const direccionFinal = zona ?? estado.direccion;
      const confirmado = Boolean(direccionFinal);
      const reg: RegistroPanel = {
        id: "pedido-activo",
        tipo: "pedido",
        estado: confirmado ? "confirmado" : "en_curso",
        titulo: confirmado ? `Pedido listo · ${direccionFinal}` : "Pedido en armado",
        detalle: resumirItems(carrito),
        total,
        hora,
      };
      const resumen = resumirItems(carrito);
      return {
        mensajes: [{
          de: "bot",
          texto: confirmado
            ? `¡Anotado y listo!\n${resumen}\n\nTotal: ${pesos(total)}\nEntrega: ${direccionFinal}\n\nYa lo envié al panel del dueño.`
            : `¡Entendido! Así va tu pedido:\n${resumen}\n\nTotal: ${pesos(total)}\n\n¿A qué dirección o barrio te lo enviamos? (O agrega algo más.)`,
        }],
        estado: {
          ...estado,
          carrito,
          direccion: direccionFinal,
          paso: confirmado ? "libre" : "direccion",
          completado: confirmado || estado.completado,
          registros: upsertRegistro(estado.registros, reg),
        },
        opciones: confirmado ? ["Agregar algo más", "Empezar de nuevo"] : ["Confirmar pedido", "Ver el menú", "Cancelar"],
        eventoPanel: confirmado ? "confirmado" : "actualizado",
      };
    }

    if (RE.confirmar.test(t)) {
      if (!estado.carrito.length) {
        return {
          mensajes: [{ de: "bot", texto: `Aún no tienes productos en el pedido. Esto tenemos hoy:\n${formatoCatalogo(modo)}` }],
          estado,
          opciones: ["Ver el menú", "Hablar con una persona"],
        };
      }
      return {
        mensajes: [{ de: "bot", texto: `Perfecto, tu total es ${pesos(sumarItems(estado.carrito))}. ¿A qué dirección o barrio lo llevamos?` }],
        estado: { ...estado, paso: "direccion" },
        opciones: ["Recoger en tienda", "Cancelar"],
      };
    }
  }

  // --- FLUJO 2: CITAS ---
  if (estado.modo === "citas") {
    if (estado.paso === "confirmar_cita" && !RE.catalogo.test(t) && !RE.horario.test(t)) {
      const nombre = extraerNombre(limpio) ?? limpio.slice(0, 40);
      const b = { ...estado.citaBorrador, nombre };
      const reg: RegistroPanel = {
        id: "cita-activa",
        tipo: "cita",
        estado: "confirmado",
        titulo: `Cita · ${nombre}`,
        detalle: `${b.servicio} — ${b.dia}, ${b.hora}`,
        total: b.precio,
        hora,
      };
      return {
        mensajes: [{
          de: "bot",
          texto: `¡Agendada, ${nombre}!\n• Servicio: ${b.servicio} (${pesos(b.precio ?? 0)})\n• Cuándo: ${b.dia}, ${b.hora}\n\nYa quedó registrada en el panel de la barbería.`,
        }],
        estado: { ...estado, citaBorrador: b, paso: "libre", completado: true, registros: upsertRegistro(estado.registros, reg) },
        opciones: ["Ver servicios", "Empezar de nuevo"],
        eventoPanel: "confirmado",
      };
    }

    const items = extraerItems(modo, limpio);
    const dia = extraerDia(t) ?? estado.citaBorrador.dia;
    const horaCita = extraerHora(t) ?? estado.citaBorrador.hora;
    const nombre = extraerNombre(limpio) ?? estado.citaBorrador.nombre;

    if (items.length || dia || horaCita) {
      const servicio = items[0]?.nombre ?? estado.citaBorrador.servicio;
      const precio = items[0]?.precio ?? estado.citaBorrador.precio;
      const borrador = { servicio, precio, dia, hora: horaCita, nombre };
      const listo = Boolean(servicio && dia && horaCita && nombre);
      const reg: RegistroPanel = {
        id: "cita-activa",
        tipo: "cita",
        estado: listo ? "confirmado" : "en_curso",
        titulo: listo ? `Cita · ${nombre}` : "Cita por confirmar",
        detalle: `${servicio ?? "Servicio por elegir"} — ${dia ?? "Día por definir"}${horaCita ? `, ${horaCita}` : ""}`,
        total: precio,
        hora,
      };
      if (listo) {
        return {
          mensajes: [{
            de: "bot",
            texto: `¡Listo, ${nombre}! Tenemos espacio y ya reservé:\n• ${servicio} (${pesos(precio ?? 0)})\n• ${dia} a las ${horaCita}\n\nLo ves confirmado en el panel del dueño.`,
          }],
          estado: { ...estado, citaBorrador: borrador, paso: "libre", completado: true, registros: upsertRegistro(estado.registros, reg) },
          opciones: ["Ver servicios", "Empezar de nuevo"],
          eventoPanel: "confirmado",
        };
      }
      const falta = !servicio
        ? "¿Qué servicio quieres agendar? (Corte, barba, corte y barba o cejas.)"
        : !dia || !horaCita
          ? `Para ${servicio}, ¿qué día y hora te sirven? Hoy hay espacio a las 3:00 p. m. y 5:00 p. m., o mañana a las 4:00 p. m.`
          : `Sí tenemos espacio ${dia.toLowerCase()} a las ${horaCita} para ${servicio} (${pesos(precio ?? 0)}). ¿A nombre de quién la reservo?`;
      return {
        mensajes: [{ de: "bot", texto: falta }],
        estado: { ...estado, citaBorrador: borrador, paso: servicio && dia && horaCita ? "confirmar_cita" : "libre", registros: upsertRegistro(estado.registros, reg) },
        opciones: servicio && dia && horaCita ? ["Cancelar"] : ["Mañana a las 4 p. m.", "Hoy a las 5 p. m.", "Cancelar"],
        eventoPanel: "actualizado",
      };
    }
  }

  // --- FLUJO 3: COTIZACIONES ---
  if (estado.modo === "cotizaciones") {
    if (estado.paso === "cotiz_nombre" && !RE.catalogo.test(t) && !RE.horario.test(t)) {
      const nombre = extraerNombre(limpio) ?? limpio.slice(0, 40);
      const b = { ...estado.cotizBorrador, nombre };
      const total = b.items.length ? sumarItems(b.items) : undefined;
      const detalle = [resumirItems(b.items), b.libre, b.zona ? `Entrega: ${b.zona}` : ""].filter(Boolean).join("\n");
      const reg: RegistroPanel = {
        id: "cotiz-activa",
        tipo: "cotizacion",
        estado: "confirmado",
        titulo: `Cotización · ${nombre}`,
        detalle,
        total,
        hora,
      };
      return {
        mensajes: [{
          de: "bot",
          texto: `¡Listo, ${nombre}! Dejé tu cotización registrada para el equipo${total ? ` (referencia: ${pesos(total)})` : ""}. Te confirmamos disponibilidad y despacho por aquí.`,
        }],
        estado: { ...estado, cotizBorrador: b, paso: "libre", completado: true, registros: upsertRegistro(estado.registros, reg) },
        opciones: ["Ver referencias", "Empezar de nuevo"],
        eventoPanel: "confirmado",
      };
    }

    const items = extraerItems(modo, limpio);
    const zona = extraerZona(limpio) ?? estado.cotizBorrador.zona;
    if (items.length && !RE.precioSolo.test(t)) {
      const todos = fusionarItems(estado.cotizBorrador.items, items);
      const total = sumarItems(todos);
      const reg: RegistroPanel = {
        id: "cotiz-activa",
        tipo: "cotizacion",
        estado: zona ? "confirmado" : "en_curso",
        titulo: zona ? `Cotización · ${zona}` : "Cotización en curso",
        detalle: [resumirItems(todos), zona ? `Entrega: ${zona}` : ""].filter(Boolean).join("\n"),
        total,
        hora,
      };
      return {
        mensajes: [{
          de: "bot",
          texto: zona
            ? `¡Perfecto! Esto suma ${pesos(total)} en precios de referencia:\n${resumirItems(todos)}\nEntrega: ${zona}\n\n¿A nombre de quién dejo la cotización?`
            : `¡Anotado! Referencia estimada: ${pesos(total)}:\n${resumirItems(todos)}\n\n¿En qué barrio sería la entrega o a nombre de quién la enviamos?`,
        }],
        estado: {
          ...estado,
          cotizBorrador: { items: todos, zona },
          paso: "cotiz_nombre",
          completado: Boolean(zona),
          registros: upsertRegistro(estado.registros, reg),
        },
        opciones: ["Cancelar"],
        eventoPanel: zona ? "confirmado" : "actualizado",
      };
    }
  }

  // --- RESPUESTAS GENERALES ---
  if (RE.precioSolo.test(t)) {
    const items = extraerItems(modo, limpio);
    if (items.length) {
      return {
        mensajes: [{ de: "bot", texto: `${items.map((i) => `${i.nombre}: ${pesos(i.precio)}`).join("\n")}. ¿Quieres que te lo agregue?` }],
        estado,
        opciones: opcionesIniciales(modo),
      };
    }
  }
  if (RE.catalogo.test(t)) {
    return {
      mensajes: [{ de: "bot", texto: `Esto manejamos hoy (precios de ejemplo):\n${formatoCatalogo(modo)}` }],
      estado,
      opciones: opcionesIniciales(modo),
    };
  }
  if (RE.horario.test(t)) {
    return { mensajes: [{ de: "bot", texto: modo.horarioTexto }], estado, opciones: opcionesIniciales(modo) };
  }
  if (RE.ubicacion.test(t)) {
    return { mensajes: [{ de: "bot", texto: modo.ubicacionTexto }], estado, opciones: opcionesIniciales(modo) };
  }
  if (RE.gracias.test(t)) {
    return { mensajes: [{ de: "bot", texto: "¡Con gusto! Si necesitas algo más, aquí estoy." }], estado, opciones: opcionesIniciales(modo) };
  }
  if (RE.saludo.test(t)) {
    return { mensajes: [{ de: "bot", texto: `¡Hola! Soy el asistente de ${modo.negocio}. Puedes probar escribiendo un mensaje real o tocando una de las opciones rápidas.` }], estado, opciones: opcionesIniciales(modo) };
  }

  // En cotizaciones, un pedido libre que no coincide con el catálogo se guarda sin inventar precios.
  if (estado.modo === "cotizaciones" && limpio.length >= 6) {
    const reg: RegistroPanel = {
      id: "cotiz-activa",
      tipo: "cotizacion",
      estado: "en_curso",
      titulo: "Cotización personalizada",
      detalle: limpio,
      hora,
    };
    return {
      mensajes: [{
        de: "bot",
        texto: "Esos ítems no tienen precio automático en el catálogo, así que no lo invento. Ya los pasé al panel para un asesor. ¿A nombre de quién va la cotización?",
      }],
      estado: {
        ...estado,
        cotizBorrador: { ...estado.cotizBorrador, libre: limpio },
        paso: "cotiz_nombre",
        registros: upsertRegistro(estado.registros, reg),
      },
      opciones: ["Cancelar"],
      eventoPanel: "actualizado",
    };
  }

  return escalar(estado, limpio, hora);
}
