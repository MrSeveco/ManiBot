"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";

const enlaces = [
  ["#servicios", "Servicios"],
  ["#negocios", "Chatbot"],
  ["#plan", "Plan"],
  ["#preguntas", "Preguntas"],
] as const;

export function Encabezado() {
  const [abierto, setAbierto] = useState(false);
  const cabecera = useRef<HTMLElement>(null);
  const botonMenu = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!abierto) return;
    const alTecla = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setAbierto(false);
        botonMenu.current?.focus();
      }
    };
    const alClicFuera = (e: PointerEvent) => {
      if (cabecera.current && !cabecera.current.contains(e.target as Node)) setAbierto(false);
    };
    const alAgrandar = () => {
      if (window.innerWidth >= 768) setAbierto(false);
    };
    document.addEventListener("keydown", alTecla);
    document.addEventListener("pointerdown", alClicFuera);
    window.addEventListener("resize", alAgrandar);
    return () => {
      document.removeEventListener("keydown", alTecla);
      document.removeEventListener("pointerdown", alClicFuera);
      window.removeEventListener("resize", alAgrandar);
    };
  }, [abierto]);

  return (
    <header ref={cabecera} className="sticky top-0 z-30 border-b border-noche/10 bg-arrebol/95 text-noche backdrop-blur-md">
      <div className="contenedor flex items-center justify-between gap-3 py-2.5 md:gap-6 md:py-3">
        <a href="#inicio" onClick={() => setAbierto(false)} className="shrink-0 rounded-lg py-0.5">
          <Image
            src="/marca/logo.svg"
            alt="ManiBot"
            width={168}
            height={48}
            priority
            className="h-auto w-[126px] min-[380px]:w-[146px] md:w-[158px]"
          />
        </a>

        <nav aria-label="Secciones" className="hidden items-center gap-1 md:ml-auto md:flex lg:gap-2">
          {enlaces.map(([href, texto]) => (
            <a
              key={href}
              href={href}
              className="shrink-0 rounded-full px-3.5 py-2 text-[15px] font-semibold transition-colors hover:bg-noche/8 lg:px-4 lg:text-[16px]"
            >
              {texto}
            </a>
          ))}
        </nav>

        <div className="flex shrink-0 items-center gap-2">
          <a
            href="#contacto"
            onClick={() => setAbierto(false)}
            className="boton boton-azul min-h-10 px-3.5 py-1.5 text-[14px] min-[380px]:px-5 min-[380px]:text-[15px] md:min-h-11 md:px-6"
          >
            Contacto
          </a>
          <button
            ref={botonMenu}
            type="button"
            aria-expanded={abierto}
            aria-controls="menu-movil"
            aria-label={abierto ? "Cerrar menú" : "Abrir menú"}
            onClick={() => setAbierto((v) => !v)}
            className="grid size-10 place-items-center rounded-full border border-noche/15 bg-white/55 text-noche transition-colors hover:bg-white md:hidden"
          >
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" aria-hidden="true" className="size-5">
              {abierto ? (
                <path d="M6 6l12 12M18 6L6 18" />
              ) : (
                <path d="M4 7h16M4 12h16M4 17h16" />
              )}
            </svg>
          </button>
        </div>
      </div>

      {abierto && (
        <nav
          id="menu-movil"
          aria-label="Secciones"
          className="absolute inset-x-0 top-full border-t border-noche/10 border-b border-b-noche/15 bg-arrebol shadow-[0_14px_30px_rgb(17_20_61/.14)] md:hidden"
        >
          <ul className="contenedor divide-y divide-noche/10 py-1.5">
            {enlaces.map(([href, texto]) => (
              <li key={href}>
                <a
                  href={href}
                  onClick={() => setAbierto(false)}
                  className="flex min-h-12 items-center justify-between py-3 font-titulo text-[18px] font-bold transition-colors hover:text-cielo"
                >
                  <span>{texto}</span>
                  <svg viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className="size-4 opacity-60">
                    <path d="M7.5 4.5l5.5 5.5-5.5 5.5" />
                  </svg>
                </a>
              </li>
            ))}
          </ul>
        </nav>
      )}
    </header>
  );
}
