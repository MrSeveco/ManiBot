/** Todo lo que cambia sin tocar el diseño: contacto, precios y datos legales. */

export const sitio = {
  nombre: "ManiBot",
  eslogan: "Lleva cada mensaje a tu destino",
  descripcion:
    "Chatbots de WhatsApp, páginas web y automatización con inteligencia artificial para micro, pequeñas y medianas empresas. Desde Manizales, crecemos juntos con tecnología.",
  /** Dirección final, por ejemplo "https://midominio.co". Vacío hasta comprar el dominio. */
  url: "",
  /** Con indicativo y sin signos: 57 + los 10 dígitos. Vacío hasta definir el número. */
  whatsapp: "573044738080",
  /**
   * En false, el formulario y el bot envían la solicitud por WhatsApp y no piden datos personales.
   * Pasa a true cuando los secretos del correo estén en Cloudflare (ver README) y la política de datos esté completa.
   */
  avisosPorCorreo: false as boolean,
  redes: [
    ["Instagram", "https://www.instagram.com/manibot_/"],
    ["Facebook", "https://www.facebook.com/profile.php?id=61597586385644"],
    ["TikTok", "https://www.tiktok.com/@manibotautomatizacion"],
    ["Threads", "https://www.threads.com/@manibot_"],
  ],
};

/** Plan del chatbot; los demás servicios se cotizan. Uno solo por ahora. Mientras `definidos` sea false, la página no muestra ninguna cifra. */
export const plan = {
  nombre: "Plan Chatbot",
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
