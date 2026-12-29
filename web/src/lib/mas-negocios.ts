import type { Negocio } from "./negocios";

export const grupos = [
  "Comida y bebida", "Tiendas", "Belleza y bienestar", "Construcción y hogar", "Vehículos y transporte",
  "Turismo y eventos", "Servicios profesionales", "Educación", "Mascotas y campo", "Industria y distribución",
];

/** Cada línea: tipo | otras palabras para buscarlo. */
const filas: Record<string, string> = {
  "Comida y bebida": `
Cafetería | tinto desayunos cafe
Panadería | pan bizcocheria
Pastelería y repostería | tortas postres ponques cupcakes
Comidas rápidas | hamburgueseria perros food truck
Pizzería | pizza italiana pastas
Heladería | helados paletas
Frutería y jugos | frutas batidos
Asadero | pollo carne parrilla brasa
Bar o gastrobar | cocteles discoteca pub
Comida saludable | vegetariano vegano fitness
Sushi y comida oriental | chino japones asiatica
Catering y refrigerios | banquetes empresariales eventos
Carnicería | carnes fama pollo
Tienda de barrio | abarrotes granero minimercado viveres
Supermercado | minimercado autoservicio mercado`,
  "Tiendas": `
Zapatería | zapatos calzado
Joyería y relojería | joyas relojes accesorios bisuteria
Maquillaje y cosméticos | belleza skincare perfumeria perfumes
Juguetería | juguetes ninos
Papelería | utiles escolares fotocopias miscelanea
Floristería | flores ramos detalles
Librería | libros textos
Regalos y anchetas | detalles sorpresas personalizados
Celulares y accesorios | telefonos tecnologia reparacion
Computadores y tecnología | computadores videojuegos electronica
Electrodomésticos | neveras televisores
Mueblería | muebles decoracion
Colchones | camas dormitorio
Artículos deportivos | deportes camping implementos
Bicicletas | ciclismo bicicleteria ciclas
Artesanías | hecho a mano manualidades
Ropa infantil y bebés | ninos bebe maternidad
Uniformes y dotación | confeccion empresarial ropa trabajo
Variedades y hogar | miscelanea cacharreria decoracion
Tienda virtual | ecommerce instagram ventas internet online
Instrumentos musicales | guitarras sonido`,
  "Belleza y bienestar": `
Uñas y manicure | unas acrilicas pedicure spa
Spa y masajes | relajacion estetica termales
Cejas y pestañas | depilacion microblading
Maquillaje y peinado | novias maquilladora
Tatuajes y perforaciones | tatuador piercing
Gimnasio | gym crossfit fitness entrenador
Yoga y pilates | meditacion bienestar
Cancha sintética | futbol padel tenis deportes`,
  "Construcción y hogar": `
Electricista | electricidad instalaciones electricas
Plomería | plomero tuberias fugas
Carpintería | muebles madera ebanisteria carpintero
Cerrajería | llaves cerrajero chapas
Vidriería y aluminio | ventanas espejos
Ornamentación y soldadura | soldador metalmecanica hierro
Pintura y remodelación | pintor obra acabados drywall
Constructora | obras ingenieria civil vivienda
Arquitectura y diseño interior | arquitecto planos decorador
Limpieza y aseo | servicio domestico tapetes
Lavandería | lavaseco ropa
Jardinería | jardinero cesped paisajismo
Fumigación y control de plagas | insectos desinfeccion
Refrigeración y aire acondicionado | neveras tecnico
Reparación de electrodomésticos | tecnico lavadoras neveras
Paneles solares | energia solar renovable
Tapicería y cortinas | muebles persianas
Cámaras y seguridad | cctv alarmas vigilancia
Trasteos y mudanzas | mudanza acarreos fletes
Administración de conjuntos | propiedad horizontal edificios copropiedad`,
  "Vehículos y transporte": `
Lavadero de carros y motos | autolavado car wash detailing
Repuestos y accesorios | autopartes motos carros
Llantas y alineación | montallantas serviteca
Concesionario | venta de carros motos usados vehiculos compraventa
Parqueadero | estacionamiento parking
Escuela de conducción | licencia manejar pase
Alquiler de vehículos | rentar carros
Transporte de carga | camiones logistica fletes
Mensajería y domicilios | domicilios envios encomiendas motorizado
Transporte especial | buses escolar turismo taxi van
Grúas y asistencia vial | carro varado remolque`,
  "Turismo y eventos": `
Hotel u hostal | hospedaje alojamiento airbnb
Glamping y cabañas | camping ecoturismo
Finca de recreo | alquiler de fincas piscina turistica
Agencia de viajes | turismo tours tiquetes excursiones
Tour cafetero | finca cafetera turismo experiencia
Salón de eventos | fiestas bodas quinces
Organización de eventos | bodas wedding planner cumpleanos recreacion
Alquiler de mobiliario | sillas mesas menaje carpas
Fotografía y video | fotografo bodas audiovisual drones
Música y sonido para eventos | dj orquesta mariachis serenata
Teatro y espectáculos | cultura conciertos entradas`,
  "Servicios profesionales": `
Abogados | juridico legal derecho notaria tramites
Contadores | contabilidad impuestos tributario
Seguros | soat polizas asesor
Agencia de marketing | publicidad redes sociales community manager
Diseño gráfico | disenador marca ilustracion
Imprenta y publicidad exterior | litografia avisos impresion estampados
Soporte de computadores | tecnico sistemas reparacion pc
Desarrollo de software | programacion apps tecnologia sistemas
Consultoría empresarial | asesoria calidad emprendimiento
Selección de personal | recursos humanos empleo nomina temporal
Traducciones | idiomas interprete
Ingeniería y topografía | ingeniero civil planos
Espacio de trabajo compartido | coworking oficinas virtual
Fundación o entidad social | ong donaciones iglesia comunidad
Modistería y arreglos | costura sastre confeccion ropa`,
  "Educación": `
Escuela de idiomas | ingles frances clases
Escuela de música | instrumentos clases canto
Academia de baile | danza salsa clases
Clases particulares | tutorias profesor tareas refuerzo
Preparación para exámenes | icfes preuniversitario universidad
Escuela deportiva | futbol natacion patinaje entrenamiento
Cursos y talleres | manualidades arte formacion
Educación virtual | cursos online infoproductos capacitacion`,
  "Mascotas y campo": `
Tienda de mascotas | pet shop perros gatos alimento
Peluquería canina | grooming perros mascotas
Guardería y paseo de perros | hotel canino adiestramiento mascotas
Agropecuaria | insumos agricolas campo ganaderia
Vivero | plantas jardin materas
Productores de café | cafe caficultor tostadora especial
Finca y productos del campo | agricultor mercado campesino huevos frutas`,
  "Industria y distribución": `
Confecciones y textiles | fabrica ropa textil maquila
Distribuidora de alimentos | mayorista viveres distribuidor
Distribuidora de aseo | productos limpieza mayorista
Empaques y desechables | plasticos cajas bolsas
Alimentos procesados | fabrica planta conservas snacks
Maquinaria y equipos | alquiler herramienta industrial
Metalmecánica | torno acero fabrica industria
Reciclaje | residuos chatarra ambiental
Seguridad industrial | epp dotacion seguridad industrial extintores`,
};

const id = (s: string) =>
  s.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/[^a-z0-9]+/g, "-");

export const masNegocios: Negocio[] = Object.entries(filas).flatMap(([grupo, texto]) =>
  texto.trim().split("\n").map((fila) => {
    const [tipo, tambien] = fila.split("|").map((c) => c.trim());
    return { id: id(tipo), grupo, tambien, tipo };
  }),
);
