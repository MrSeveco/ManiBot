import { describe, expect, it } from "vitest";
import { grupos } from "./mas-negocios";
import { buscarNegocios, negocios, otroNegocio } from "./negocios";

describe("lista de negocios", () => {
  it("no repite tipos y todos tienen grupo, productos y precios", () => {
    expect(negocios.length).toBeGreaterThan(100);
    expect(new Set(negocios.map((n) => n.id)).size).toBe(negocios.length);
    for (const n of negocios) {
      expect(grupos).toContain(n.grupo);
      expect(n.catalogo.length).toBeGreaterThan(1);
      for (const c of n.catalogo) expect(c.precio, `${n.tipo}: ${c.nombre}`).toBeGreaterThan(0);
    }
  });
});

describe("buscador", () => {
  it.each([
    ["pizza", "Pizzería"], ["PANADERIA", "Panadería"], ["zapaterías", "Zapatería"], ["mecánico", "Taller de motos o carros"],
    ["uñas", "Uñas y manicure"], ["abogado", "Abogados"], ["mi negocio de flores", "Floristería"], ["hotel", "Hotel u hostal"], ["gym", "Gimnasio"],
  ])("%s encuentra %s", (texto, tipo) => {
    expect(buscarNegocios(texto).slice(0, 3).map((n) => n.tipo)).toContain(tipo);
  });
  it("sin texto muestra todos y sin coincidencias no inventa", () => {
    expect(buscarNegocios("  ")).toHaveLength(negocios.length);
    expect(buscarNegocios("astronauta")).toEqual([]);
  });
  it("quien no aparece puede usar el suyo", () => {
    expect(otroNegocio(" Funeraria ").tipo).toBe("Funeraria");
  });
});
