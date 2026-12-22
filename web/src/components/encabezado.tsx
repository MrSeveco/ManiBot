import Image from "next/image";

const enlaces = [
  ["#negocios", "Negocios"],
  ["#pasos", "Cómo funciona"],
  ["#plan", "Plan"],
  ["#preguntas", "Preguntas"],
];

export function Encabezado() {
  return (
    <header className="z-20 bg-arrebol text-noche [@media(min-width:768px)_and_(min-height:500px)]:sticky top-0">
      <div className="contenedor flex flex-wrap items-center justify-between gap-x-4 gap-y-2 lg:gap-x-7 py-4">
        <a href="#inicio" className="shrink-0"><Image src="/marca/logo.svg" alt="ManiBot" width={168} height={48} priority className="h-auto w-[168px] max-[359px]:w-[136px]" /></a>
        <nav aria-label="Secciones" className="order-3 flex w-full justify-between gap-3 overflow-x-auto text-[15px] font-semibold max-[359px]:text-[13px] lg:text-[17px] md:order-none md:ml-auto md:w-auto md:gap-4 lg:gap-6">
          {enlaces.map(([href, texto]) => (
            <a key={href} href={href} className="shrink-0 py-2.5 underline-offset-4 hover:underline">{texto}</a>
          ))}
        </nav>
        <a href="#contacto" className="boton boton-azul min-h-11 px-5 py-2">Contacto</a>
      </div>
    </header>
  );
}
