import { Dibujo } from "./cabina";
import { sitio } from "@/lib/sitio";

function Paisaje() {
  return (
    <svg viewBox="0 0 1640 624" preserveAspectRatio="xMidYMax slice" aria-hidden="true" className="absolute inset-x-0 bottom-0 h-[clamp(250px,60vw,400px)] w-full md:h-[max(460px,38.1vw)] lg:h-[max(560px,38.1vw)]">
      <image href="/marca/paisaje.svg" width="1640" height="624" />
      <g transform="translate(0 48)" className="max-md:hidden">
        <path d="M-20 330L1660 120" stroke="#11143d" strokeWidth="7" />
        <g className="cabina-viaje">
          <g className="cabina-vaiven">
            <g transform="scale(.8) translate(-150 -40)"><Dibujo ojos="guino" /></g>
          </g>
        </g>
      </g>
    </svg>
  );
}

/** En celular el chat tapa el cable del paisaje, así que la cabina va en su propio tramo, junto a los botones. */
function CabinaCelular() {
  return (
    <svg viewBox="0 0 400 124" preserveAspectRatio="xMaxYMid meet" aria-hidden="true" className="mt-2 block h-[108px] w-full overflow-visible md:hidden">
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
    <section id="inicio" className="relative overflow-clip bg-arrebol text-noche min-h-[540px] sm:min-h-[600px] md:h-[clamp(560px,calc(100svh-70px),720px)] lg:min-h-0 lg:h-[clamp(660px,calc(100svh-70px),860px)]">
      <Paisaje />
      <div className="contenedor relative pt-6 pb-[clamp(210px,50vw,310px)] md:flex md:items-center md:justify-between md:gap-8 md:pt-8 md:pb-0 lg:gap-12">
        <div className="max-w-[640px] md:max-w-[420px] lg:max-w-[650px]">
          <h1 className="text-[clamp(34px,4.6vw,60px)] md:text-[clamp(34px,3.8vw,46px)] lg:text-[clamp(40px,3.4vw,52px)]">Automatiza tu negocio con inteligencia artificial</h1>
          <p className="mt-3 font-titulo text-[clamp(20px,2vw,26px)] leading-tight font-bold text-cielo">{sitio.eslogan}</p>
          <p className="mt-3 max-w-[36ch] text-[18px] font-medium md:text-[17px] lg:max-w-[56ch] lg:text-[19px]">
            Chatbots de WhatsApp y páginas web para empresas de cualquier sector. Desde Manizales, crecemos juntos con tecnología.
          </p>
        </div>
        <div className="relative z-1 mt-6 md:mt-0 md:w-[250px] md:shrink-0 lg:w-[310px]">
          <p className="hidden text-[12px] font-bold tracking-[0.08em] text-cielo uppercase md:block">
            Empieza en 1 minuto
          </p>
          <p className="mt-0.5 hidden font-titulo text-[17px] leading-tight font-extrabold text-noche md:block lg:text-[18px]">
            ¿Cómo quieres conocer ManiBot?
          </p>
          <div className="flex flex-col gap-2.5 sm:flex-row md:mt-3.5 md:flex-col md:items-stretch">
            <a href="#contacto" className="boton boton-azul w-full justify-center gap-2 sm:w-auto md:min-h-[44px] md:w-full md:justify-between md:px-5">
              <span>Quiero automatizar</span>
              <svg viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className="hidden size-4 md:block">
                <path d="M4 10h12M11 5l5 5-5 5" />
              </svg>
            </a>
            <a href="#demo" className="boton boton-blanco w-full justify-center gap-2 sm:w-auto md:min-h-[44px] md:w-full md:justify-between md:px-5">
              <span>Probar demo en vivo</span>
              <svg viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className="hidden size-4 md:block">
                <path d="M10 4v12M5 11l5 5 5-5" />
              </svg>
            </a>
          </div>
        </div>
        <CabinaCelular />
      </div>
    </section>
  );
}
