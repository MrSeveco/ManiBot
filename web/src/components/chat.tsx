"use client";

import { useEffect, useRef, useState } from "react";
import type { Mensaje } from "@/lib/asistente";
import { enlaceWhatsApp, sitio } from "@/lib/sitio";
import { Cabina } from "./cabina";

type Respuesta<E> = { mensajes: Mensaje[]; estado: E; opciones: string[] };

const burbuja = {
  bot: "self-start rounded-bl-[4px] bg-white",
  cliente: "self-end rounded-br-[4px] bg-cielo text-white",
};

/** Ventana de chat. La usan la demostración y el bot de ManiBot, cada uno con su propio `responder`. */
export function Chat<E>({ nombre, etiqueta, inicio, estadoInicial, opcionesInicio, responder, alCerrar, className = "" }: {
  nombre: string;
  etiqueta: string;
  inicio: Mensaje[];
  estadoInicial: E;
  opcionesInicio: string[];
  responder: (estado: E, texto: string) => Respuesta<E> | Promise<Respuesta<E>>;
  alCerrar?: () => void;
  className?: string;
}) {
  const [mensajes, setMensajes] = useState(inicio);
  const [estado, setEstado] = useState(estadoInicial);
  const [opciones, setOpciones] = useState(opcionesInicio);
  const [escribiendo, setEscribiendo] = useState(false);
  const [texto, setTexto] = useState("");
  const lista = useRef<HTMLDivElement>(null);
  const vivo = useRef(true);

  useEffect(() => {
    vivo.current = true;
    return () => { vivo.current = false; };
  }, []);
  useEffect(() => {
    if (lista.current) lista.current.scrollTop = lista.current.scrollHeight;
  }, [mensajes, escribiendo]);

  async function enviar(entrada: string) {
    const limpio = entrada.trim();
    if (!limpio || escribiendo) return;
    setTexto("");
    setMensajes((m) => [...m, { de: "cliente", texto: limpio }]);
    setEscribiendo(true);
    const [r] = await Promise.all([responder(estado, limpio), new Promise((listo) => setTimeout(listo, 650))]);
    if (!vivo.current) return;
    setMensajes((m) => [...m, ...r.mensajes]);
    setEstado(r.estado);
    setOpciones(r.opciones);
    setEscribiendo(false);
  }

  return (
    <div className={`flex flex-col overflow-hidden bg-niebla text-noche ${className}`}>
      <div className="flex items-center gap-3 bg-cielo px-4 py-3 leading-tight text-white max-sm:pt-[max(0.75rem,env(safe-area-inset-top))]">
        <Cabina cuerpo="#fff" visor="#11143d" trazo="#fff" className="w-12 shrink-0" />
        <div className="min-w-0 flex-1"><b className="block wrap-anywhere">{nombre}</b><span className="text-sm">Asistente automático</span></div>
        {alCerrar && (
          <button type="button" onClick={alCerrar} aria-label="Cerrar el chat" className="grid size-11 shrink-0 place-items-center rounded-full hover:bg-cielo-hondo">
            <svg width="18" height="18" viewBox="0 0 18 18" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" aria-hidden="true"><path d="M3 3l12 12M15 3L3 15" /></svg>
          </button>
        )}
      </div>
      <div ref={lista} role="log" aria-label={etiqueta} tabIndex={0} className="flex flex-1 flex-col gap-2 overflow-y-auto px-3.5 py-4 text-base leading-snug">
        {mensajes.map((m, i) => (
          <div key={i} className={`max-w-[86%] rounded-[18px] px-3.5 py-2.5 wrap-anywhere whitespace-pre-line ${burbuja[m.de]}`}>
            {m.texto}
            {m.enlace && (
              <a href={enlaceWhatsApp(sitio.whatsapp, typeof m.enlace === "string" ? m.enlace : "Hola, ManiBot. Vengo de la página web.")} target="_blank" rel="noopener" className="mt-1 block py-2 font-bold text-cielo underline underline-offset-4">Escribir por WhatsApp</a>
            )}
          </div>
        ))}
        {escribiendo && (
          <div className="flex gap-1.5 self-start rounded-[18px] rounded-bl-[4px] bg-white px-4 py-3.5" aria-label="Escribiendo">
            {[0, 1, 2].map((i) => <span key={i} className="punto size-2 rounded-full bg-cielo" style={{ animationDelay: `${i * 0.16}s` }} />)}
          </div>
        )}
      </div>
      <div className="flex flex-wrap gap-2 px-3.5 pb-2.5">
        {opciones.map((o) => (
          <button key={o} type="button" onClick={() => enviar(o)} className="min-h-11 rounded-[22px] border-2 border-cielo bg-white px-3.5 text-[15px] font-semibold text-cielo hover:bg-[#dfe5ff]">{o}</button>
        ))}
      </div>
      <form className="flex gap-2 bg-white p-2.5 max-sm:pb-[max(0.625rem,env(safe-area-inset-bottom))]" onSubmit={(e) => { e.preventDefault(); enviar(texto); }}>
        <input value={texto} onChange={(e) => setTexto(e.target.value)} maxLength={300} autoComplete="off"
          aria-label="Escribe un mensaje" placeholder="Escribe un mensaje"
          className="min-h-12 w-full min-w-0 rounded-2xl bg-niebla px-4 text-base scheme-light placeholder:text-[#5a5f8f]" />
        <button className="boton boton-azul min-h-12 px-4.5 py-2">Enviar</button>
      </form>
    </div>
  );
}
