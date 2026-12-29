"use client";

import { useEffect, useRef, useState } from "react";
import { ASISTENTE_INICIAL, asistir, menuAsistente, type EstadoAsistente } from "@/lib/asistente";
import { enviarSolicitud } from "@/lib/solicitud";
import { Cabina } from "./cabina";
import { Chat } from "./chat";

async function responder(estado: EstadoAsistente, texto: string) {
  const r = asistir(estado, texto);
  if (!r.enviar) return r;
  const enviado = await enviarSolicitud(r.enviar);
  return {
    ...r,
    mensajes: [enviado
      ? { de: "bot" as const, texto: "¡Listo! Recibimos tu solicitud y te escribiremos por WhatsApp." }
      : { de: "bot" as const, texto: "No pude enviar tu solicitud. Escríbenos por WhatsApp y la tomamos por ahí.", enlace: true }],
  };
}

/** El asistente de ManiBot, siempre a la mano en la esquina. Al cerrarlo se conserva la conversación. */
export function BotManiBot() {
  const [abierto, setAbierto] = useState(false);
  const [usado, setUsado] = useState(false);
  const panel = useRef<HTMLDivElement>(null);
  const boton = useRef<HTMLButtonElement>(null);

  function cerrar() {
    setAbierto(false);
    requestAnimationFrame(() => boton.current?.focus());
  }
  useEffect(() => {
    if (!abierto) return;
    // Solo enfoca en escritorio: en celular evita que el teclado tape la conversación al abrir.
    if (window.matchMedia("(pointer: fine)").matches) panel.current?.querySelector("input")?.focus();
    // En el documento: al tocar una opción, el foco puede quedar fuera del panel.
    const tecla = (e: KeyboardEvent) => e.key === "Escape" && cerrar();
    document.addEventListener("keydown", tecla);
    return () => document.removeEventListener("keydown", tecla);
  }, [abierto]);

  return (
    <>
      {usado && (
        <div ref={panel} role="dialog" aria-label="Asistente de ManiBot" hidden={!abierto}
          className="fixed right-4 bottom-4 z-40 w-[min(400px,calc(100vw-32px))] rounded-[28px] shadow-[0_18px_50px_rgb(17_20_61/.45)] max-sm:inset-0 max-sm:w-full max-sm:rounded-none max-sm:shadow-none">
          <Chat
            nombre="ManiBot"
            etiqueta="Conversación con ManiBot"
            inicio={[{ de: "bot", texto: "¡Hola! Soy el asistente automático de ManiBot. Te cuento qué hacemos o recibo tu solicitud." }]}
            estadoInicial={ASISTENTE_INICIAL}
            opcionesInicio={menuAsistente}
            responder={responder}
            alCerrar={cerrar}
            className="h-[min(620px,calc(100dvh-32px))] rounded-[28px] max-sm:h-dvh max-sm:rounded-none"
          />
        </div>
      )}
      {!abierto && (
        <button ref={boton} type="button" onClick={() => { setUsado(true); setAbierto(true); }}
          className="fixed right-4 bottom-[max(1rem,env(safe-area-inset-bottom))] z-30 flex min-h-14 items-center gap-2 rounded-full bg-noche px-1.5 py-1.5 font-bold text-white shadow-[0_8px_24px_rgb(17_20_61/.4)] hover:bg-[#23285f] sm:pr-5 sm:pl-2.5">
          <Cabina ojos="guino" cuerpo="#fff" visor="#11143d" trazo="#fff" className="w-11" />
          <span className="max-sm:sr-only">¿Te ayudo?</span>
        </button>
      )}
    </>
  );
}
