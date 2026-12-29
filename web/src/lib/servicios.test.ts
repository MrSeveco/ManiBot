import { describe, expect, it } from "vitest";
import { opcionesServicio, redactar } from "./servicios";
import { enlaceWhatsApp, pesos } from "./sitio";

describe("mensaje de contacto", () => {
  it("nombra el servicio y el negocio", () => {
    expect(redactar("chatbot", "Ferretería")).toBe(
      "Hola, ManiBot. Estoy interesado en un chatbot de WhatsApp para mi negocio: ferretería.",
    );
  });
  it("agrega el detalle solo si lo escribieron y sirve sin negocio", () => {
    expect(redactar("otra", "", "Enviar recibos.")).toBe(
      "Hola, ManiBot. Estoy interesado en otra automatización para mi negocio. Lo que quiero solucionar es: Enviar recibos.",
    );
    expect(redactar("web", "Ferretería", "Mostrar catálogo")).toBe(
      "Hola, ManiBot. Estoy interesado en una página web para mi negocio: ferretería. Lo que quiero solucionar es: Mostrar catálogo",
    );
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
