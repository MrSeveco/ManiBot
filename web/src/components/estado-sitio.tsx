"use client";

import type { ServicioId } from "@/lib/servicios";
import { createContext, use, useState } from "react";

type Valor = {
  negocioId: string;
  elegirNegocio: (id: string) => void;
  servicioId: ServicioId;
  elegirServicio: (id: ServicioId) => void;
};

const Contexto = createContext<Valor | null>(null);

/** Une la lista de negocios con la demostración, y la de servicios con el formulario de contacto. */
export function EstadoSitio({ children }: { children: React.ReactNode }) {
  const [negocioId, elegirNegocio] = useState("restaurante");
  const [servicioId, elegirServicio] = useState<ServicioId>("chatbot");
  return <Contexto value={{ negocioId, elegirNegocio, servicioId, elegirServicio }}>{children}</Contexto>;
}

export function useSitio() {
  const v = use(Contexto);
  if (!v) throw new Error("useSitio va dentro de EstadoSitio");
  return v;
}
