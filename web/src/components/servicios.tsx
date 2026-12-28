"use client";

import { servicios } from "@/lib/servicios";
import { useSitio } from "./estado-sitio";

export function Servicios() {
  const { elegirServicio } = useSitio();
  return (
    <section id="servicios" className="franja">
      <div className="contenedor">
        <h2 className="titulo-2 max-w-[20ch]">Tecnología para que tu negocio crezca</h2>
        <p className="mt-4 max-w-[60ch] text-[19px] text-suave">
          Trabajamos con micro, pequeñas y medianas empresas de cualquier sector. Tú nos cuentas qué necesitas y nosotros nos encargamos de todo.
        </p>
        <div className="mt-10 grid gap-x-16 gap-y-10 border-t-2 border-tinta pt-8 md:grid-cols-2">
          {servicios.map((s) => (
            <div key={s.id} className="flex flex-col items-start">
              <h3 className="text-[clamp(26px,2.6vw,34px)]">{s.nombre}</h3>
              <p className="mt-3 mb-6 max-w-[50ch] text-[19px] text-suave">{s.texto}</p>
              <a href="#contacto" onClick={() => elegirServicio(s.id)} className="boton boton-azul mt-auto">{s.accion}</a>
            </div>
          ))}
        </div>
        <div className="mt-14 flex flex-wrap items-center justify-between gap-x-10 gap-y-6 rounded-[26px] bg-arrebol p-6 text-noche sm:p-9">
          <div className="max-w-[60ch]">
            <h3 className="text-[clamp(26px,2.6vw,34px)]">¿Buscas una automatización diferente?</h3>
            <p className="mt-3 text-[19px]">Escríbenos qué tarea te quita tiempo. La analizamos y te decimos si la podemos hacer.</p>
          </div>
          <a href="#contacto-formulario" onClick={() => elegirServicio("otra")} className="boton boton-azul shrink-0">Contar mi idea</a>
        </div>
      </div>
    </section>
  );
}
