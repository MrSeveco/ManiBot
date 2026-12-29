import { describe, expect, it } from "vitest";
import { opcionesServicio, redactar } from "./servicios";
import { enlaceWhatsApp, pesos } from "./sitio";

describe("mensaje de contacto", () => {
  it("nombra el negocio y el servicio", () => {
    expect(redactar("web", "Restaurante")).toBe("Hola, ManiBot. Tengo este tipo de negocio: restaurante, y quiero una página web.");
  });
  it("agrega el detalle y sirve sin tipo de negocio", () => {
    expect(redactar("otra", "", "Enviar recibos.")).toBe("Hola, ManiBot. Tengo un negocio y quiero otra automatización. Enviar recibos.");
  });
  it("cada servicio tiene su propio pedido", () => {
    expect(new Set(opcionesServicio.map((s) => redactar(s.id, ""))).size).toBe(opcionesServicio.length);
  });
});

it("da formato a pesos y al enlace de WhatsApp", () => {
  expect(pesos(1450000)).toBe("$1.450.000");
  expect(pesos(950)).toBe("$950");
  expect(enlaceWhatsApp("570000000000", "Hola, ¿qué tal?")).toBe(
    "https://wa.me/570000000000?text=Hola%2C%20%C2%BFqu%C3%A9%20tal%3F",
  );
});
