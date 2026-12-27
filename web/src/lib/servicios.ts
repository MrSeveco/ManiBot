/** Lo que ofrece ManiBot. `pedido` completa la frase «quiero…» del mensaje de contacto. */
export const servicios = [
  { id: "chatbot", nombre: "Chatbots de WhatsApp", texto: "Responden preguntas, muestran precios y reciben pedidos. Si hace falta, le pasan la conversación a tu equipo.", pedido: "un chatbot de WhatsApp" },
  { id: "web", nombre: "Páginas web", texto: "Una página rápida que explica lo que haces, se ve bien en el celular y lleva a tus clientes a WhatsApp.", pedido: "una página web" },
  { id: "agenda", nombre: "Citas y recordatorios", texto: "Tus clientes piden su cita, tú la confirmas y el sistema les recuerda el día y la hora.", pedido: "automatizar citas y recordatorios" },
  { id: "documentos", nombre: "Cotizaciones y documentos", texto: "Cotizaciones, órdenes y contratos que se llenan con los datos del cliente. Tú los revisas antes de enviarlos.", pedido: "automatizar cotizaciones y documentos" },
  { id: "clientes", nombre: "Seguimiento de clientes", texto: "Cada interesado queda registrado, con el paso que sigue y un aviso para que nadie se quede sin respuesta.", pedido: "organizar el seguimiento de mis clientes" },
  { id: "conexiones", nombre: "Tareas e informes automáticos", texto: "Conectamos tus hojas de cálculo, correos y formularios para que no copies datos a mano.", pedido: "automatizar tareas e informes" },
] as const;

export type ServicioId = (typeof servicios)[number]["id"] | "asesoria";

export function redactar(servicio: ServicioId, tipo: string) {
  const negocio = tipo === "Otro" ? "Tengo un negocio" : `Tengo este tipo de negocio: ${tipo.toLowerCase()},`;
  const pedido = servicios.find((s) => s.id === servicio)?.pedido ?? "saber qué puedo automatizar";
  return `Hola, ManiBot. ${negocio} y quiero ${pedido}.`;
}
