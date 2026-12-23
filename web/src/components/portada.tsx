import { Dibujo } from "./cabina";
import { sitio } from "@/lib/sitio";
import { Demostracion } from "./demostracion";

function Paisaje() {
  return (
    <svg viewBox="0 0 1640 624" preserveAspectRatio="xMidYMax slice" aria-hidden="true" className="absolute inset-x-0 bottom-0 h-[max(560px,38.1vw)] w-full">
      <image href="/marca/paisaje.svg" width="1640" height="624" />
      <path d="M-20 330L1660 120" stroke="#11143d" strokeWidth="7" className="max-md:hidden" />
      <g className="cabina-viaje max-md:hidden">
        <g className="cabina-vaiven">
          <g transform="scale(.8) translate(-150 -40)"><Dibujo ojos="guino" /></g>
        </g>
      </g>
    </svg>
  );
}

/** En celular el chat tapa el cable del paisaje, así que la cabina va en su propio tramo, junto a los botones. */
function CabinaCelular() {
  return (
    <svg viewBox="0 0 400 124" preserveAspectRatio="xMaxYMid meet" aria-hidden="true" className="-mt-14 -mb-3 block h-[124px] w-full overflow-visible md:hidden">
      <path d="M-600 132L1000 -68" stroke="#11143d" strokeWidth="4" />
      <g transform="translate(330 16)">
        <g className="cabina-vaiven">
          <g transform="scale(.44) translate(-150 -40)"><Dibujo ojos="guino" /></g>
        </g>
      </g>
    </svg>
  );
}

export function Portada() {
  return (
    <section id="inicio" className="relative overflow-clip bg-arrebol text-noche lg:min-h-[calc(21vw+610px)]">
      <Paisaje />
      <div className="contenedor relative grid items-start gap-x-9 gap-y-9 pt-6 pb-14 md:grid-cols-2 md:pt-8 lg:grid-cols-[1.1fr_.9fr] lg:gap-x-20">
        <div className="md:pt-10">
          <h1 className="text-[clamp(36px,4.6vw,60px)]">Un chatbot de WhatsApp para tu negocio, sea cual sea</h1>
          <p className="mt-4 font-titulo text-[clamp(21px,2vw,26px)] leading-tight font-bold text-cielo">{sitio.eslogan}</p>
          <p className="mt-4 max-w-[36ch] text-xl font-medium">
            Responde preguntas, toma pedidos, recibe citas y prepara cotizaciones. Cuando hace falta, te pasa la conversación.
          </p>
          <div className="relative z-1 mt-7 flex flex-wrap gap-3 max-md:flex-col max-md:items-start">
            <a href="#contacto" className="boton boton-azul">Quiero uno para mi negocio</a>
            <a href="#plan" className="boton boton-blanco">Ver el plan</a>
          </div>
          <CabinaCelular />
        </div>
        <Demostracion />
      </div>
    </section>
  );
}
