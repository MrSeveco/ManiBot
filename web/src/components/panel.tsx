"use client";

import { useEffect, useRef, useState } from "react";
import {
  crearEstadoInicial,
  modosDemo,
  obtenerModo,
  opcionesIniciales,
  reactivarBot,
  responderDemo,
  type EstadoDemo,
  type EstadoTicket,
  type MensajeDemo,
  type ModoDemoId,
} from "@/lib/demo";
import { pesos } from "@/lib/sitio";
import { Cabina } from "./cabina";
import { useSitio } from "./estado-sitio";

const badgeEstado: Record<EstadoTicket, { texto: string; clase: string }> = {
  en_curso: { texto: "En curso", clase: "bg-bruma text-tinta" },
  confirmado: { texto: "Confirmado", clase: "bg-[#dcfce7] text-[#14532d]" },
  humano: { texto: "Pide una persona", clase: "bg-arrebol text-noche" },
};

const barrasAudio = [6, 12, 18, 10, 22, 14, 8, 20, 16, 10, 24, 12, 8, 16, 12, 6];

function horaActual() {
  return new Intl.DateTimeFormat("es-CO", { hour: "numeric", minute: "2-digit" }).format(new Date());
}

function BurbujaAudio({ duracion, transcripcion, transcribiendo }: { duracion: string; transcripcion: string; transcribiendo: boolean }) {
  return (
    <div className="min-w-[210px]">
      <div className="flex items-center gap-2.5">
        <span className="grid size-8 shrink-0 place-items-center rounded-full bg-white/20">
          <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className="size-4">
            <path d="M8 5.5v13l10-6.5-10-6.5Z" />
          </svg>
        </span>
        <div className="flex h-6 flex-1 items-center gap-[3px]" aria-hidden="true">
          {barrasAudio.map((h, i) => (
            <span key={i} className="w-[3px] rounded-full bg-white/85" style={{ height: `${h}px` }} />
          ))}
        </div>
        <span className="text-[12px] font-semibold opacity-90">{duracion}</span>
      </div>
      <p className="mt-2 border-t border-white/20 pt-1.5 text-[13px] italic opacity-95">
        {transcribiendo ? "Transcribiendo nota de voz…" : `«${transcripcion}»`}
      </p>
    </div>
  );
}

