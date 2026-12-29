"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { opcionesServicio, redactar, type ServicioId } from "@/lib/servicios";
import { enlaceWhatsApp, sitio } from "@/lib/sitio";
import { enviarSolicitud, validar } from "@/lib/solicitud";
import { useSitio } from "./estado-sitio";

function LogoWhatsApp() {
  return (
    <svg viewBox="0 0 24 24" fill="#25d366" aria-hidden="true" className="size-6 shrink-0">
      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z" />
    </svg>
  );
}

type Estado = "listo" | "enviando" | "enviada" | "fallo";

export function Contacto() {
  const { servicioId, elegirServicio } = useSitio();
  const [tipoElegido, setTipoElegido] = useState("");
  const [detalle, escribirDetalle] = useState("");
  const [nombre, setNombre] = useState("");
  const [whatsapp, setWhatsapp] = useState("");
  const [autoriza, setAutoriza] = useState(false);
  const [estado, setEstado] = useState<Estado>("listo");
  const [error, setError] = useState("");

  async function enviar(e: React.FormEvent) {
    e.preventDefault();
    if (!sitio.avisosPorCorreo || estado === "enviando") return;
    const r = validar({ servicio: servicioId, negocio: tipoElegido, detalle, nombre, whatsapp, autoriza, origen: "formulario" });
    if ("error" in r) return setError(r.error);
    setError("");
    setEstado("enviando");
    setEstado((await enviarSolicitud(r.solicitud)) ? "enviada" : "fallo");
  }

  const enlace = (
    <a href={enlaceWhatsApp(sitio.whatsapp, redactar(servicioId, tipoElegido, detalle))} target="_blank" rel="noopener" className="boton boton-blanco w-full gap-2.5 sm:w-auto">
      <LogoWhatsApp />
      Escribir por WhatsApp
    </a>
  );

  return (
    <section id="contacto" className="franja bg-cielo text-white">
      <div className="contenedor grid items-center gap-x-16 gap-y-10 lg:grid-cols-[1.1fr_.9fr]">
        <Image src="/marca/eslogan.svg" alt={sitio.eslogan} width={1400} height={1000} className="order-2 mx-auto h-auto w-full max-w-[340px] lg:order-1 lg:max-w-none" />
        <div id="contacto-formulario" className="order-1 lg:order-2">
          <h2 className="titulo-2">Cuéntanos de tu negocio</h2>
          {estado === "enviada" ? (
            <div role="status" className="mt-5">
              <p className="text-xl font-semibold">¡Listo! Recibimos tu solicitud y te escribiremos por WhatsApp.</p>
              <button type="button" onClick={() => { setEstado("listo"); escribirDetalle(""); }} className="boton boton-blanco mt-5">Enviar otra solicitud</button>
            </div>
          ) : (
            <form noValidate onSubmit={enviar} className="mt-5 grid gap-4">
              <label className="block font-bold">
                ¿Qué necesitas?
                <select value={servicioId} onChange={(e) => elegirServicio(e.target.value as ServicioId)} className="campo campo-lista">
                  {opcionesServicio.map((s) => <option key={s.id} value={s.id}>{s.nombre}</option>)}
                </select>
              </label>
              <label className="block font-bold">
                ¿Qué tipo de negocio tienes?
                <input
                  type="text"
                  maxLength={80}
                  value={tipoElegido}
                  onChange={(e) => setTipoElegido(e.target.value)}
                  placeholder="Por ejemplo: ferretería, restaurante, boutique…"
                  className="campo"
                />
              </label>
              <label className="block font-bold">
                {servicioId === "otra" ? "¿Qué quieres automatizar?" : "Cuéntanos más (opcional)"}
                <textarea rows={3} maxLength={1500} value={detalle} onChange={(e) => escribirDetalle(e.target.value)} className="campo" />
              </label>
              {sitio.avisosPorCorreo && (
                <>
                  <div className="grid gap-4 sm:grid-cols-2">
                    <label className="block font-bold">Tu nombre<input autoComplete="name" maxLength={80} value={nombre} onChange={(e) => setNombre(e.target.value)} className="campo" /></label>
                    <label className="block font-bold">Tu WhatsApp<input type="tel" autoComplete="tel" maxLength={25} value={whatsapp} onChange={(e) => setWhatsapp(e.target.value)} className="campo" /></label>
                  </div>
                  <label className="flex items-start gap-3">
                    <input type="checkbox" checked={autoriza} onChange={(e) => setAutoriza(e.target.checked)} className="mt-0.5 size-6 shrink-0 accent-noche" />
                    <span>Autorizo a ManiBot a usar estos datos para contactarme, según la <Link href="/politica-de-datos/" className="font-semibold underline underline-offset-4">política de datos</Link>.</span>
                  </label>
                </>
              )}
              <p role="alert" className="font-semibold empty:hidden">
                {error || (estado === "fallo" ? "No pudimos enviar tu solicitud. Escríbenos por WhatsApp: el mensaje ya está listo." : "")}
              </p>
              <div className="flex flex-wrap gap-3">
                {sitio.avisosPorCorreo && estado !== "fallo" && <button className="boton w-full bg-noche text-white hover:bg-[#23285f] sm:w-auto">{estado === "enviando" ? "Enviando…" : "Enviar solicitud"}</button>}
                {enlace}
              </div>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}
