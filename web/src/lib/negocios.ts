/** Cada negocio es solo configuración: el motor (`motor.ts`) es el mismo para todos. */
export type Negocio = {
  id: string;
  tipo: string;
  nombre: string;
  resumen: string;
  horario: string;
  ubicacion: string;
  verCatalogo: string;
  catalogo: { nombre: string; precio: number }[];
  solicitud: { boton: string; nombre: string; preguntas: string[] };
};

export const negocios: Negocio[] = [
  {
    id: "restaurante",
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
