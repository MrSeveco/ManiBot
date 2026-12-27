import { describe, expect, it } from "vitest";
import { redactar, servicios } from "./servicios";

describe("mensaje de contacto", () => {
  it("nombra el negocio y el servicio", () => {
    expect(redactar("web", "Restaurante")).toBe("Hola, ManiBot. Tengo este tipo de negocio: restaurante, y quiero una página web.");
  });
  it("sirve para quien no sabe qué necesita", () => {
    expect(redactar("asesoria", "Otro")).toBe("Hola, ManiBot. Tengo un negocio y quiero saber qué puedo automatizar.");
  });
  it("cada servicio tiene su propio pedido", () => {
    expect(new Set(servicios.map((s) => redactar(s.id, "Otro"))).size).toBe(servicios.length);
  });
});