/** Sección interactiva que une el chatbot de ejemplo con el panel del negocio en tiempo real. */
export function Panel() {
  const { elegirServicio } = useSitio();
  const [modoId, setModoId] = useState<ModoDemoId>("pedidos");
  const modo = obtenerModo(modoId);

  const [estado, setEstado] = useState<EstadoDemo>(() => crearEstadoInicial("pedidos"));
  const [mensajes, setMensajes] = useState<(MensajeDemo & { id: number })[]>(() => [{ id: 1, de: "bot", texto: obtenerModo("pedidos").saludo }]);
  const [opciones, setOpciones] = useState<string[]>(() => opcionesIniciales(obtenerModo("pedidos")));
  const [texto, setTexto] = useState("");
  const [escribiendo, setEscribiendo] = useState(false);
  const [transcribiendoId, setTranscribiendoId] = useState<number | null>(null);
  const [vistaMovil, setVistaMovil] = useState<"chat" | "panel">("chat");
  const [novedadPanel, setNovedadPanel] = useState(false);
  const [destello, setDestello] = useState(false);

  const listaRef = useRef<HTMLDivElement>(null);
  const nextId = useRef(2);
  const timerIds = useRef<number[]>([]);
  const vivo = useRef(true);

  useEffect(() => {
    vivo.current = true;
    const timers = timerIds.current;
    return () => {
      vivo.current = false;
      timers.forEach((id) => window.clearTimeout(id));
      timers.length = 0;
    };
  }, []);

  useEffect(() => {
    if (listaRef.current) listaRef.current.scrollTop = listaRef.current.scrollHeight;
  }, [mensajes, escribiendo]);

  function limpiarTimers() {
    timerIds.current.forEach((id) => window.clearTimeout(id));
    timerIds.current = [];
  }

  function cambiarModo(nuevoId: ModoDemoId) {
    limpiarTimers();
    const nuevoModo = obtenerModo(nuevoId);
    setModoId(nuevoId);
    setEstado(crearEstadoInicial(nuevoId));
    setMensajes([{ id: nextId.current++, de: "bot", texto: nuevoModo.saludo }]);
    setOpciones(opcionesIniciales(nuevoModo));
    setTexto("");
    setEscribiendo(false);
    setTranscribiendoId(null);
    setNovedadPanel(false);
    setDestello(false);
    setVistaMovil("chat");
  }

  function esperar(ms: number) {
    return new Promise<void>((resolve) => {
      const id = window.setTimeout(resolve, ms);
      timerIds.current.push(id);
    });
  }

  async function enviar(entrada: string, audio?: { duracion: string }) {
    const limpio = entrada.trim();
    if (!limpio || escribiendo) return;

    setTexto("");
    setEscribiendo(true);

    if (audio) {
      const idMsg = nextId.current++;
      setMensajes((prev) => [
        ...prev,
        { id: idMsg, de: "cliente", texto: limpio, audio: { duracion: audio.duracion, transcripcion: limpio } },
      ]);
      setTranscribiendoId(idMsg);
      await esperar(700);
      if (!vivo.current) return;
      setTranscribiendoId(null);
    } else {
      setMensajes((prev) => [...prev, { id: nextId.current++, de: "cliente", texto: limpio }]);
    }

    await esperar(550);
    if (!vivo.current) return;

    const r = responderDemo(estado, limpio, horaActual());
    setMensajes((prev) => [...prev, ...r.mensajes.map((m) => ({ ...m, id: nextId.current++ }))]);
    setEstado(r.estado);
    setOpciones(r.opciones);
    setEscribiendo(false);

    if (r.eventoPanel) {
      setDestello(true);
      const id = window.setTimeout(() => {
        if (vivo.current) setDestello(false);
      }, 1200);
      timerIds.current.push(id);
      if (vistaMovil === "chat") setNovedadPanel(true);
    }
  }

  function manejarReactivar() {
    const r = reactivarBot(estado);
    setEstado(r.estado);
    setMensajes((prev) => [...prev, ...r.mensajes.map((m) => ({ ...m, id: nextId.current++ }))]);
    setOpciones(r.opciones);
  }

  const chipAudio = modo.chips.find((c) => c.esAudio);

  return (
    <section id="demo" className="franja bg-bruma">
      <div className="contenedor">
        <div className="max-w-[68ch]">
          <h2 className="titulo-2">Pruébalo en vivo: cliente y dueño a la vez</h2>
          <p className="mt-4 text-[19px] text-suave">
            Elige un tipo de atención y escribe un mensaje real o prueba una nota de voz. Mira cómo el asistente responde y actualiza tu panel al instante.
          </p>
        </div>

        {/* Selector de 3 modos universales */}
        <div role="tablist" aria-label="Tipo de atención para probar" className="mt-8 grid gap-3 sm:grid-cols-3">
          {modosDemo.map((m) => {
            const activo = m.id === modoId;
            return (
              <button
                key={m.id}
                type="button"
                role="tab"
                aria-selected={activo}
                onClick={() => cambiarModo(m.id)}
                className={`rounded-[20px] border-2 px-5 py-3.5 text-left transition-colors ${
                  activo
                    ? "border-cielo bg-cielo text-white"
                    : "border-linea bg-tarjeta text-tinta hover:border-cielo"
                }`}
              >
                <span className="block font-titulo text-[20px] font-bold leading-tight">{m.etiqueta}</span>
                <span className={`mt-1 block text-[14px] ${activo ? "text-white/90" : "text-suave"}`}>
                  {m.rubro}
                </span>
              </button>
            );
          })}
        </div>

        {/* Chips de prueba rápida en 1 toque */}
        <div className="mt-5 flex flex-wrap items-center gap-2">
          <span className="mr-1 text-[14px] font-bold text-suave">Prueba en 1 toque:</span>
          {modo.chips.map((chip) => (
            <button
              key={chip.etiqueta}
              type="button"
              disabled={escribiendo}
              onClick={() => enviar(chip.texto, chip.esAudio ? { duracion: chip.duracion ?? "0:06" } : undefined)}
              className="inline-flex min-h-9 items-center gap-1.5 rounded-full border border-linea bg-tarjeta px-3.5 py-1.5 text-[14px] font-semibold text-tinta transition-colors hover:border-cielo hover:text-enlace disabled:opacity-50"
            >
              {chip.esAudio && (
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.1" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className="size-4 text-atardecer">
                  <rect x="9" y="3" width="6" height="11" rx="3" />
                  <path d="M5 10a7 7 0 0 0 14 0M12 17v4" />
                </svg>
              )}
              <span>{chip.etiqueta}</span>
            </button>
          ))}
        </div>

        {/* Selector de vista en móvil/tablet */}
        <div className="mt-5 grid grid-cols-2 gap-2 rounded-full border-2 border-linea bg-tarjeta p-1 lg:hidden">
          <button
            type="button"
            onClick={() => setVistaMovil("chat")}
            className={`min-h-10 rounded-full text-[15px] font-bold transition-colors ${
              vistaMovil === "chat" ? "bg-cielo text-white" : "text-tinta"
            }`}
          >
            Chat cliente
          </button>
          <button
            type="button"
            onClick={() => {
              setVistaMovil("panel");
              setNovedadPanel(false);
            }}
            className={`inline-flex min-h-10 items-center justify-center gap-2 rounded-full text-[15px] font-bold transition-colors ${
              vistaMovil === "panel" ? "bg-noche text-white" : "text-tinta"
            }`}
          >
            <span>Panel dueño</span>
            {estado.registros.length > 0 && (
              <span className={`inline-flex h-5 min-w-5 items-center justify-center rounded-full px-1.5 text-[12px] font-bold ${
                novedadPanel ? "bg-atardecer text-noche" : vistaMovil === "panel" ? "bg-white/20 text-white" : "bg-bruma text-tinta"
              }`}>
                {estado.registros.length}
              </span>
            )}
          </button>
        </div>

        {/* Espacio principal: chat cliente + panel en vivo */}
        <div className="mt-5 grid gap-5 lg:grid-cols-[1.08fr_.92fr] lg:items-stretch">
          {/* Chat del cliente */}
          <div className={`${vistaMovil === "chat" ? "flex" : "hidden"} flex-col overflow-hidden rounded-[26px] border-2 border-linea bg-niebla text-noche lg:flex`}>
            <div className="flex items-center gap-3 bg-cielo px-4 py-3 text-white">
              <Cabina ojos={estado.botActivo ? "normal" : "piensa"} cuerpo="#fff" visor="#11143d" trazo="#fff" className="w-11 shrink-0" />
              <div className="min-w-0 flex-1 leading-tight">
                <b className="block truncate text-[16px]">{modo.negocio}</b>
                <span className="inline-flex items-center gap-1.5 text-[13px] text-white/90">
                  <span className={`size-2 rounded-full ${estado.botActivo ? "bg-[#4ade80]" : "bg-arrebol"}`} aria-hidden="true" />
                  {estado.botActivo ? "IA activa · asistente automático" : "En pausa · atiende una persona"}
                </span>
              </div>
              <button
                type="button"
                onClick={() => cambiarModo(modoId)}
                className="shrink-0 rounded-full bg-white/15 px-3 py-1.5 text-[13px] font-semibold transition-colors hover:bg-white/25"
              >
                Reiniciar
              </button>
            </div>

            <div
              ref={listaRef}
              role="log"
              aria-label={`Conversación de prueba con ${modo.negocio}`}
              tabIndex={0}
              className="flex h-[370px] flex-col gap-2.5 overflow-y-auto px-4 py-4 text-[15px] leading-snug sm:h-[410px]"
            >
              {mensajes.map((m) => {
                if (m.de === "sistema") {
                  return (
                    <div key={m.id} className="self-center rounded-full bg-arrebol px-3.5 py-1.5 text-center text-[13px] font-semibold text-noche">
                      {m.texto}
                    </div>
                  );
                }
                return (
                  <div
                    key={m.id}
                    className={`max-w-[88%] rounded-[18px] px-3.5 py-2.5 wrap-anywhere whitespace-pre-line ${
                      m.de === "cliente"
                        ? "self-end rounded-br-[4px] bg-cielo text-white"
                        : "self-start rounded-bl-[4px] bg-white text-noche"
                    }`}
                  >
                    {m.audio ? (
                      <BurbujaAudio
                        duracion={m.audio.duracion}
                        transcripcion={m.audio.transcripcion}
                        transcribiendo={transcribiendoId === m.id}
                      />
                    ) : (
                      m.texto
                    )}
                  </div>
                );
              })}

              {escribiendo && transcribiendoId === null && (
                <div className="flex gap-1.5 self-start rounded-[18px] rounded-bl-[4px] bg-white px-4 py-3.5" aria-label="Escribiendo">
                  {[0, 1, 2].map((i) => (
                    <span key={i} className="punto size-2 rounded-full bg-cielo" style={{ animationDelay: `${i * 0.16}s` }} />
                  ))}
                </div>
              )}
            </div>

            {opciones.length > 0 && (
              <div className="flex flex-wrap gap-2 px-3.5 pb-2.5">
                {opciones.map((op) => (
                  <button
                    key={op}
                    type="button"
                    disabled={escribiendo}
                    onClick={() => enviar(op)}
                    className="min-h-9 rounded-full border-2 border-cielo bg-white px-3.5 text-[14px] font-semibold text-cielo transition-colors hover:bg-[#dfe5ff] disabled:opacity-50"
                  >
                    {op}
                  </button>
                ))}
              </div>
            )}

            <form
              className="flex items-center gap-2 border-t border-[#c9d1fb] bg-white p-2.5"
              onSubmit={(e) => {
                e.preventDefault();
                enviar(texto);
              }}
            >
              <input
                value={texto}
                onChange={(e) => setTexto(e.target.value)}
                maxLength={240}
                autoComplete="off"
                aria-label="Escribe como un cliente"
                placeholder="Escribe como un cliente…"
                className="min-h-11 w-full min-w-0 rounded-2xl bg-niebla px-3.5 text-[15px] text-noche scheme-light placeholder:text-[#5a5f8f]"
              />
              {chipAudio && (
                <button
                  type="button"
                  disabled={escribiendo}
                  title={`Probar nota de voz (${chipAudio.duracion ?? "0:06"})`}
                  aria-label={`Probar nota de voz (${chipAudio.duracion ?? "0:06"})`}
                  onClick={() => enviar(chipAudio.texto, { duracion: chipAudio.duracion ?? "0:06" })}
                  className="grid size-11 shrink-0 place-items-center rounded-2xl border border-[#c9d1fb] bg-niebla text-noche transition-colors hover:border-cielo hover:text-cielo disabled:opacity-50"
                >
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.1" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className="size-5">
                    <rect x="9" y="3" width="6" height="11" rx="3" />
                    <path d="M5 10a7 7 0 0 0 14 0M12 17v4" />
                  </svg>
                </button>
              )}
              <button disabled={escribiendo || !texto.trim()} className="boton boton-azul min-h-11 px-4 py-2 text-[15px] disabled:opacity-50">
                Enviar
              </button>
            </form>
          </div>

          {/* Panel del dueño en vivo */}
          <div
            className={`${vistaMovil === "panel" ? "flex" : "hidden"} flex-col overflow-hidden rounded-[26px] border-2 bg-tarjeta transition-shadow lg:flex ${
              destello ? "border-atardecer ring-2 ring-atardecer/40" : "border-linea"
            }`}
          >
            <div className="flex items-center justify-between bg-noche px-5 py-3.5 text-white">
              <div className="flex items-center gap-2.5">
                <span className="size-2.5 rounded-full bg-atardecer" aria-hidden="true" />
                <span className="font-titulo text-[17px] font-bold">Panel del negocio</span>
              </div>
              <span className="text-[13px] font-semibold text-white/80">
                {estado.registros.length
                  ? `${estado.registros.length} ${estado.registros.length === 1 ? "registro" : "registros"}`
                  : "En espera"}
              </span>
            </div>

            {!estado.botActivo && (
              <div className="flex flex-wrap items-center justify-between gap-3 bg-arrebol px-5 py-3 text-noche">
                <p className="text-[14px] font-bold">
                  Bot en pausa: te avisó para que responda una persona.
                </p>
                <button
                  type="button"
                  onClick={manejarReactivar}
                  className="boton bg-noche min-h-9 px-4 py-1.5 text-[13px] text-white hover:bg-[#23285f]"
                >
                  Reactivar IA
                </button>
              </div>
            )}

            <div className="flex flex-1 flex-col gap-4 p-5">
              {estado.registros.length === 0 ? (
                <div className="flex flex-1 flex-col items-center justify-center rounded-[20px] border-2 border-dashed border-linea px-5 py-8 text-center">
                  <Cabina ojos="normal" className="w-16" />
                  <p className="mt-3 font-titulo text-[19px] font-bold text-tinta">Aquí sigues al mando</p>
                  <p className="mt-1.5 max-w-[30ch] text-[15px] text-suave">
                    Cada pedido, cita, cotización o alerta del chat aparece en vivo en esta vista.
                  </p>
                </div>
              ) : (
                <ul className="space-y-3" aria-live="polite">
                  {estado.registros.map((r) => {
                    const badge = badgeEstado[r.estado];
                    return (
                      <li key={r.id} className="rounded-[20px] border-2 border-linea bg-fondo p-4">
                        <div className="flex flex-wrap items-center justify-between gap-2">
                          <span className={`inline-flex rounded-full px-3 py-0.5 text-[12px] font-bold ${badge.clase}`}>
                            {badge.texto}
                          </span>
                          <span className="text-[12px] font-semibold text-suave">{r.hora}</span>
                        </div>
                        <h3 className="mt-2.5 text-[19px] text-tinta">{r.titulo}</h3>
                        <p className="mt-1.5 text-[14px] leading-relaxed text-suave whitespace-pre-line">{r.detalle}</p>
                        {typeof r.total === "number" && (
                          <div className="mt-3 flex items-baseline justify-between border-t border-linea pt-2.5">
                            <span className="text-[13px] font-semibold text-suave">Total de referencia</span>
                            <span className="font-titulo text-[21px] font-extrabold text-tinta">{pesos(r.total)}</span>
                          </div>
                        )}
                      </li>
                    );
                  })}
                </ul>
              )}

              <ul className="list-disc space-y-1.5 pl-5 text-[14px] text-suave marker:text-atardecer">
                <li>Tomas una conversación y el bot se detiene al instante.</li>
                <li>Los precios salen de tu catálogo, nunca los inventa la IA.</li>
              </ul>

              <div className="mt-auto flex flex-wrap items-center justify-between gap-3 border-t border-linea pt-4">
                <p className="text-[15px] font-semibold text-tinta">
                  {estado.completado
                    ? "¡Así de fácil funciona para tus clientes!"
                    : "¿Te imaginas esto en tu WhatsApp?"}
                </p>
                <a
                  href="#contacto"
                  onClick={() => elegirServicio("chatbot")}
                  className="boton boton-azul min-h-10 px-5 py-2 text-[14px]"
                >
                  Quiero esto en mi WhatsApp
                </a>
              </div>
            </div>
          </div>
        </div>

        <p className="mt-4 text-[14px] text-suave">
          Demostración interactiva con negocios y precios de ejemplo. Funciona en tu navegador y no envía ni guarda datos.
        </p>
      </div>
    </section>
  );
}
