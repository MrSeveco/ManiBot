import { describe, expect, it } from "vitest";
import { ESTADO_INICIAL, responder } from "./motor";
import { negocios } from "./negocios";
import { enlaceWhatsApp, pesos } from "./sitio";

describe.each(negocios.map((n) => [n.id, n] as const))("%s", (_id, n) => {
  const di = (t: string) => responder(n, ESTADO_INICIAL, t);

  it("muestra el catálogo con sus precios", () => {
    const t = di(n.verCatalogo).mensajes[0].texto;
    for (const c of n.catalogo) expect(t).toContain(`${c.nombre}: ${pesos(c.precio)}`);
  });
  it("contesta el precio de cada producto por su nombre", () => {
    for (const c of n.catalogo) expect(di(c.nombre).mensajes[0].texto).toContain("cuesta");
  });
  it("contesta horario y ubicación", () => {
    expect(di("¿Hasta qué hora abren?").mensajes[0].texto).toBe(n.horario);
    expect(di("¿Dónde quedan?").mensajes[0].texto).toBe(n.ubicacion);
  });
  it("completa una solicitud y la pasa al panel", () => {
    let r = di(n.solicitud.boton);
    n.solicitud.preguntas.forEach((p, i) => {
      expect(r.mensajes[0].texto).toBe(p);
      r = responder(n, r.estado, `dato ${i}`);
    });
    expect(r.mensajes[0].texto).toContain("• dato 0\n• dato 1\n• dato 2");
    expect(r.mensajes[1].texto).toContain(n.solicitud.nombre);
    expect(r.estado).toEqual(ESTADO_INICIAL);
  });
  it("no inventa cuando no sabe", () => {
    expect(di("¿Aceptan criptomonedas?").mensajes[0].texto).toContain("no inventar");
  });
  it("permite cancelar o pedir una persona a mitad de una solicitud", () => {
    const { estado } = di(n.solicitud.boton);
    expect(responder(n, estado, "Cancelar").estado.paso).toBeNull();
    const p = responder(n, estado, "mejor un asesor");
    expect(p.estado.paso).toBeNull();
    expect(p.mensajes[1].de).toBe("aviso");
  });
});

it("da formato a pesos y al enlace de WhatsApp", () => {
  expect(pesos(1450000)).toBe("$1.450.000");
  expect(pesos(950)).toBe("$950");
  expect(enlaceWhatsApp("570000000000", "Hola, ¿qué tal?")).toBe(
    "https://wa.me/570000000000?text=Hola%2C%20%C2%BFqu%C3%A9%20tal%3F",
  );
});
