import { describe, expect, it } from "vitest";
import { crearEstadoInicial, modosDemo, reactivarBot, responderDemo } from "./demo";

describe("demo interactiva de ManiBot", () => {
  it("entiende un mensaje desordenado con exclusiones sin agregar el ítem negado", () => {
    const r = responderDemo(
      crearEstadoInicial("pedidos"),
      "hola mandame 2 combos pero uno sin gaseosa cuanto me sale",
      "14:00",
    );
    expect(r.estado.carrito).toHaveLength(1);
    expect(r.estado.carrito[0]).toMatchObject({ id: "combo", cantidad: 2, precio: 26000 });
    expect(r.estado.carrito[0].nota).toContain("sin gaseosa");
    expect(r.estado.registros[0]).toMatchObject({ tipo: "pedido", estado: "en_curso", total: 52000 });
    expect(r.mensajes[0].texto).toContain("$52.000");
    expect(r.eventoPanel).toBe("actualizado");
  });

  it("procesa la nota de voz de pedidos con barrio incluido y confirma al instante", () => {
    const r = responderDemo(
      crearEstadoInicial("pedidos"),
      "Buenas, quiero 1 bandeja paisa sin chicharrón y 2 limonadas de coco para el Cable",
      "14:02",
    );
    expect(r.estado.carrito).toHaveLength(2);
    expect(r.estado.registros[0]).toMatchObject({ tipo: "pedido", estado: "confirmado", total: 46000 });
    expect(r.estado.completado).toBe(true);
    expect(r.eventoPanel).toBe("confirmado");
  });

  it("completa un pedido en dos turnos pidiendo la dirección", () => {
    const paso1 = responderDemo(crearEstadoInicial("pedidos"), "dos hamburguesas");
    expect(paso1.estado.paso).toBe("direccion");
    const paso2 = responderDemo(paso1.estado, "Calle 50 # 23-10");
    expect(paso2.estado.registros[0]).toMatchObject({ estado: "confirmado", total: 44000 });
    expect(paso2.estado.completado).toBe(true);
  });

  it("agenda citas con lenguaje natural y confirma al dar el nombre", () => {
    const paso1 = responderDemo(crearEstadoInicial("citas"), "parce tiene espacio mañana a las 4 pa corte y barba?");
    expect(paso1.estado.citaBorrador).toMatchObject({ servicio: "Corte y barba", precio: 38000, dia: "Mañana", hora: "4:00 p. m." });
    expect(paso1.estado.paso).toBe("confirmar_cita");
    const paso2 = responderDemo(paso1.estado, "Camilo");
    expect(paso2.estado.registros[0]).toMatchObject({ tipo: "cita", estado: "confirmado", total: 38000 });
    expect(paso2.estado.registros[0].titulo).toContain("Camilo");
  });

  it("agenda la nota de voz de citas en un solo turno cuando trae nombre", () => {
    const r = responderDemo(
      crearEstadoInicial("citas"),
      "Hola, me agendas un corte hoy a las 5 de la tarde a nombre de Mateo",
    );
    expect(r.estado.registros[0]).toMatchObject({ tipo: "cita", estado: "confirmado", total: 25000 });
    expect(r.estado.registros[0].titulo).toContain("Mateo");
  });

  it("calcula cotización de varios ítems y captura barrio", () => {
    const paso1 = responderDemo(
      crearEstadoInicial("cotizaciones"),
      "necesito 10 bultos de cemento y 2 galones de pintura para Chipre",
    );
    expect(paso1.estado.registros[0]).toMatchObject({ tipo: "cotizacion", estado: "confirmado", total: 464000 });
    expect(paso1.mensajes[0].texto).toContain("$464.000");
    const paso2 = responderDemo(paso1.estado, "Ana Ruiz");
    expect(paso2.estado.registros[0].titulo).toContain("Ana Ruiz");
    expect(paso2.estado.completado).toBe(true);
  });

  it("acepta cotización libre sin inventar precios", () => {
    const r = responderDemo(crearEstadoInicial("cotizaciones"), "necesito remodelar una cocina de 12 metros");
    expect(r.estado.registros[0]).toMatchObject({ tipo: "cotizacion", estado: "en_curso" });
    expect(r.estado.registros[0].total).toBeUndefined();
    expect(r.mensajes[0].texto).toContain("no lo invento");
  });

  it("escala preguntas desconocidas, pausa el bot y permite reactivar la IA", () => {
    const r = responderDemo(crearEstadoInicial("pedidos"), "¿Aceptan criptomonedas?");
    expect(r.estado.botActivo).toBe(false);
    expect(r.estado.registros[0]).toMatchObject({ estado: "humano", titulo: "Pide una persona" });
    expect(r.eventoPanel).toBe("humano");

    const enPausa = responderDemo(r.estado, "hola");
    expect(enPausa.mensajes[0].de).toBe("sistema");

    const reactivado = reactivarBot(r.estado);
    expect(reactivado.estado.botActivo).toBe(true);
    expect(reactivado.estado.registros[0].estado).toBe("confirmado");
  });

  it("maneja confirmar sin carrito y agregar algo más sin escalar por error", () => {
    const vacio = responderDemo(crearEstadoInicial("pedidos"), "Confirmar pedido");
    expect(vacio.estado.botActivo).toBe(true);
    const conItem = responderDemo(crearEstadoInicial("pedidos"), "1 bandeja para el Cable");
    const mas = responderDemo(conItem.estado, "Agregar algo más");
    expect(mas.estado.botActivo).toBe(true);
    expect(mas.mensajes[0].texto).toContain("Bandeja paisa");
  });

  it("no responde con error a ninguno de los chips de prueba en los 3 modos", () => {
    for (const modo of modosDemo) {
      for (const chip of modo.chips) {
        const r = responderDemo(crearEstadoInicial(modo.id), chip.texto);
        expect(r.mensajes.length).toBeGreaterThan(0);
        expect(r.mensajes[0].texto.length).toBeGreaterThan(10);
      }
    }
  });
});
