import type { Negocio } from "./negocios";

export const grupos = [
  "Comida y bebida", "Tiendas", "Belleza y bienestar", "Construcción y hogar", "Vehículos y transporte",
  "Turismo y eventos", "Servicios profesionales", "Educación", "Mascotas y campo", "Industria y distribución",
];

type Modo = Pick<Negocio, "resumen" | "horario" | "ubicacion" | "verCatalogo" | "solicitud">;

const semana = "Atendemos de lunes a sábado, de 8:00 a. m. a 6:00 p. m.";
const modos = {
  menu: {
    resumen: "Muestra el menú y toma el pedido", horario: "Abrimos todos los días, de 8:00 a. m. a 9:00 p. m.",
    ubicacion: "Estamos en el centro y también llevamos a domicilio.", verCatalogo: "Ver el menú",
    solicitud: { boton: "Hacer un pedido", nombre: "pedido", preguntas: ["¿Qué quieres pedir y cuántos?", "¿Lo recoges o te lo llevamos? Si es a domicilio, dinos la dirección.", "¿A nombre de quién?"] },
  },
  tienda: {
    resumen: "Muestra productos y toma el pedido", horario: "Abrimos de lunes a sábado, de 9:00 a. m. a 7:00 p. m.",
    ubicacion: "Estamos en el centro y también hacemos envíos.", verCatalogo: "Ver productos",
    solicitud: { boton: "Hacer un pedido", nombre: "pedido", preguntas: ["¿Qué producto quieres y cuántos?", "¿Lo recoges o te lo enviamos?", "¿A nombre de quién?"] },
  },
  cita: {
    resumen: "Informa servicios y recibe solicitudes de cita", horario: "Atendemos de martes a sábado, de 9:00 a. m. a 7:00 p. m.",
    ubicacion: "Estamos cerca del parque principal.", verCatalogo: "Ver servicios",
    solicitud: { boton: "Pedir una cita", nombre: "cita", preguntas: ["¿Qué servicio quieres?", "¿Qué día y a qué hora te queda bien?", "¿A nombre de quién?"] },
  },
  visita: {
    resumen: "Pregunta qué se necesita y agenda la visita", horario: semana,
    ubicacion: "Vamos hasta donde nos necesites, dentro de la ciudad.", verCatalogo: "Ver servicios",
    solicitud: { boton: "Pedir una visita", nombre: "visita", preguntas: ["¿Qué trabajo necesitas?", "¿En qué dirección es?", "¿Qué día te queda bien?"] },
  },
  cotizacion: {
    resumen: "Recoge los datos y prepara la cotización", horario: "Atendemos de lunes a viernes, de 8:00 a. m. a 5:30 p. m.",
    ubicacion: "Nuestra oficina queda en el centro y también atendemos en línea.", verCatalogo: "Ver servicios",
    solicitud: { boton: "Pedir una cotización", nombre: "cotización", preguntas: ["Cuéntanos qué necesitas.", "¿Para cuándo?", "¿A nombre de quién va la cotización?"] },
  },
  reserva: {
    resumen: "Informa precios y recibe solicitudes de reserva", horario: "Atendemos reservas todos los días, de 8:00 a. m. a 8:00 p. m.",
    ubicacion: "Te enviamos la ubicación exacta al confirmar.", verCatalogo: "Ver precios",
    solicitud: { boton: "Pedir una reserva", nombre: "reserva", preguntas: ["¿Qué te interesa?", "¿Para qué fecha y cuántas personas?", "¿A nombre de quién?"] },
  },
  cupo: {
    resumen: "Explica las clases y guarda los datos del interesado", horario: "Atendemos de lunes a sábado, de 8:00 a. m. a 7:00 p. m.",
    ubicacion: "Tenemos sede en la ciudad.", verCatalogo: "Ver opciones",
    solicitud: { boton: "Reservar un cupo", nombre: "reserva", preguntas: ["¿Qué opción te interesa?", "¿Qué horario prefieres?", "¿A nombre de quién?"] },
  },
} satisfies Record<string, Modo>;

