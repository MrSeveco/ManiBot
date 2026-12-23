"use client";

import { useEffect, useRef, useState } from "react";
import { ESTADO_INICIAL, listaCatalogo, opcionesMenu, responder, type Estado, type Mensaje } from "@/lib/motor";
import { negocios, type Negocio } from "@/lib/negocios";
import { Cabina } from "./cabina";
import { useSitio } from "./estado-sitio";

const inicio = (n: Negocio): Mensaje[] => [
  { de: "bot", texto: `¡Hola! Soy el asistente automático de ${n.nombre}. ¿En qué te ayudo?` },
  { de: "cliente", texto: n.verCatalogo },
  { de: "bot", texto: listaCatalogo(n) },
];

const burbuja = {
  bot: "self-start rounded-bl-[4px] bg-white",
  cliente: "self-end rounded-br-[4px] bg-cielo text-white",
  aviso: "self-center bg-arrebol text-center text-sm",
};

function Chat({ negocio }: { negocio: Negocio }) {
  const [mensajes, setMensajes] = useState(() => inicio(negocio));
  const [estado, setEstado] = useState<Estado>(ESTADO_INICIAL);
  const [opciones, setOpciones] = useState(() => opcionesMenu(negocio));
  const [escribiendo, setEscribiendo] = useState(false);
  const [texto, setTexto] = useState("");
  const lista = useRef<HTMLDivElement>(null);
  const espera = useRef<ReturnType<typeof setTimeout>>(undefined);

  useEffect(() => () => clearTimeout(espera.current), []);
  useEffect(() => {
    if (lista.current) lista.current.scrollTop = lista.current.scrollHeight;
  }, [mensajes, escribiendo]);

  function enviar(entrada: string) {
    const limpio = entrada.trim();
    if (!limpio || escribiendo) return;
    setTexto("");
    setMensajes((m) => [...m, { de: "cliente", texto: limpio }]);
    setEscribiendo(true);
    const r = responder(negocio, estado, limpio);
    espera.current = setTimeout(() => {
      setMensajes((m) => [...m, ...r.mensajes]);
      setEstado(r.estado);
      setOpciones(r.opciones);
      setEscribiendo(false);
    }, 650);
  }

  return (
    <div className="rounded-[40px] bg-noche p-2.5">
      <div className="flex h-[clamp(440px,88svh,560px)] flex-col overflow-hidden rounded-[31px] bg-niebla">
        <div className="flex items-center gap-3 bg-cielo px-4 py-3 leading-tight text-white">
          <Cabina cuerpo="#fff" visor="#11143d" trazo="#fff" className="w-12 shrink-0" />
          <div><b className="block">{negocio.nombre}</b><span className="text-sm">Asistente automático</span></div>
        </div>
        <div ref={lista} role="log" aria-label="Conversación de muestra" tabIndex={0} className="flex flex-1 flex-col gap-2 overflow-y-auto px-3.5 py-4 text-base leading-snug">
          {mensajes.map((m, i) => (
            <div key={i} className={`max-w-[86%] rounded-[18px] px-3.5 py-2.5 wrap-anywhere whitespace-pre-line ${burbuja[m.de]}`}>{m.texto}</div>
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
        <form className="flex gap-2 bg-white p-2.5" onSubmit={(e) => { e.preventDefault(); enviar(texto); }}>
          <input id="mensaje" value={texto} onChange={(e) => setTexto(e.target.value)} maxLength={200} autoComplete="off"
            aria-label="Escribe un mensaje" placeholder="Escribe un mensaje"
            className="min-h-12 w-full min-w-0 rounded-2xl bg-niebla px-4 text-base scheme-light placeholder:text-[#5a5f8f]" />
          <button className="boton boton-azul min-h-12 px-4.5 py-2">Enviar</button>
        </form>
      </div>
    </div>
  );
}

export function Demostracion() {
  const { negocioId, elegirNegocio } = useSitio();
  const negocio = negocios.find((n) => n.id === negocioId) ?? negocios[0];
  return (
    <div id="demo" className="mx-auto w-full max-w-[430px] min-w-0">
      <label className="mb-3 block font-bold">
        Pruébalo con un negocio como el tuyo
        <select id="tipo" value={negocio.id} onChange={(e) => elegirNegocio(e.target.value)} className="campo campo-lista border-2 border-noche font-semibold">
          {negocios.map((n) => <option key={n.id} value={n.id}>{n.tipo}</option>)}
        </select>
      </label>
      <Chat key={negocio.id} negocio={negocio} />
      <p className="mt-2.5 rounded-[14px] bg-arrebol px-3.5 py-2 text-sm font-semibold">Demostración con negocios y precios de ejemplo. No envía nada.</p>
    </div>
  );
}
