import { Dibujo } from "./cabina";
import { sitio } from "@/lib/sitio";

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
    <section id="inicio" className="relative overflow-clip bg-arrebol text-noche min-h-[580px] sm:min-h-[640px] lg:min-h-0 lg:h-[clamp(660px,calc(100svh-70px),860px)]">
      <Paisaje />
      <div className="contenedor relative pt-6 pb-48 sm:pb-56 md:pt-8 md:pb-64 lg:flex lg:items-start lg:justify-between lg:gap-10 lg:pt-12 lg:pb-0">
        <div className="max-w-[640px] md:pt-10 lg:pt-0 lg:max-w-[680px]">
          <h1 className="text-[clamp(36px,4.6vw,60px)] lg:text-[clamp(40px,3.4vw,52px)]">Automatiza tu negocio con inteligencia artificial</h1>
          <p className="mt-4 font-titulo text-[clamp(21px,2vw,26px)] leading-tight font-bold text-cielo lg:mt-3">{sitio.eslogan}</p>
          <p className="mt-4 max-w-[36ch] text-xl font-medium lg:mt-3 lg:max-w-[58ch] lg:text-[19px]">
            Chatbots de WhatsApp y páginas web para empresas de cualquier sector. Desde Manizales, crecemos juntos con tecnología.
          </p>
        </div>
        <div className="relative z-1 mt-7 flex shrink-0 flex-wrap gap-3 max-md:flex-col max-md:items-start lg:mt-2 lg:flex-col lg:items-stretch xl:flex-row xl:items-center">
          <a href="#contacto" className="boton boton-azul">Quiero automatizar</a>
          <a href="#demo" className="boton boton-blanco">Probar demo en vivo</a>
        </div>
        <CabinaCelular />
      </div>
    </section>
  );
}
