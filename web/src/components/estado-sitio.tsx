"use client";

import { createContext, use, useState } from "react";

type Valor = {
  negocioId: string;
  elegirNegocio: (id: string) => void;
};

const Contexto = createContext<Valor | null>(null);

/** Une la lista de negocios con la demostración: lo que se elige en una se refleja en la otra. */
export function EstadoSitio({ children }: { children: React.ReactNode }) {
  const [negocioId, elegirNegocio] = useState("restaurante");
  return <Contexto value={{ negocioId, elegirNegocio }}>{children}</Contexto>;
}

export function useSitio() {
  const v = use(Contexto);
  if (!v) throw new Error("useSitio va dentro de EstadoSitio");
  return v;
}
