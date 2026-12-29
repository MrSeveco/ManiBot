import { grupos, masNegocios } from "./mas-negocios";

/** Tipos de negocio usados en la lista de categorías y en el buscador del formulario. */
export type Negocio = {
  id: string;
  grupo: string;
  /** Otras palabras con las que alguien lo buscaría. */
  tambien?: string;
  tipo: string;
};

const principales: Negocio[] = [
  { id: "restaurante", grupo: "Comida y bebida", tambien: "almuerzos corrientazo menu ejecutivo comida", tipo: "Restaurante" },
  { id: "barberia", grupo: "Belleza y bienestar", tambien: "salon de belleza estilista corte cabello barbero", tipo: "Peluquería o barbería" },
  { id: "ropa", grupo: "Tiendas", tambien: "boutique almacen moda", tipo: "Tienda de ropa" },
  { id: "ferreteria", grupo: "Construcción y hogar", tambien: "materiales construccion herramientas deposito", tipo: "Ferretería" },
  { id: "taller", grupo: "Vehículos y transporte", tambien: "mecanico mecanica motocicletas automotriz", tipo: "Taller de motos o carros" },
  { id: "veterinaria", grupo: "Mascotas y campo", tambien: "animales perros gatos clinica veterinaria", tipo: "Veterinaria" },
  { id: "inmobiliaria", grupo: "Servicios profesionales", tambien: "arriendos apartamentos casas finca raiz bienes raices", tipo: "Inmobiliaria" },
  { id: "academia", grupo: "Educación", tambien: "cursos instituto escuela clases", tipo: "Academia o colegio" },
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

/** Para quien no encuentra el suyo: usa el texto que escribió. */
export function otroNegocio(texto: string): Negocio {
  const tipo = texto.trim().slice(0, 60);
  return { id: `otro-${plano(tipo)}`, grupo: "Otro", tipo };
}
