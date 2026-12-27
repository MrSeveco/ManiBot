import { describe, expect, it } from "vitest";
import { opcionesServicio, redactar } from "./servicios";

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
