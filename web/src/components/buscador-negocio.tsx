"use client";

import { useId, useRef, useState } from "react";
import { buscarNegocios, mismoTipo, otroNegocio, type Negocio } from "@/lib/negocios";

/** Buscador de tipos de negocio. Si no aparece el que se busca, se puede usar lo que se escribió. */
export function BuscadorNegocio({ etiqueta, valor, alElegir, className = "" }: {
  etiqueta: string; valor: string; alElegir: (n: Negocio) => void; className?: string;
}) {
  const id = useId();
  const campo = useRef<HTMLInputElement>(null);
  /** null: el campo muestra lo elegido. Un texto: la persona está buscando. */
  const [texto, setTexto] = useState<string | null>(null);
  const [activo, setActivo] = useState(0);
  const abierto = texto !== null;

  const hallados = buscarNegocios(texto ?? "");
  const propio = texto?.trim() && !hallados.some((n) => mismoTipo(n, texto)) ? otroNegocio(texto) : null;
  const opciones = propio ? [...hallados, propio] : hallados;

  function elegir(n: Negocio | undefined) {
    if (!n) return;
    setTexto(null);
    alElegir(n);
  }
  function mover(a: number) {
    setActivo(a);
    document.getElementById(`${id}-${a}`)?.scrollIntoView({ block: "nearest" });
  }
  function tecla(e: React.KeyboardEvent) {
    if (e.key === "Escape" && abierto) { e.stopPropagation(); setTexto(null); }
    else if (e.key === "Enter" && abierto) { e.preventDefault(); elegir(opciones[activo]); }
    else if (e.key === "ArrowDown" || e.key === "ArrowUp") {
      e.preventDefault();
      if (!abierto) { setTexto(""); setActivo(0); }
      else mover((activo + (e.key === "ArrowDown" ? 1 : -1) + opciones.length) % opciones.length);
    }
  }

  return (
    <div className={`relative scroll-mt-4 ${className}`} onBlur={(e) => !e.currentTarget.contains(e.relatedTarget) && setTexto(null)}>
      <label htmlFor={`${id}-campo`} className="block font-bold">{etiqueta}</label>
      <div className="relative mt-1.5">
        <input ref={campo} id={`${id}-campo`} role="combobox" aria-expanded={abierto} aria-controls={`${id}-lista`} aria-autocomplete="list"
          aria-activedescendant={abierto && opciones.length ? `${id}-${activo}` : undefined} autoComplete="off" maxLength={60}
          placeholder={valor || "Escribe tu tipo de negocio"} value={texto ?? valor}
          onFocus={(e) => {
            setTexto("");
            setActivo(0);
            // En celular sube el campo, para que la lista quepa debajo.
            if (window.innerWidth < 768) e.currentTarget.parentElement?.parentElement?.scrollIntoView({ block: "start" });
          }} onClick={() => !abierto && setTexto("")}
          onChange={(e) => { setTexto(e.target.value); setActivo(0); }} onKeyDown={tecla}
          className="campo mt-0 border-2 border-noche pr-14 font-semibold placeholder:text-[#5a5f8f] min-[420px]:pr-[116px]" />
        <button type="button" aria-label="Buscar negocio" onClick={() => (texto?.trim() ? elegir(opciones[activo]) : campo.current?.focus())}
          className="boton boton-azul absolute inset-y-1 right-1 min-h-0 gap-2 rounded-xl px-3 py-0 text-[15px] min-[420px]:px-3.5">
          <svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" aria-hidden="true"><circle cx="7" cy="7" r="5" /><path d="M11 11l3.5 3.5" /></svg>
          <span className="max-[420px]:hidden">Buscar</span>
        </button>
      </div>
      {abierto && (
        <ul id={`${id}-lista`} role="listbox" aria-label={etiqueta} className="absolute inset-x-0 top-full z-20 mt-1.5 max-h-[300px] overflow-y-auto rounded-2xl border-2 border-noche bg-white p-1.5 text-base text-noche scheme-light">
          {opciones.map((n, i) => (
            <li key={n.id} id={`${id}-${i}`} role="option" aria-selected={i === activo} onMouseDown={(e) => e.preventDefault()} onClick={() => elegir(n)} onMouseMove={() => i !== activo && setActivo(i)}
              className={`cursor-pointer rounded-xl px-3 py-2.5 leading-tight ${i === activo ? "bg-niebla" : ""}`}>
              {n === propio
                ? <><b className="block wrap-anywhere">Usar «{n.tipo}»</b><span className="text-sm">{hallados.length ? "Si ninguno es el tuyo" : "No está en la lista, pero también lo hacemos"}</span></>
                : <><span className="block font-semibold">{n.tipo}</span><span className="text-sm text-[#4a4e78]">{n.grupo}</span></>}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
