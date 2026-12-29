import Image from "next/image";

/** Homenaje a Manizales tras el terremoto del 10 de agosto de 2026. La catedral se apoya en el pie de página. */
export function Homenaje() {
  return (
    <section aria-labelledby="homenaje" className="overflow-clip bg-arrebol text-noche">
      <div className="contenedor grid items-end gap-x-16 gap-y-8 pt-14 md:grid-cols-[1.1fr_.9fr]">
        <div className="max-md:text-center md:self-center md:pb-14">
          <h2 id="homenaje" className="titulo-2">
            Nuestra catedral sigue en pie. <span className="block">Juntos volvemos a crecer.</span>
          </h2>
          <p className="mt-4 max-w-[48ch] text-[19px] max-md:mx-auto">
            Manizales nos enseñó a levantarnos y salir adelante. Por eso ponemos la tecnología al servicio de cada negocio, para que crezcamos juntos.
          </p>
        </div>
        <Image src="/marca/catedral.svg" alt="La Catedral de Manizales, con una torre recostada sobre la torre central" width={382} height={324} className="mx-auto h-auto w-full max-w-[250px] sm:max-w-[320px] md:max-w-[382px]" />
      </div>
    </section>
  );
}