/** Cada línea: tipo | nombre de muestra | modo | producto:precio en miles, tres veces | otras palabras para buscarlo. */
const filas: Record<string, string> = {
  "Comida y bebida": `
Cafetería | Café Arrebol | menu | Café con leche:5, Tostada con queso:9, Jugo natural:8 | tinto desayunos cafe
Panadería | Panadería La Espiga | menu | Pan aliñado:6, Buñuelo:2, Croissant:5 | pan bizcocheria
Pastelería y repostería | Repostería Dulce Nevado | menu | Torta de vainilla:65, Galletas decoradas:28, Postre de tres leches:12 | tortas postres ponques cupcakes
Comidas rápidas | Rápidas El Cable | menu | Hamburguesa sencilla:18, Perro caliente:14, Salchipapa:16 | hamburgueseria perros food truck
Pizzería | Pizzería La Ruana | menu | Pizza personal:18, Pizza mediana:38, Lasaña:24 | pizza italiana pastas
Heladería | Heladería Glaciar | menu | Cono sencillo:6, Copa especial:16, Malteada:14 | helados paletas
Frutería y jugos | Frutería Tropical | menu | Ensalada de frutas:14, Jugo en agua:7, Salpicón:10 | frutas batidos
Asadero | Asadero El Fogón | menu | Pollo asado entero:42, Medio pollo:23, Costilla asada:32 | pollo carne parrilla brasa
Bar o gastrobar | Gastrobar La Terraza | reserva | Tabla de picadas:58, Limonada de coco:12, Nachos:26 | cocteles discoteca pub
Comida saludable | Cocina Verde | menu | Bowl de pollo:26, Ensalada grande:22, Wrap vegetariano:19 | vegetariano vegano fitness
Sushi y comida oriental | Wok Andino | menu | Rollo de salmón:32, Arroz oriental:28, Ramen:34 | chino japones asiatica
Catering y refrigerios | Refrigerios Cumbre | cotizacion | Refrigerio sencillo:9, Almuerzo empresarial:19, Mesa de pasabocas:350 | banquetes empresariales eventos
Carnicería | Carnicería El Corte | tienda | Libra de lomo:19, Libra de cerdo:13, Libra de pechuga:10 | carnes fama pollo
Tienda de barrio | Tienda La Esquina | tienda | Arroz por kilo:5, Docena de huevos:9, Leche en bolsa:4 | abarrotes granero minimercado viveres
Supermercado | Mercados El Páramo | tienda | Mercado básico:95, Canasta de frutas:38, Kit de aseo:42 | minimercado autoservicio mercado`,
  "Tiendas": `
Zapatería | Calzado Sendero | tienda | Tenis:139, Botas:189, Sandalias:69 | zapatos calzado
Joyería y relojería | Joyería Destello | tienda | Anillo de plata:85, Cadena de plata:120, Reloj clásico:160 | joyas relojes accesorios bisuteria
Maquillaje y cosméticos | Tienda Rubor | tienda | Labial:28, Base líquida:52, Paleta de sombras:65 | belleza skincare perfumeria perfumes
Juguetería | Juguetería Trompo | tienda | Rompecabezas:35, Muñeca:58, Carro de control:89 | juguetes ninos
Papelería | Papelería El Lápiz | tienda | Cuaderno:9, Caja de colores:18, Impresión a color:1 | utiles escolares fotocopias miscelanea
Floristería | Floristería Orquídea | tienda | Ramo de rosas:75, Arreglo floral:98, Girasoles:55 | flores ramos detalles
Librería | Librería Páginas | tienda | Novela:52, Libro infantil:34, Agenda:29 | libros textos
Regalos y anchetas | Detalles Sorpresa | tienda | Ancheta pequeña:65, Desayuno sorpresa:85, Mug personalizado:25 | detalles sorpresas personalizados
Celulares y accesorios | Celulares Conexión | tienda | Cargador rápido:45, Forro:25, Audífonos:79 | telefonos tecnologia reparacion
Computadores y tecnología | Tecnología Andina | tienda | Portátil:1890, Teclado:75, Mouse inalámbrico:48 | computadores videojuegos electronica
Electrodomésticos | Electro Hogar Cumbre | tienda | Licuadora:169, Nevera:1590, Lavadora:1490 | neveras televisores
Mueblería | Muebles Roble | cotizacion | Sofá:1290, Comedor:1450, Escritorio:480 | muebles decoracion
Colchones | Colchones Descanso | tienda | Colchón sencillo:520, Colchón doble:890, Almohada:45 | camas dormitorio
Artículos deportivos | Deportes Cordillera | tienda | Balón:69, Guayos:159, Morral:98 | deportes camping implementos
Bicicletas | Bicicletas La Subida | tienda | Bicicleta de montaña:1250, Casco:95, Mantenimiento general:80 | ciclismo bicicleteria ciclas
Artesanías | Artesanías Raíz | tienda | Mochila tejida:120, Sombrero aguadeño:95, Cerámica pintada:48 | hecho a mano manualidades
Ropa infantil y bebés | Tienda Pequeños | tienda | Mameluco:42, Conjunto infantil:68, Cobija:55 | ninos bebe maternidad
Uniformes y dotación | Dotaciones Fuerte | cotizacion | Camisa bordada:62, Overol:98, Chaleco:45 | confeccion empresarial ropa trabajo
Variedades y hogar | Variedades La Casa | tienda | Juego de ollas:189, Vajilla:120, Lámpara:65 | miscelanea cacharreria decoracion
Tienda virtual | Tienda En Línea | tienda | Producto destacado:59, Combo de temporada:99, Tarjeta de regalo:50 | ecommerce instagram ventas internet online
Instrumentos musicales | Música Acorde | tienda | Guitarra acústica:390, Cuerdas:35, Piano digital:1290 | guitarras sonido`,
  "Belleza y bienestar": `
Uñas y manicure | Estudio Esmalte | cita | Manicure tradicional:25, Semipermanente:55, Pedicure:35 | unas acrilicas pedicure spa
Spa y masajes | Spa Aguas Tibias | cita | Masaje relajante:90, Limpieza facial:80, Circuito termal:120 | relajacion estetica termales
Cejas y pestañas | Estudio Mirada | cita | Diseño de cejas:25, Extensión de pestañas:110, Lifting:80 | depilacion microblading
Maquillaje y peinado | Estudio Glamour | cita | Maquillaje social:90, Peinado:60, Paquete de novia:420 | novias maquilladora
Tatuajes y perforaciones | Estudio Tinta | cita | Tatuaje pequeño:120, Tatuaje mediano:280, Perforación:50 | tatuador piercing
Gimnasio | Gimnasio Cima | cupo | Mensualidad:85, Trimestre:220, Entrenamiento guiado:60 | gym crossfit fitness entrenador
Yoga y pilates | Estudio Equilibrio | cupo | Clase suelta:25, Paquete de ocho:150, Mensualidad:190 | meditacion bienestar
Cancha sintética | Canchas El Gol | reserva | Fútbol cinco:90, Fútbol ocho:140, Iluminación nocturna:20 | futbol padel tenis deportes`,
  "Construcción y hogar": `
Electricista | Electricidad Segura | visita | Revisión eléctrica:60, Instalación de lámpara:45, Tomacorriente:35 | electricidad instalaciones electricas
Plomería | Plomería Rápida | visita | Destape de cañería:90, Cambio de grifo:50, Detección de fuga:120 | plomero tuberias fugas
Carpintería | Carpintería El Cedro | cotizacion | Clóset:1800, Puerta de madera:650, Cocina integral:4500 | muebles madera ebanisteria carpintero
Cerrajería | Cerrajería La Llave | visita | Apertura de puerta:70, Copia de llave:8, Cambio de chapa:95 | llaves cerrajero chapas
Vidriería y aluminio | Vidrios Claridad | cotizacion | Ventana corrediza:380, Espejo:140, División de baño:650 | ventanas espejos
Ornamentación y soldadura | Metálicas El Yunque | cotizacion | Reja:450, Portón:1900, Baranda por metro:180 | soldador metalmecanica hierro
Pintura y remodelación | Remodela Fácil | visita | Pintura de habitación:280, Estuco por metro:22, Remodelación de baño:3800 | pintor obra acabados drywall
Constructora | Constructora Ladera | cotizacion | Estudio técnico:150, Presupuesto de obra:400, Diseño estructural:2500 | obras ingenieria civil vivienda
Arquitectura y diseño interior | Arquitectura Mirador | cotizacion | Asesoría:180, Plano arquitectónico:1900, Diseño interior:1500 | arquitecto planos decorador
Limpieza y aseo | Limpieza Brillo | visita | Aseo de apartamento:90, Lavado de muebles:120, Aseo de oficina:140 | servicio domestico tapetes
Lavandería | Lavandería Burbuja | tienda | Carga de ropa:22, Edredón:28, Traje:25 | lavaseco ropa
Jardinería | Jardines Verdes | visita | Poda:80, Diseño de jardín:350, Mantenimiento mensual:180 | jardinero cesped paisajismo
Fumigación y control de plagas | Control Plagas Cero | visita | Fumigación de apartamento:120, Fumigación de local:190, Control de roedores:150 | insectos desinfeccion
Refrigeración y aire acondicionado | Frío Total | visita | Mantenimiento de nevera:90, Instalación de aire:320, Recarga de gas:180 | neveras tecnico
Reparación de electrodomésticos | Repara Hogar | visita | Diagnóstico:45, Reparación de lavadora:130, Reparación de estufa:90 | tecnico lavadoras neveras
Paneles solares | Energía Clara | cotizacion | Estudio de consumo:150, Kit básico:4200, Kit residencial:12500 | energia solar renovable
Tapicería y cortinas | Tapicería Confort | cotizacion | Tapizado de silla:120, Cortina por metro:85, Tapizado de sofá:780 | muebles persianas
Cámaras y seguridad | Seguridad Vigía | visita | Kit de cámaras:890, Alarma:420, Mantenimiento de equipos:120 | cctv alarmas vigilancia
Trasteos y mudanzas | Trasteos La Ruta | cotizacion | Trasteo pequeño:250, Trasteo grande:650, Servicio de empaque:180 | mudanza acarreos fletes
Administración de conjuntos | Conjuntos al Día | cotizacion | Administración mensual:900, Asamblea:350, Auditoría:600 | propiedad horizontal edificios copropiedad`,
  "Vehículos y transporte": `
Lavadero de carros y motos | Lavadero Espuma | cita | Lavado sencillo:25, Lavado general:60, Polichado:180 | autolavado car wash detailing
Repuestos y accesorios | Repuestos El Motor | tienda | Pastillas de freno:85, Batería:320, Bujía:22 | autopartes motos carros
Llantas y alineación | Llantas Buen Camino | cita | Llanta para carro:290, Alineación:45, Balanceo:40 | montallantas serviteca
Concesionario | Autos Horizonte | cita | Peritaje:120, Moto nueva:7900, Carro usado:38500 | venta de carros motos usados vehiculos compraventa
Parqueadero | Parqueadero Central | reserva | Fracción de carro:4, Día completo:22, Mensualidad:190 | estacionamiento parking
Escuela de conducción | Conducción Segura | cupo | Curso para moto:890, Curso para carro:1190, Clase adicional:60 | licencia manejar pase
Alquiler de vehículos | Renta y Rueda | reserva | Automóvil por día:180, Camioneta por día:290, Moto por día:80 | rentar carros
Transporte de carga | Carga Andina | cotizacion | Viaje urbano:120, Viaje intermunicipal:680, Montacargas:250 | camiones logistica fletes
Mensajería y domicilios | Mensajería Ya | tienda | Envío urbano:9, Envío expreso:16, Paquete nacional:18 | domicilios envios encomiendas motorizado
Transporte especial | Transporte Amigo | cotizacion | Ruta empresarial:1800, Traslado al aeropuerto:90, Buseta por día:650 | buses escolar turismo taxi van
Grúas y asistencia vial | Grúa Pronta | visita | Grúa urbana:140, Paso de corriente:60, Cambio de llanta:50 | carro varado remolque`,
  "Turismo y eventos": `
Hotel u hostal | Hotel Neblina | reserva | Habitación sencilla:120, Habitación doble:180, Habitación familiar:290 | hospedaje alojamiento airbnb
Glamping y cabañas | Glamping Estrellas | reserva | Noche en domo:320, Cabaña familiar:450, Cena romántica:140 | camping ecoturismo
Finca de recreo | Finca Los Naranjos | reserva | Pasadía con piscina:45, Noche de fin de semana:890, Fogata:80 | alquiler de fincas piscina turistica
Agencia de viajes | Viajes Cordillera | cotizacion | Tour al nevado:190, Plan de costa:1250, Asesoría de visa:220 | turismo tours tiquetes excursiones
Tour cafetero | Ruta del Café | reserva | Recorrido cafetero:60, Cata guiada:45, Plan con almuerzo:95 | finca cafetera turismo experiencia
Salón de eventos | Salón Celebra | reserva | Salón por tarde:850, Decoración básica:480, Sonido:350 | fiestas bodas quinces
Organización de eventos | Eventos Confeti | cotizacion | Fiesta infantil:650, Boda pequeña:4800, Evento empresarial:3200 | bodas wedding planner cumpleanos recreacion
Alquiler de mobiliario | Alquila Fiesta | cotizacion | Silla:3, Mesa redonda:15, Carpa:280 | sillas mesas menaje carpas
Fotografía y video | Estudio Encuadre | cita | Sesión de retrato:180, Cubrimiento de evento:750, Video promocional:900 | fotografo bodas audiovisual drones
Música y sonido para eventos | Sonido en Vivo | cotizacion | DJ por noche:600, Grupo musical:1400, Alquiler de luces:250 | dj orquesta mariachis serenata
Teatro y espectáculos | Teatro La Bruma | reserva | Boleta general:35, Boleta preferencial:60, Función privada:1500 | cultura conciertos entradas`,
  "Servicios profesionales": `
Abogados | Jurídica Balanza | cita | Asesoría inicial:120, Revisión de contrato:250, Derecho de petición:90 | juridico legal derecho notaria tramites
Contadores | Contable al Día | cotizacion | Declaración de renta:180, Contabilidad mensual:450, Facturación electrónica:150 | contabilidad impuestos tributario
Seguros | Seguros Resguardo | cotizacion | Seguro de hogar:45, Seguro de viaje:80, Póliza todo riesgo:180 | soat polizas asesor
Agencia de marketing | Marketing Faro | cotizacion | Manejo de redes:890, Campaña digital:650, Estrategia de marca:1200 | publicidad redes sociales community manager
Diseño gráfico | Diseño Trazo | cotizacion | Logo:380, Tarjetas:60, Empaque:450 | disenador marca ilustracion
Imprenta y publicidad exterior | Imprenta Tinta Viva | cotizacion | Volantes por mil:120, Pendón:55, Aviso luminoso:780 | litografia avisos impresion estampados
Soporte de computadores | Soporte Bit | visita | Diagnóstico:40, Formateo:80, Limpieza interna:60 | tecnico sistemas reparacion pc
Desarrollo de software | Código Cima | cotizacion | Consultoría:200, Aplicación web:6500, Integración:1800 | programacion apps tecnologia sistemas
Consultoría empresarial | Consultores Norte | cotizacion | Diagnóstico empresarial:480, Plan de negocio:1500, Acompañamiento mensual:900 | asesoria calidad emprendimiento
Selección de personal | Talento Cercano | cotizacion | Búsqueda de candidato:650, Prueba técnica:80, Estudio de seguridad:140 | recursos humanos empleo nomina temporal
Traducciones | Traducciones Puente | cotizacion | Página sencilla:35, Traducción oficial:70, Interpretación en vivo:180 | idiomas interprete
Ingeniería y topografía | Topografía Exacta | cotizacion | Levantamiento topográfico:1200, Estudio de suelos:2400, Licencia de construcción:1900 | ingeniero civil planos
Espacio de trabajo compartido | Coworking La Nube | reserva | Puesto por día:35, Sala de juntas:60, Oficina mensual:850 | coworking oficinas virtual
Fundación o entidad social | Fundación Semilla | cupo | Taller comunitario:10, Bono solidario:20, Camiseta solidaria:35 | ong donaciones iglesia comunidad
Modistería y arreglos | Modistería Puntada | cita | Dobladillo:15, Ajuste de vestido:45, Vestido a la medida:320 | costura sastre confeccion ropa`,
  "Educación": `
Escuela de idiomas | Idiomas Puente | cupo | Inglés mensual:180, Francés mensual:190, Conversación:45 | ingles frances clases
Escuela de música | Escuela Compás | cupo | Guitarra mensual:140, Piano mensual:170, Canto mensual:150 | instrumentos clases canto
Academia de baile | Baile y Ritmo | cupo | Salsa mensual:90, Urbano mensual:95, Coreografía de quince:380 | danza salsa clases
Clases particulares | Refuerzo Amigo | cupo | Clase de matemáticas:40, Clase de física:45, Paquete de diez:350 | tutorias profesor tareas refuerzo
Preparación para exámenes | Preicfes Impulso | cupo | Curso intensivo:480, Simulacro:35, Curso de sábados:620 | icfes preuniversitario universidad
Escuela deportiva | Escuela Campeones | cupo | Fútbol mensual:80, Natación mensual:120, Patinaje mensual:95 | futbol natacion patinaje entrenamiento
Cursos y talleres | Taller Creativo | cupo | Cerámica:75, Repostería básica:90, Fotografía digital:160 | manualidades arte formacion
Educación virtual | Aula en Línea | cupo | Curso básico:120, Curso avanzado:260, Certificación:380 | cursos online infoproductos capacitacion`,
  "Mascotas y campo": `
Tienda de mascotas | Mascotas Patitas | tienda | Concentrado:68, Collar:22, Arena para gato:32 | pet shop perros gatos alimento
Peluquería canina | Peludos Felices | cita | Baño y corte:55, Corte de uñas:15, Baño medicado:65 | grooming perros mascotas
Guardería y paseo de perros | Guardería Cola Feliz | reserva | Día de guardería:35, Paseo:15, Noche de hospedaje:50 | hotel canino adiestramiento mascotas
Agropecuaria | Agropecuaria El Surco | tienda | Bulto de abono:110, Concentrado para ganado:95, Semillas:18 | insumos agricolas campo ganaderia
Vivero | Vivero Hoja Nueva | tienda | Suculenta:12, Orquídea:58, Matera:35 | plantas jardin materas
Productores de café | Café de Ladera | tienda | Café molido por libra:32, Café en grano:34, Caja de regalo:78 | cafe caficultor tostadora especial
Finca y productos del campo | Del Campo a Casa | tienda | Canasta campesina:48, Miel:28, Queso campesino:18 | agricultor mercado campesino huevos frutas`,
  "Industria y distribución": `
Confecciones y textiles | Confecciones Hilo Fino | cotizacion | Camiseta estampada:28, Chaqueta por encargo:110, Bordado:12 | fabrica ropa textil maquila
Distribuidora de alimentos | Distribuidora El Granel | tienda | Caja de aceite:145, Bulto de arroz:190, Paca de azúcar:98 | mayorista viveres distribuidor
Distribuidora de aseo | Aseo Total | tienda | Galón de desinfectante:28, Jabón líquido:24, Papel higiénico por paca:62 | productos limpieza mayorista
Empaques y desechables | Empaques Listos | tienda | Bolsas por ciento:18, Cajas de cartón:35, Vasos por ciento:22 | plasticos cajas bolsas
Alimentos procesados | Sabores del Eje | tienda | Arequipe:16, Salsa artesanal:18, Snack surtido:12 | fabrica planta conservas snacks
Maquinaria y equipos | Equipos Potencia | cotizacion | Alquiler de mezcladora:90, Alquiler de andamio:25, Planta eléctrica:260 | alquiler herramienta industrial
Metalmecánica | Industrias Acero | cotizacion | Corte láser:60, Pieza torneada:140, Estructura metálica:3200 | torno acero fabrica industria
Reciclaje | Recicla Vida | visita | Recolección empresarial:80, Contenedor:150, Certificado ambiental:120 | residuos chatarra ambiental
Seguridad industrial | Protección Activa | tienda | Casco industrial:38, Guantes:14, Gafas de seguridad:18 | epp dotacion seguridad industrial extintores`,
};

const id = (s: string) =>
  s.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/[^a-z0-9]+/g, "-");

export const masNegocios: Negocio[] = Object.entries(filas).flatMap(([grupo, texto]) =>
  texto.trim().split("\n").map((fila) => {
    const [tipo, nombre, modo, productos, tambien] = fila.split("|").map((c) => c.trim());
    return {
      ...modos[modo as keyof typeof modos],
      id: id(tipo), grupo, tambien, tipo, nombre,
      catalogo: productos.split(",").map((p) => {
        const [producto, miles] = p.trim().split(":");
        return { nombre: producto, precio: Number(miles) * 1000 };
      }),
    };
  }),
);
