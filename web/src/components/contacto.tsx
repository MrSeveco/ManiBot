"use client";

import Image from "next/image";
import { useState } from "react";
import { negocios } from "@/lib/negocios";
import { enlaceWhatsApp, sitio } from "@/lib/sitio";

const redactar = (tipo: string) =>
  `Hola, ManiBot. ${tipo === "Otro" ? "Tengo un negocio" : `Tengo este tipo de negocio: ${tipo.toLowerCase()},`} y quiero un chatbot de WhatsApp.`;

export function Contacto() {
  const [tipo, setTipo] = useState(negocios[0].tipo);
  const [propio, setPropio] = useState<string | null>(null);
  const [aviso, setAviso] = useState("");
  const mensaje = propio ?? redactar(tipo);

  async function copiar() {
    try {
      await navigator.clipboard.writeText(mensaje);
      setAviso("Mensaje copiado.");
    } catch {
      setAviso("No se pudo copiar. Selecciona el texto y cópialo.");
    }
  }

  return (
    <section id="contacto" className="franja bg-cielo text-white">
      <div className="contenedor grid items-center gap-x-16 gap-y-9 lg:grid-cols-[1.1fr_.9fr]">
        <Image src="/marca/eslogan.svg" alt={sitio.eslogan} width={1400} height={1000} className="h-auto w-full" />
        <div>
          <h2 className="titulo-2">Cuéntanos de tu negocio</h2>
          <label className="mt-5 block font-bold">
            ¿Qué tipo de negocio tienes?
            <select id="contacto-tipo" value={tipo} onChange={(e) => setTipo(e.target.value)} className="campo campo-lista">
              {[...negocios.map((n) => n.tipo), "Otro"].map((t) => <option key={t}>{t}</option>)}
            </select>
          </label>
          <label className="mt-4 block font-bold">
            Tu mensaje
            <textarea id="contacto-mensaje" rows={4} value={mensaje} onChange={(e) => setPropio(e.target.value)} className="campo" />
          </label>
          {sitio.whatsapp ? (
            <a href={enlaceWhatsApp(sitio.whatsapp, mensaje)} target="_blank" rel="noopener" className="boton boton-blanco mt-5">Escribir por WhatsApp</a>
          ) : (
            <button type="button" onClick={copiar} className="boton boton-blanco mt-5">Copiar mensaje</button>
          )}
          <p role="status" className="mt-3 font-semibold">{aviso || (sitio.whatsapp ? "" : "Borrador: falta poner el número de WhatsApp de ManiBot.")}</p>
        </div>
      </div>
    </section>
  );
}
