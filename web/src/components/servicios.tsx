"use client";

import { servicios } from "@/lib/servicios";
import { Cabina } from "./cabina";
import { useSitio } from "./estado-sitio";

export function Servicios() {
  const { elegirServicio } = useSitio();
  return (
    <section id="servicios" className="franja">
      <div className="contenedor grid gap-x-20 gap-y-9 lg:grid-cols-[.75fr_1.25fr]">
        <div className="lg:sticky lg:top-28 lg:self-start">
          <h2 className="titulo-2">Lo repetitivo lo hace la tecnología</h2>
          <p className="mt-4 max-w-[46ch] text-[19px] text-suave">
            Trabajamos con micro, pequeñas y medianas empresas de cualquier sector. Empieza con un servicio y suma otros cuando los necesites.
          </p>
          <a href="#contacto" onClick={() => elegirServicio("asesoria")} className="boton boton-azul mt-6">No sé qué necesito</a>
          <Cabina ojos="guino" className="mt-8 w-[190px] max-lg:hidden" />
        </div>
        <ul className="border-t-2 border-tinta">
          {servicios.map((s) => (
            <li key={s.id} className="border-b border-linea">
              <a href="#contacto" onClick={() => elegirServicio(s.id)} className="grid items-center gap-x-7 gap-y-1 px-1 py-5 hover:bg-bruma sm:grid-cols-[1fr_auto]">
                <h3 className="text-[24px]">{s.nombre}</h3>
                <p className="max-w-[58ch] text-suave sm:row-start-2">{s.texto}</p>
                <span className="font-bold text-enlace sm:row-span-2">Me interesa</span>
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
