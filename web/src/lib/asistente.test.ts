import { describe, expect, it } from "vitest";
import { ASISTENTE_INICIAL, asistir, menuAsistente } from "./asistente";

const di = (t: string) => asistir(ASISTENTE_INICIAL, t);
const conversar = (...textos: string[]) =>
  textos.reduce((r, t) => asistir(r.estado, t, true), { mensajes: [], estado: ASISTENTE_INICIAL, opciones: [] } as ReturnType<typeof asistir>);

describe("bot de ManiBot", () => {
  it.each([
    ["¿Qué hacen?", "chatbots de WhatsApp y páginas web"], ["¿Cuánto cuesta?", "cotizamos"], ["¿Quién paga el dominio?", "lo ponemos nosotros"],
    ["¿Dónde están?", "Manizales"], ["¿Cuánto se demora?", "5 días hábiles"], ["¿Sirve para mi empresa?", "cualquier sector"], ["¿Hacen páginas web?", "páginas web"],
    ["¿Puedo automatizar mi inventario?", "Otra automatización"],
  ])("contesta %s", (pregunta, parte) => expect(di(pregunta).mensajes[0].texto).toContain(parte));

  it("no inventa y ofrece WhatsApp", () => {
    const r = di("¿Aceptan criptomonedas?");
    expect(r.mensajes[0]).toMatchObject({ enlace: true, texto: expect.stringContaining("no inventar") });
    expect(di("Hablar con una persona").mensajes[0].enlace).toBe(true);
  });
  it("todas las opciones del menú tienen respuesta", () => {
    for (const o of menuAsistente) expect(di(o).mensajes[0].texto).not.toContain("no inventar");
  });
  it("toma una solicitud completa y solo la entrega si autorizan", () => {
    const pasos = ["Pedir un servicio", "Otra automatización", "Panadería", "Enviar recibos", "Persona de prueba", "300 000 0000"];
    const r = conversar(...pasos);
    expect(r.enviar).toBeUndefined();
    expect(r.mensajes[0].texto).toContain("+573000000000");
    expect(asistir(r.estado, "No", true).enviar).toBeUndefined();
    expect(asistir(r.estado, "tal vez", true).estado.campo).toBe("autoriza");
    expect(asistir(r.estado, "Sí, autorizo", true).enviar).toEqual({
      servicio: "otra", negocio: "Panadería", detalle: "Enviar recibos", nombre: "Persona de prueba", whatsapp: "573000000000", autoriza: true, origen: "bot",
    });
  });
  it("entiende el servicio en la frase, corrige el número y permite cancelar", () => {
    expect(di("Quiero una página web").estado).toEqual({ campo: "negocio", datos: { servicio: "web" } });
    const r = conversar("Quiero un chatbot", "Hotel", "Responder reservas", "Ana", "12345");
    expect(r.estado.campo).toBe("whatsapp");
    expect(asistir(r.estado, "Cancelar").estado).toEqual(ASISTENTE_INICIAL);
  });
  it("sin correo activo no pide datos personales y deja el mensaje para WhatsApp", () => {
    let r = di("Quiero una página web");
    for (const t of ["Hotel", "Mostrar habitaciones"]) r = asistir(r.estado, t, false);
    expect(r.estado).toEqual(ASISTENTE_INICIAL);
    expect(r.enviar).toBeUndefined();
    expect(r.mensajes[0].enlace).toBe(
      "Hola, ManiBot. Estoy interesado en una página web para mi negocio: hotel. Lo que quiero solucionar es: Mostrar habitaciones",
    );
  });
});
