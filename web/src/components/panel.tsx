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

type MensajeConId = MensajeDemo & { id: number };

const badgeEstado: Record<EstadoTicket, { texto: string; clase: string }> = {
  en_curso: { texto: "En curso", clase: "bg-bruma text-tinta" },
  confirmado: { texto: "Confirmado", clase: "bg-[#dcfce7] text-[#14532d]" },
  humano: { texto: "Pide una persona", clase: "bg-arrebol text-noche" },
};

const barrasAudio = [6, 12, 18, 10, 22, 14, 8, 20, 16, 10, 24, 12, 8, 16, 12, 6];

/** Altura común del chat y del panel: cómoda en celulares bajos y simétrica en escritorio. */
const ALTURA = "h-[clamp(410px,64svh,560px)] lg:h-[600px]";

function horaActual() {
  return new Intl.DateTimeFormat("es-CO", { hour: "numeric", minute: "2-digit" }).format(new Date());
}

function IconoMicrofono({ className = "size-4" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.1" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className={className}>
      <rect x="9" y="3" width="6" height="11" rx="3" />
      <path d="M5 10a7 7 0 0 0 14 0M12 17v4" />
    </svg>
  );
}

function BurbujaAudio({ duracion, transcripcion, transcribiendo }: { duracion: string; transcripcion: string; transcribiendo: boolean }) {
  return (
    <div className="w-[min(240px,64vw)]">
      <div className="flex items-center gap-2.5">
        <span className="grid size-8 shrink-0 place-items-center rounded-full bg-white/20">
          <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className="size-4">
            <path d="M8 5.5v13l10-6.5-10-6.5Z" />
          </svg>
        </span>
        <div className="flex h-6 min-w-0 flex-1 items-center justify-between" aria-hidden="true">
          {barrasAudio.map((h, i) => (
            <span key={i} className="w-[3px] rounded-full bg-white/85" style={{ height: `${h}px` }} />
          ))}
        </div>
        <span className="shrink-0 text-[12px] font-semibold opacity-90">{duracion}</span>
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
  const [mensajes, setMensajes] = useState<MensajeConId[]>(() => [{ id: 1, de: "bot", texto: obtenerModo("pedidos").saludo }]);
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
  const hayRegistros = estado.registros.length > 0;

  return (
    <section id="demo" className="franja bg-bruma">
      <div className="contenedor">
        <div className="max-w-[60ch]">
          <h2 className="titulo-2">Pruébalo en vivo: cliente y dueño a la vez</h2>
          <p className="mt-4 text-[19px] text-suave">
            Escribe como un cliente y mira cómo el asistente responde y actualiza el panel del negocio al instante.
          </p>
        </div>

        {/* Controles: tipo de atención + mensajes de prueba */}
        <div className="mt-8 flex flex-col gap-x-6 gap-y-4 lg:flex-row lg:items-center lg:justify-between">
          <div>
            <div role="tablist" aria-label="Tipo de atención para probar" className="grid grid-cols-3 gap-1 rounded-full border-2 border-linea bg-tarjeta p-1 sm:inline-grid">
              {modosDemo.map((m) => {
                const activo = m.id === modoId;
                return (
                  <button
                    key={m.id}
                    type="button"
                    role="tab"
                    aria-selected={activo}
                    onClick={() => cambiarModo(m.id)}
                    className={`min-h-11 rounded-full px-2 text-[13px] font-bold transition-colors min-[380px]:px-4 min-[380px]:text-[15px] sm:px-6 ${
                      activo ? "bg-cielo text-white" : "text-tinta hover:bg-bruma"
                    }`}
                  >
                    {m.etiqueta}
                  </button>
                );
              })}
            </div>
            <p className="mt-2 pl-1 text-[14px] text-suave">Ejemplo: {modo.rubro.toLowerCase()}</p>
          </div>

          <div className="min-w-0">
            <p className="mb-2 text-[14px] font-bold text-suave">Prueba en 1 toque</p>
            <div className="-mx-1 flex gap-2 overflow-x-auto px-1 pb-1 pr-6 [mask-image:linear-gradient(to_right,black_88%,transparent)] [scrollbar-width:none] sm:flex-wrap sm:overflow-visible sm:pr-1 sm:[mask-image:none] [&::-webkit-scrollbar]:hidden">
              {modo.chips.map((chip) => (
                <button
                  key={chip.etiqueta}
                  type="button"
                  disabled={escribiendo}
                  onClick={() => enviar(chip.texto, chip.esAudio ? { duracion: chip.duracion ?? "0:06" } : undefined)}
                  className="inline-flex min-h-10 shrink-0 items-center gap-1.5 whitespace-nowrap rounded-full border-2 border-linea bg-tarjeta px-4 text-[14px] font-semibold text-tinta transition-colors hover:border-cielo hover:text-enlace disabled:opacity-50"
                >
                  {chip.esAudio && <IconoMicrofono className="size-4 text-atardecer" />}
                  <span>{chip.etiqueta}</span>
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Alternar vista en celular y tableta */}
        <div className="mt-5 grid grid-cols-2 gap-1 rounded-full border-2 border-linea bg-tarjeta p-1 lg:hidden">
          <button
            type="button"
            onClick={() => setVistaMovil("chat")}
            className={`min-h-11 rounded-full text-[15px] font-bold transition-colors ${
              vistaMovil === "chat" ? "bg-cielo text-white" : "text-tinta"
            }`}
          >
            Chat del cliente
          </button>
          <button
            type="button"
            onClick={() => {
              setVistaMovil("panel");
              setNovedadPanel(false);
            }}
            className={`inline-flex min-h-11 items-center justify-center gap-2 rounded-full text-[15px] font-bold transition-colors ${
              vistaMovil === "panel" ? "bg-noche text-white" : "text-tinta"
            }`}
          >
            <span>Panel del dueño</span>
            {hayRegistros && (
              <span
                className={`inline-flex h-5 min-w-5 items-center justify-center rounded-full px-1.5 text-[12px] font-bold ${
                  novedadPanel ? "bg-atardecer text-noche" : vistaMovil === "panel" ? "bg-white/20 text-white" : "bg-bruma text-tinta"
                }`}
              >
                {estado.registros.length}
              </span>
            )}
          </button>
        </div>

        {/* Chat del cliente + panel del dueño con la misma altura */}
        <div className="mt-5 grid gap-5 lg:grid-cols-2">
          <div
            className={`${vistaMovil === "chat" ? "flex" : "hidden"} ${ALTURA} min-h-0 flex-col overflow-hidden rounded-3xl border-2 border-linea bg-niebla text-noche lg:flex`}
          >
            <div className="flex shrink-0 items-center gap-3 bg-cielo px-4 py-3 text-white">
              <Cabina ojos={estado.botActivo ? "normal" : "piensa"} cuerpo="#fff" visor="#11143d" trazo="#fff" className="w-10 shrink-0" />
              <div className="min-w-0 flex-1 leading-tight">
                <b className="block truncate text-[16px]">{modo.negocio}</b>
                <span className="inline-flex items-center gap-1.5 text-[13px] text-white/90">
                  <span className={`size-2 shrink-0 rounded-full ${estado.botActivo ? "bg-[#4ade80]" : "bg-arrebol"}`} aria-hidden="true" />
                  <span className="truncate">{estado.botActivo ? "Asistente automático" : "En pausa: atiende una persona"}</span>
                </span>
              </div>
              <button
                type="button"
                onClick={() => cambiarModo(modoId)}
                className="min-h-9 shrink-0 rounded-full bg-white/15 px-3.5 text-[13px] font-semibold transition-colors hover:bg-white/25"
              >
                Reiniciar
              </button>
            </div>

            <div
              ref={listaRef}
              role="log"
              aria-label={`Conversación de prueba con ${modo.negocio}`}
              tabIndex={0}
              className="flex min-h-0 flex-1 flex-col gap-2.5 overflow-y-auto overscroll-contain px-4 py-4 text-[15px] leading-snug"
            >
              {mensajes.map((m) => {
                if (m.de === "sistema") {
                  return (
                    <div key={m.id} className="self-center rounded-full bg-arrebol px-3.5 py-1.5 text-center text-[13px] leading-snug font-semibold text-noche">
                      {m.texto}
                    </div>
                  );
                }
                return (
                  <div
                    key={m.id}
                    className={`max-w-[85%] rounded-[18px] px-3.5 py-2.5 wrap-anywhere whitespace-pre-line ${
                      m.de === "cliente"
                        ? "self-end rounded-br-[4px] bg-cielo text-white"
                        : "self-start rounded-bl-[4px] bg-white text-noche"
                    }`}
                  >
                    {m.audio ? (
                      <BurbujaAudio duracion={m.audio.duracion} transcripcion={m.audio.transcripcion} transcribiendo={transcribiendoId === m.id} />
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

            {novedadPanel && vistaMovil === "chat" && (
              <div className="flex shrink-0 items-center justify-between gap-2 bg-arrebol px-4 py-2 text-[13px] font-bold text-noche lg:hidden">
                <span>✓ Actualizado en el panel</span>
                <button
                  type="button"
                  onClick={() => {
                    setVistaMovil("panel");
                    setNovedadPanel(false);
                  }}
                  className="shrink-0 underline underline-offset-2"
                >
                  Ver panel →
                </button>
              </div>
            )}

            {opciones.length > 0 && (
              <div className="flex shrink-0 gap-2 overflow-x-auto px-4 pr-8 pb-3 [mask-image:linear-gradient(to_right,black_88%,transparent)] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
                {opciones.map((op) => (
                  <button
                    key={op}
                    type="button"
                    disabled={escribiendo}
                    onClick={() => enviar(op)}
                    className="min-h-10 shrink-0 whitespace-nowrap rounded-full border-2 border-cielo bg-white px-4 text-[14px] font-semibold text-cielo transition-colors hover:bg-[#dfe5ff] disabled:opacity-50"
                  >
                    {op}
                  </button>
                ))}
              </div>
            )}

            <form
              className="flex shrink-0 items-center gap-2 border-t border-[#c9d1fb] bg-white p-2.5"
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
                className="min-h-11 w-full min-w-0 rounded-full bg-niebla px-4 text-[16px] text-noche scheme-light placeholder:text-[#5a5f8f]"
              />
              {chipAudio && (
                <button
                  type="button"
                  disabled={escribiendo}
                  title={`Probar nota de voz (${chipAudio.duracion ?? "0:06"})`}
                  aria-label={`Probar nota de voz (${chipAudio.duracion ?? "0:06"})`}
                  onClick={() => enviar(chipAudio.texto, { duracion: chipAudio.duracion ?? "0:06" })}
                  className="grid size-11 shrink-0 place-items-center rounded-full bg-niebla text-noche transition-colors hover:bg-[#dfe5ff] hover:text-cielo disabled:opacity-50"
                >
                  <IconoMicrofono className="size-5" />
                </button>
              )}
              <button
                disabled={escribiendo || !texto.trim()}
                aria-label="Enviar mensaje"
                className="grid size-11 shrink-0 place-items-center rounded-full bg-cielo text-white transition-colors hover:bg-cielo-hondo disabled:opacity-50"
              >
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className="size-5">
                  <path d="M5 12h14M13 6l6 6-6 6" />
                </svg>
              </button>
            </form>
          </div>

          <div
            className={`${vistaMovil === "panel" ? "flex" : "hidden"} ${ALTURA} min-h-0 flex-col overflow-hidden rounded-3xl border-2 bg-tarjeta transition-colors duration-300 lg:flex ${
              destello ? "border-atardecer" : "border-linea"
            }`}
          >
            <div className="flex shrink-0 items-center justify-between gap-3 bg-noche px-5 py-3.5 text-white">
              <div className="flex min-w-0 items-center gap-2.5">
                <span className="size-2.5 shrink-0 rounded-full bg-atardecer" aria-hidden="true" />
                <span className="truncate font-titulo text-[17px] font-bold">Panel del negocio</span>
              </div>
              <span className="shrink-0 text-[13px] font-semibold text-white/80">
                {hayRegistros ? `${estado.registros.length} ${estado.registros.length === 1 ? "registro" : "registros"}` : "En espera"}
              </span>
            </div>

            {!estado.botActivo && (
              <div className="flex shrink-0 flex-wrap items-center justify-between gap-x-4 gap-y-2 bg-arrebol px-5 py-3 text-noche">
                <p className="text-[14px] leading-snug font-bold">El bot se pausó y te avisó para que respondas tú.</p>
                <button
                  type="button"
                  onClick={manejarReactivar}
                  className="min-h-9 shrink-0 rounded-full bg-noche px-4 text-[13px] font-bold text-white transition-colors hover:bg-[#23285f]"
                >
                  Reactivar IA
                </button>
              </div>
            )}

            <div className="flex min-h-0 flex-1 flex-col overflow-y-auto overscroll-contain p-4 sm:p-5">
              {!hayRegistros ? (
                <div className="my-auto flex flex-col items-center px-4 py-6 text-center">
                  <Cabina ojos="normal" className="w-16" />
                  <p className="mt-3 font-titulo text-[19px] leading-tight font-bold text-tinta">Aquí sigues al mando</p>
                  <p className="mt-1.5 max-w-[32ch] text-[15px] text-suave">
                    Cada pedido, cita, cotización o alerta del chat aparece aquí en vivo.
                  </p>
                </div>
              ) : (
                <ul className="space-y-3" aria-live="polite">
                  {estado.registros.map((r) => {
                    const badge = badgeEstado[r.estado];
                    return (
                      <li key={r.id} className="rounded-2xl border-2 border-linea bg-fondo p-4">
                        <div className="flex flex-wrap items-center justify-between gap-2">
                          <span className={`inline-flex rounded-full px-3 py-0.5 text-[12px] font-bold ${badge.clase}`}>{badge.texto}</span>
                          <span className="text-[12px] font-semibold text-suave">{r.hora}</span>
                        </div>
                        <h3 className="mt-2.5 text-[18px] leading-tight text-tinta">{r.titulo}</h3>
                        <p className="mt-1.5 text-[14px] leading-relaxed whitespace-pre-line text-suave">{r.detalle}</p>
                        {typeof r.total === "number" && (
                          <div className="mt-3 flex items-baseline justify-between gap-3 border-t border-linea pt-2.5">
                            <span className="text-[13px] font-semibold text-suave">Total de referencia</span>
                            <span className="font-titulo text-[20px] font-extrabold text-tinta">{pesos(r.total)}</span>
                          </div>
                        )}
                      </li>
                    );
                  })}
                </ul>
              )}
            </div>

            <div className="flex shrink-0 flex-wrap items-center justify-between gap-x-4 gap-y-2.5 border-t-2 border-linea px-5 py-3.5">
              <p className="text-[15px] leading-snug font-semibold text-tinta">
                {estado.completado ? "¡Así de fácil lo ven tus clientes!" : "¿Te imaginas esto en tu WhatsApp?"}
              </p>
              <a href="#contacto" onClick={() => elegirServicio("chatbot")} className="boton boton-azul min-h-10 px-5 py-2 text-[14px]">
                Lo quiero en mi WhatsApp
              </a>
            </div>
          </div>
        </div>

        <p className="mt-4 text-[14px] text-suave">
          Demostración con negocios y precios de ejemplo. Funciona en tu navegador y no envía ni guarda datos. Los precios salen del catálogo del negocio, no de la IA.
        </p>
      </div>
    </section>
  );
}
