/** Lo que ofrece ManiBot hoy. `pedido` completa la frase «quiero…» del mensaje de contacto. */
export const servicios = [
  {
    id: "chatbot", nombre: "Chatbot de WhatsApp", pedido: "un chatbot de WhatsApp",
    texto: "Un asistente que responde a tus clientes, muestra precios y recibe pedidos, citas o cotizaciones. Si hace falta, le pasa la conversación a tu equipo.",
    accion: "Quiero un chatbot",
  },
  {
    id: "web", nombre: "Página web", pedido: "una página web",
    texto: "Una página profesional y llamativa, que lleva a tus clientes a querer comprar. Nos encargamos del diseño, el dominio y la publicación.",
    accion: "Quiero una página web",
  },
] as const;

export type ServicioId = (typeof servicios)[number]["id"] | "ambos" | "otra";

export const opcionesServicio: { id: ServicioId; nombre: string; pedido: string }[] = [
  ...servicios,
  { id: "ambos", nombre: "Chatbot y página web", pedido: "un chatbot de WhatsApp y una página web" },
  { id: "otra", nombre: "Otra automatización", pedido: "otra automatización" },
];

export const nombreServicio = (id: ServicioId) => opcionesServicio.find((s) => s.id === id)!.nombre;

export function redactar(servicio: ServicioId, tipo: string, detalle = "") {
  const pedido = opcionesServicio.find((s) => s.id === servicio)!.pedido;
  const negocio = tipo.trim() ? `para mi negocio: ${tipo.trim().toLowerCase()}.` : "para mi negocio.";
  const extra = detalle.trim() ? ` Lo que quiero solucionar es: ${detalle.trim()}` : "";
  return `Hola, ManiBot. Estoy interesado en ${pedido} ${negocio}${extra}`;
}
