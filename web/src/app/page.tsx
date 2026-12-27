import { Contacto } from "@/components/contacto";
import { EstadoSitio } from "@/components/estado-sitio";
import { Encabezado } from "@/components/encabezado";
import { Homenaje } from "@/components/homenaje";
import { ListaNegocios } from "@/components/lista-negocios";
import { Panel } from "@/components/panel";
import { Pasos } from "@/components/pasos";
import { PiePagina } from "@/components/pie-pagina";
import { Piezas } from "@/components/piezas";
import { Plan } from "@/components/plan";
import { Portada } from "@/components/portada";
import { Preguntas } from "@/components/preguntas";
import { Servicios } from "@/components/servicios";

export default function Inicio() {
  return (
    <EstadoSitio>
      <Encabezado />
      <main>
        <Portada />
        <Servicios />
        <section id="negocios" className="franja bg-bruma">
          <div className="contenedor">
            <h2 className="titulo-2">El chatbot se acomoda a cada negocio</h2>
            <p className="mt-4 max-w-[60ch] text-[19px] text-suave">
              Elige uno y conversa con él. Si el tuyo no está, se arma con las mismas piezas.
            </p>
            <ListaNegocios />
            <Piezas />
          </div>
        </section>
        <Pasos />
        <Panel />
        <Plan />
        <Preguntas />
        <Contacto />
        <Homenaje />
      </main>
      <PiePagina />
    </EstadoSitio>
  );
}
