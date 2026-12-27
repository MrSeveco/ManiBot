"use client";

import { negocios } from "@/lib/negocios";
import { useSitio } from "./estado-sitio";

export function ListaNegocios() {
  const { elegirNegocio } = useSitio();
  function probar(id: string) {
    elegirNegocio(id);
    document.getElementById("demo")?.scrollIntoView({ block: "center" });
    document.getElementById("tipo")?.focus({ preventScroll: true });
  }
  return (
    <ul className="mt-9 border-t-2 border-tinta">
      {negocios.map((n) => (
        <li key={n.id} className="border-b border-linea">
          <button type="button" onClick={() => probar(n.id)} className="grid w-full items-center gap-x-7 gap-y-1 px-1 py-4 text-left hover:bg-tarjeta sm:grid-cols-[1fr_1.6fr_auto]">
            <b className="font-titulo text-[22px] leading-tight font-extrabold">{n.tipo}</b>
            <span>{n.resumen}</span>
            <span className="font-bold text-enlace">Probar</span>
          </button>
        </li>
      ))}
    </ul>
  );
}
