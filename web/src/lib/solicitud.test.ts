import { afterEach, describe, expect, it, vi } from "vitest";
import { onRequestPost } from "../../functions/api/solicitud";
import { limpiarNumero, validar } from "./solicitud";

const buena = { servicio: "web", negocio: "Panadería", detalle: "", nombre: "Persona de prueba", whatsapp: "300 000 0000", autoriza: true, origen: "formulario" };
const env = { RESEND_API_KEY: "clave-de-prueba", CORREO_ALERTAS: "uno@example.com, dos@example.com" };
const pedir = (cuerpo: unknown, entorno: object = env, origen = "https://sitio.example") =>
  onRequestPost({
    request: new Request("https://sitio.example/api/solicitud", { method: "POST", headers: { Origin: origen }, body: typeof cuerpo === "string" ? cuerpo : JSON.stringify(cuerpo) }),
    env: entorno,
  });

afterEach(() => vi.unstubAllGlobals());

describe("validación", () => {
  it("acepta números con espacios, con +57 y de otros países", () => {
    expect(limpiarNumero("300 000 0000")).toBe("573000000000");
    expect(limpiarNumero("+57 300-000-0000")).toBe("573000000000");
    expect(limpiarNumero("+34 600 000 000")).toBe("34600000000");
    expect(limpiarNumero("12345")).toBe("");
    expect(limpiarNumero("mi número")).toBe("");
  });
  it.each([
    [{ servicio: "nada" }, "Elige"], [{ negocio: " " }, "tipo de negocio"], [{ nombre: "" }, "nombre"],
    [{ whatsapp: "123" }, "WhatsApp"], [{ autoriza: "sí" }, "autorización"], [{ servicio: "otra" }, "automatizar"],
  ])("rechaza %o", (cambio, parte) => {
    expect(validar({ ...buena, ...cambio })).toEqual({ error: expect.stringContaining(parte) });
  });
  it("no se rompe con datos raros", () => {
    for (const d of [null, 5, "x", [], { servicio: {} }]) expect(validar(d)).toHaveProperty("error");
  });
});

describe("función de correo", () => {
  it("envía a todos los correos y no deja saltos de línea en el asunto", async () => {
    const f = vi.fn<(url: string, opciones: RequestInit) => Promise<Response>>(async () => new Response("{}", { status: 200 }));
    vi.stubGlobal("fetch", f);
    const r = await pedir({ ...buena, negocio: "Pan\nBcc: otro@example.com" });
    expect(r.status).toBe(200);
    const enviado = JSON.parse(f.mock.calls[0][1].body as string);
    expect(enviado.to).toEqual(["uno@example.com", "dos@example.com"]);
    expect(enviado.subject).not.toContain("\n");
    expect(enviado.text).toContain("https://wa.me/573000000000");
  });
  it("avisa cuando falta configurarla o cuando Resend falla", async () => {
    vi.spyOn(console, "error").mockImplementation(() => {});
    vi.stubGlobal("fetch", vi.fn(async () => new Response("{}", { status: 403 })));
    expect((await pedir(buena, {})).status).toBe(503);
    expect((await pedir(buena)).status).toBe(502);
  });
  it("rechaza otros sitios, textos enormes y JSON roto sin enviar nada", async () => {
    const f = vi.fn();
    vi.stubGlobal("fetch", f);
    expect((await pedir(buena, env, "https://otro.example")).status).toBe(403);
    expect((await pedir({ ...buena, detalle: "a".repeat(9000) })).status).toBe(413);
    expect((await pedir("{")).status).toBe(400);
    expect(f).not.toHaveBeenCalled();
  });
});
