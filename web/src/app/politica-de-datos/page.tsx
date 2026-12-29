import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { PiePagina } from "@/components/pie-pagina";
import { legal, sitio } from "@/lib/sitio";

export const metadata: Metadata = { title: "Política de datos" };

const dato = (v: string) => v || "por definir";

const secciones: [string, string[]][] = [
  ["Quién responde por tus datos", [
    `Responsable: ${dato(legal.responsable)}. NIT: ${dato(legal.nit)}. Dirección: ${dato(legal.direccion)}. Correo: ${dato(legal.correo)}.`,
  ]],
  ["Qué datos usamos", [
    "La demostración del chatbot no guarda ni envía lo que escribes.",
    ...(sitio.avisosPorCorreo ? ["Si envías una solicitud en el formulario o por el asistente de la página, recibimos por correo tu nombre, tu número de WhatsApp, tu tipo de negocio y lo que nos cuentes. Solo se envía si lo autorizas."] : []),
    "Si nos escribes por WhatsApp, recibimos tu número, tu nombre de perfil y lo que nos cuentes de tu negocio.",
  ]],
  ["Para qué los usamos", [
    "Para responderte, preparar una cotización, prestar el servicio si lo contratas y cumplir obligaciones legales. No vendemos tus datos.",
    "Solo te enviaremos publicidad si la autorizas, y puedes retirar ese permiso cuando quieras.",
  ]],
  ["Los datos de los clientes de cada negocio", [
    "Cuando un negocio usa los servicios de ManiBot, ese negocio es el responsable de los datos de sus clientes y ManiBot los trata por encargo suyo, según el contrato.",
    "Si escribiste a un negocio que usa ManiBot, dirige tu solicitud a ese negocio. Le ayudaremos a atenderla.",
  ]],
  ["Con quién se comparten", [
    "Usamos proveedores para prestar el servicio: WhatsApp (Meta), alojamiento de la página y de servidores, envío de correos e inteligencia artificial. Pueden procesar datos fuera de Colombia.",
  ]],
  ["Tus derechos", [
    "Puedes conocer, actualizar, corregir y pedir que borremos tus datos, solicitar prueba de tu autorización, saber cómo los usamos y retirar el permiso.",
    `Escribe a este correo: ${dato(legal.correo)}. Respondemos las consultas en máximo 10 días hábiles y los reclamos en máximo 15 días hábiles, con las prórrogas que permite la Ley 1581 de 2012.`,
    "Si no quedas conforme, puedes acudir a la Superintendencia de Industria y Comercio.",
  ]],
  ["Cuánto tiempo los guardamos", [
    "Mientras dure la conversación comercial o el contrato, y después solo el tiempo que exija la ley.",
  ]],
];

export default function PoliticaDeDatos() {
  return (
    <>
      <header className="sticky top-0 z-20 border-b border-noche/10 bg-arrebol/95 py-3 backdrop-blur-md">
        <div className="contenedor flex items-center justify-between gap-6">
          <Link href="/"><Image src="/marca/logo.svg" alt="ManiBot, inicio" width={168} height={48} /></Link>
          <Link href="/" className="py-2 font-semibold text-noche underline underline-offset-4">Volver</Link>
        </div>
      </header>
      <main className="contenedor py-14">
        <div className="max-w-[68ch]">
          <h1 className="text-[clamp(34px,4.4vw,52px)]">Política de datos</h1>
          <p className="mt-4 text-suave">Vigente desde: {dato(legal.vigencia)}</p>
          {!legal.revisada && (
            <p className="mt-6 rounded-2xl bg-arrebol p-4 font-semibold text-noche">
              Borrador. Faltan los datos de la empresa y la revisión de un abogado.
            </p>
          )}
          {secciones.map(([titulo, parrafos]) => (
            <section key={titulo} className="mt-9">
              <h2 className="text-2xl">{titulo}</h2>
              {parrafos.map((p) => <p key={p} className="mt-3">{p}</p>)}
            </section>
          ))}
        </div>
      </main>
      <PiePagina />
    </>
  );
}
