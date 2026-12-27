"use client";

import { createContext, use, useState } from "react";
import { negocios, type Negocio } from "@/lib/negocios";
import type { ServicioId } from "@/lib/servicios";

type Valor = {
  negocio: Negocio;
  /** Tipo de negocio que la persona eligió. Vacío mientras se vea el ejemplo inicial. */
  tipoElegido: string;
  elegirNegocio: (n: Negocio) => void;
  servicioId: ServicioId;
  elegirServicio: (id: ServicioId) => void;
  detalle: string;
  escribirDetalle: (texto: string) => void;
};

const Contexto = createContext<Valor | null>(null);
const ejemplo = negocios.find((n) => n.id === "restaurante")!;

/** Une el buscador, la demostración, los servicios y el formulario: lo que se elige en uno se refleja en los demás. */
export function EstadoSitio({ children }: { children: React.ReactNode }) {
  const [elegido, elegirNegocio] = useState<Negocio | null>(null);
  const [servicioId, elegirServicio] = useState<ServicioId>("chatbot");
  const [detalle, escribirDetalle] = useState("");
  return (
    <Contexto value={{ negocio: elegido ?? ejemplo, tipoElegido: elegido?.tipo ?? "", elegirNegocio, servicioId, elegirServicio, detalle, escribirDetalle }}>
      {children}
    </Contexto>
  );
}

export function useSitio() {
  const v = use(Contexto);
  if (!v) throw new Error("useSitio va dentro de EstadoSitio");
  return v;
}
