import { grupos, masNegocios } from "./mas-negocios";

/** Cada negocio es solo configuración: el motor (`motor.ts`) es el mismo para todos. */
export type Negocio = {
  id: string;
  grupo: string;
  /** Otras palabras con las que alguien lo buscaría. */
  tambien?: string;
  tipo: string;
  nombre: string;
  resumen: string;
  horario: string;
  ubicacion: string;
  verCatalogo: string;
  catalogo: { nombre: string; precio: number }[];
  solicitud: { boton: string; nombre: string; preguntas: string[] };
};

const principales: Negocio[] = [
  {
    id: "restaurante",
    grupo: "Comida y bebida",
    tambien: "almuerzos corrientazo menu ejecutivo comida",
    tipo: "Restaurante",
    nombre: "La Fonda del Centro",
    resumen: "Muestra el menú y toma el pedido con la dirección",
    horario: "Abrimos todos los días de 11:00 a. m. a 9:00 p. m.",
    ubicacion: "Estamos en el centro y también llevamos a domicilio.",
    verCatalogo: "Ver el menú",
    catalogo: [
      { nombre: "Bandeja paisa", precio: 28000 },
      { nombre: "Ajiaco", precio: 24000 },
      { nombre: "Hamburguesa", precio: 21000 },
    ],
    solicitud: {
      boton: "Hacer un pedido",
      nombre: "pedido",
      preguntas: [
        "¿Qué quieres pedir y cuántos?",
        "¿A qué dirección lo llevamos?",
        "¿Pagas en efectivo o por transferencia?",
      ],
    },
  },
  {
    id: "barberia",
    grupo: "Belleza y bienestar",
    tambien: "salon de belleza estilista corte cabello barbero",
    tipo: "Peluquería o barbería",
    nombre: "Barbería El Cable",
    resumen: "Informa servicios y recibe solicitudes de cita",
    horario: "Atendemos de martes a domingo, de 9:00 a. m. a 7:00 p. m.",
    ubicacion: "Estamos cerca de la estación del cable.",
    verCatalogo: "Ver servicios",
    catalogo: [
      { nombre: "Corte", precio: 25000 },
      { nombre: "Barba", precio: 18000 },
      { nombre: "Corte y barba", precio: 38000 },
    ],
    solicitud: {
      boton: "Pedir una cita",
      nombre: "cita",
      preguntas: [
        "¿Qué servicio quieres?",
        "¿Qué día y a qué hora te queda bien?",
        "¿A nombre de quién?",
      ],
    },
  },
  {
    id: "ropa",
    grupo: "Tiendas",
    tambien: "boutique almacen moda",
    tipo: "Tienda de ropa",
    nombre: "Tienda Nevado",
    resumen: "Muestra productos y aparta la talla",
    horario: "Abrimos de lunes a sábado, de 10:00 a. m. a 8:00 p. m.",
    ubicacion: "Estamos en la carrera principal. También hacemos envíos.",
    verCatalogo: "Ver productos",
    catalogo: [
      { nombre: "Chaqueta impermeable", precio: 149000 },
      { nombre: "Jean clásico", precio: 95000 },
      { nombre: "Camiseta", precio: 39000 },
    ],
    solicitud: {
      boton: "Apartar una prenda",
      nombre: "apartado",
      preguntas: [
        "¿Qué prenda y qué talla quieres?",
        "¿La recoges o te la enviamos?",
        "¿A nombre de quién?",
      ],
    },
  },
  {
    id: "ferreteria",
    grupo: "Construcción y hogar",
    tambien: "materiales construccion herramientas deposito",
    tipo: "Ferretería",
    nombre: "Ferretería La Montaña",
    resumen: "Recibe la lista de materiales y arma la cotización",
    horario: "Abrimos de lunes a sábado, de 7:00 a. m. a 6:00 p. m.",
    ubicacion: "Tenemos bodega y entrega en la ciudad.",
    verCatalogo: "Ver productos",
    catalogo: [
      { nombre: "Cemento de 50 kg", precio: 34000 },
      { nombre: "Galón de pintura", precio: 62000 },
      { nombre: "Taladro", precio: 189000 },
    ],
    solicitud: {
      boton: "Pedir una cotización",
      nombre: "cotización",
      preguntas: [
        "Escribe los materiales y las cantidades.",
        "¿En qué barrio se entregan?",
        "¿A nombre de quién va la cotización?",
      ],
    },
  },
  {
    id: "taller",
    grupo: "Vehículos y transporte",
    tambien: "mecanico mecanica motocicletas automotriz",
    tipo: "Taller de motos o carros",
    nombre: "Taller Ruta 50",
    resumen: "Pregunta qué le pasa al vehículo y pide turno",
    horario: "Atendemos de lunes a viernes, de 8:00 a. m. a 5:30 p. m.",
    ubicacion: "Estamos sobre la avenida, con parqueadero.",
    verCatalogo: "Ver servicios",
    catalogo: [
      { nombre: "Cambio de aceite", precio: 55000 },
      { nombre: "Revisión de frenos", precio: 40000 },
      { nombre: "Sincronización", precio: 120000 },
    ],
    solicitud: {
      boton: "Pedir un turno",
      nombre: "turno",
      preguntas: [
        "¿Qué vehículo es?",
        "¿Qué servicio necesita o qué le pasa?",
        "¿Qué día lo puedes traer?",
      ],
    },
  },
  {
    id: "veterinaria",
    grupo: "Mascotas y campo",
    tambien: "animales perros gatos clinica veterinaria",
    tipo: "Veterinaria",
    nombre: "Veterinaria Huellas",
    resumen: "Informa servicios y pasa las urgencias a una persona",
    horario: "Atendemos de lunes a sábado, de 8:00 a. m. a 7:00 p. m.",
    ubicacion: "Estamos frente al parque.",
    verCatalogo: "Ver servicios",
    catalogo: [
      { nombre: "Consulta", precio: 60000 },
      { nombre: "Baño pequeño", precio: 45000 },
      { nombre: "Vacuna", precio: 50000 },
    ],
    solicitud: {
      boton: "Pedir una cita",
      nombre: "cita",
      preguntas: [
        "¿Cómo se llama tu mascota y qué es?",
        "¿Qué servicio necesita?",
        "¿Qué día te queda bien?",
      ],
    },
  },
  {
    id: "inmobiliaria",
    grupo: "Servicios profesionales",
    tambien: "arriendos apartamentos casas finca raiz bienes raices",
    tipo: "Inmobiliaria",
    nombre: "Inmobiliaria Mirador",
    resumen: "Filtra lo que buscan y agenda la visita",
    horario: "Atendemos de lunes a viernes, de 8:00 a. m. a 6:00 p. m.",
    ubicacion: "Nuestra oficina queda en el centro.",
    verCatalogo: "Ver inmuebles",
    catalogo: [
      { nombre: "Apartaestudio en arriendo", precio: 950000 },
      { nombre: "Apartamento de 2 habitaciones en arriendo", precio: 1450000 },
    ],
    solicitud: {
      boton: "Agendar una visita",
      nombre: "visita",
      preguntas: [
        "¿Qué inmueble quieres conocer?",
        "¿Qué día y a qué hora puedes?",
        "¿A nombre de quién?",
      ],
    },
  },
  {
    id: "academia",
    grupo: "Educación",
    tambien: "cursos instituto escuela clases",
    tipo: "Academia o colegio",
    nombre: "Academia Cumbre",
    resumen: "Explica cursos y guarda los datos del interesado",
    horario: "La secretaría atiende de lunes a viernes, de 8:00 a. m. a 5:00 p. m.",
    ubicacion: "Tenemos sede en la ciudad y clases en línea.",
    verCatalogo: "Ver cursos",
    catalogo: [
      { nombre: "Inglés, mes", precio: 180000 },
      { nombre: "Guitarra, mes", precio: 140000 },
      { nombre: "Sistemas, mes", precio: 160000 },
    ],
    solicitud: {
      boton: "Reservar un cupo",
      nombre: "reserva",
      preguntas: [
        "¿Qué curso te interesa?",
        "¿Prefieres entre semana o el sábado?",
        "¿A nombre de quién?",
      ],
    },
  },
];

