"use client";

import { grupos } from "@/lib/mas-negocios";
import { negocios, type Negocio } from "@/lib/negocios";
import { BuscadorNegocio } from "./buscador-negocio";
import { useSitio } from "./estado-sitio";

const MUESTRA = 4;

export function ListaNegocios() {
  const { tipoElegido, elegirNegocio } = useSitio();
  function probar(n: Negocio) {
    elegirNegocio(n);
    document.getElementById("demo")?.scrollIntoView({ block: "center" });
  }
  return (
    <>
      <BuscadorNegocio grande etiqueta="¿Cuál es tu negocio?" valor={tipoElegido} alElegir={probar} className="mt-8 max-w-[560px]" />
      <ul className="mt-10 border-t-2 border-tinta">
        {grupos.map((g) => {
          const delGrupo = negocios.filter((n) => n.grupo === g);
          return (
            <li key={g} className="grid items-center gap-x-7 gap-y-2 border-b border-linea px-1 py-3.5 md:grid-cols-[.8fr_2fr]">
              <h3 className="text-[21px]">{g}</h3>
              <div className="flex flex-wrap items-center gap-x-5">
                {delGrupo.slice(0, MUESTRA).map((n) => (
                  <button key={n.id} type="button" onClick={() => probar(n)} className="min-h-11 text-left font-semibold text-enlace underline-offset-4 hover:underline">{n.tipo}</button>
                ))}
                {delGrupo.length > MUESTRA && <span className="text-suave">y {delGrupo.length - MUESTRA} más</span>}
              </div>
            </li>
          );
        })}
      </ul>
    </>
  );
}
