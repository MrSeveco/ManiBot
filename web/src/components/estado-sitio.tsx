"use client";

import { createContext, use, useState } from "react";
import type { ServicioId } from "@/lib/servicios";

type Valor = {
  servicioId: ServicioId;
  elegirServicio: (id: ServicioId) => void;
};

const Contexto = createContext<Valor | null>(null);

/** Comparte el servicio elegido entre la sección de servicios y el formulario de contacto. */
export function EstadoSitio({ children }: { children: React.ReactNode }) {
  const [servicioId, elegirServicio] = useState<ServicioId>("chatbot");
  return (
    <Contexto value={{ servicioId, elegirServicio }}>
      {children}
    </Contexto>
  );
}

export function useSitio() {
  const v = use(Contexto);
  if (!v) throw new Error("useSitio va dentro de EstadoSitio");
  return v;
}