export const negocios: Negocio[] = [...principales, ...masNegocios]
  .sort((a, b) => grupos.indexOf(a.grupo) - grupos.indexOf(b.grupo));

const plano = (s: string) => s.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").trim();
const palabras = (s: string) => plano(s).split(/[^a-z0-9]+/).filter(Boolean);
/** Sin la «s» o «es» final, para que «zapaterías» encuentre «zapatería». */
const raiz = (p: string) => (p.length > 4 ? p.replace(/(es|s)$/, "") : p);
const vacias = new Set(["de", "la", "el", "los", "las", "y", "o", "un", "una", "para", "mi", "en", "negocio"]);

/** Busca por nombre, grupo y sinónimos, sin importar tildes ni orden. Primero lo que empieza igual. */
export function buscarNegocios(texto: string): Negocio[] {
  const claves = palabras(texto).filter((p) => !vacias.has(p)).map(raiz);
  if (!claves.length) return negocios;
  const puntos = (n: Negocio) => {
    const tipo = palabras(n.tipo);
    const resto = palabras(`${n.tambien ?? ""} ${n.grupo}`);
    let total = 0;
    for (const c of claves) {
      if (tipo[0].startsWith(c)) total += 3;
      else if (tipo.some((p) => p.startsWith(c))) total += 2;
      else if (resto.some((p) => p.startsWith(c))) total += 1;
      else return 0;
    }
    return total;
  };
  return negocios
    .map((n) => [n, puntos(n)] as const)
    .filter(([, p]) => p > 0)
    .sort((a, b) => b[1] - a[1])
    .map(([n]) => n);
}

export const mismoTipo = (n: Negocio, texto: string) => plano(n.tipo) === plano(texto);

/** Para quien no encuentra el suyo: un negocio de muestra con el nombre que escribió. */
export function otroNegocio(texto: string): Negocio {
  const tipo = texto.trim().slice(0, 60);
  return {
    id: `otro-${plano(tipo)}`,
    grupo: "Otro",
    tipo,
    nombre: "tu negocio",
    resumen: "Se arma con las mismas piezas",
    horario: "Aquí va tu horario. Por ejemplo, de lunes a sábado, de 8:00 a. m. a 6:00 p. m.",
    ubicacion: "Aquí va tu dirección, o las zonas donde atiendes.",
    verCatalogo: "Ver servicios",
    catalogo: [
      { nombre: "Opción básica", precio: 50000 },
      { nombre: "Opción completa", precio: 90000 },
    ],
    solicitud: { boton: "Hacer una solicitud", nombre: "solicitud", preguntas: ["¿Qué necesitas?", "¿Para qué día?", "¿A nombre de quién?"] },
  };
}
