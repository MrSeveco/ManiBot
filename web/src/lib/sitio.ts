/** Todo lo que cambia sin tocar el diseño: contacto, precios y datos legales. */

export const sitio = {
  nombre: "ManiBot",
  eslogan: "Lleva cada mensaje a tu destino",
  descripcion:
    "Chatbots de WhatsApp con inteligencia artificial para cualquier negocio, por suscripción mensual. Hecho en Manizales.",
  /** Dirección final, por ejemplo "https://midominio.co". Vacío hasta comprar el dominio. */
  url: "",
  /** Con indicativo y sin signos: 57 + los 10 dígitos. Vacío hasta definir el número. */
  whatsapp: "573044738080",
};

/** Un solo plan por ahora. Mientras `definidos` sea false, la página no muestra ninguna cifra. */
export const plan = {
  nombre: "Plan ManiBot",
  incluye: [
    "Respuestas a preguntas frecuentes",
    "Catálogo o menú con precios",
    "Pedidos, citas, cotizaciones o reservas",
    "Inteligencia artificial con la información de tu negocio",
    "Paso a una persona cuando hace falta",
    "Panel con 2 usuarios",
    "Instalación y configuración hechas por nosotros",
    "Soporte el mismo día hábil",
  ],
  /** Días de prueba gratis. En 0 no se anuncia ninguna prueba. */
  pruebaDias: 0,
  precio: {
    definidos: false,
    mes: 0,
    instalacion: 0,
    conversaciones: 0,
    nota: "Precio en pesos colombianos, más IVA.",
  },
};

/** Datos del responsable para la política de datos. `revisada` pasa a true cuando la apruebe un abogado. */
export const legal = {
  revisada: false,
  responsable: "",
  nit: "",
  direccion: "",
  correo: "",
  vigencia: "",
};

export const pesos = (n: number) => "$" + n.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ".");

export const enlaceWhatsApp = (numero: string, texto: string) =>
  `https://wa.me/${numero}?text=${encodeURIComponent(texto)}`;
