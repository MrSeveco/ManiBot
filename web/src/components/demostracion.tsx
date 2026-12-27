"use client";

import { ESTADO_INICIAL, listaCatalogo, opcionesMenu, responder, type Mensaje } from "@/lib/motor";
import type { Negocio } from "@/lib/negocios";
import { BuscadorNegocio } from "./buscador-negocio";
import { Chat } from "./chat";
import { useSitio } from "./estado-sitio";

const inicio = (n: Negocio): Mensaje[] => [
  { de: "bot", texto: `¡Hola! Soy el asistente automático de ${n.nombre}. ¿En qué te ayudo?` },
  { de: "cliente", texto: n.verCatalogo },
  { de: "bot", texto: listaCatalogo(n) },
];

export function Demostracion() {
  const { negocio, elegirNegocio } = useSitio();
  return (
    <div id="demo" className="mx-auto w-full max-w-[430px] min-w-0">
      <BuscadorNegocio etiqueta="Pruébalo con un negocio como el tuyo" valor={negocio.tipo} alElegir={elegirNegocio} className="mb-3" />
      <div className="rounded-[40px] bg-noche p-2.5">
        <Chat
          key={negocio.id}
          nombre={negocio.nombre === "tu negocio" ? negocio.tipo : negocio.nombre}
          etiqueta="Conversación de muestra"
          inicio={inicio(negocio)}
          estadoInicial={ESTADO_INICIAL}
          opcionesInicio={opcionesMenu(negocio)}
          responder={(estado, texto) => responder(negocio, estado, texto)}
          className="h-[clamp(440px,88svh,560px)] rounded-[31px]"
        />
      </div>
      <p className="mt-2.5 rounded-[14px] bg-arrebol px-3.5 py-2 text-sm font-semibold">Demostración con negocios y precios de ejemplo. No envía nada.</p>
    </div>
  );
}
