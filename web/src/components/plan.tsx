import { pesos, plan } from "@/lib/sitio";

export function Plan() {
  const { precio, pruebaDias } = plan;
  return (
    <section id="plan" className="franja">
      <div className="contenedor">
        <h2 className="titulo-2">Un plan para tu chatbot, con todo lo necesario</h2>
        <div className="mt-10 grid overflow-hidden rounded-[26px] border-2 border-linea bg-tarjeta md:grid-cols-[.85fr_1.15fr]">
          <div className="flex flex-col items-start bg-cielo p-7 text-white lg:p-10">
            <h3 className="text-[28px]">{plan.nombre}</h3>
            {precio.definidos ? (
              <>
                <p className="mt-5 font-titulo text-[clamp(40px,5vw,56px)] leading-none font-extrabold tracking-tight">{pesos(precio.mes)}</p>
                <p className="mt-2">al mes, con {precio.conversaciones} conversaciones</p>
                <p className="mt-1">Instalación: {pesos(precio.instalacion)}, una sola vez</p>
              </>
            ) : (
              <p className="mt-3 text-[19px]">Pagas una mensualidad y una instalación única. Cuéntanos cómo atiendes hoy y te cotizamos.</p>
            )}
            {pruebaDias > 0 && <p className="mt-4 font-bold">Pruébalo gratis durante {pruebaDias} días.</p>}
            <p className="mt-4 mb-7">Sin cláusula de permanencia. Cancelas cuando quieras, avisando con 15 días.</p>
            <a href="#contacto" className="boton boton-blanco mt-auto w-full sm:w-auto">{precio.definidos ? "Quiero este plan" : "Pedir cotización"}</a>
          </div>
          <ul className="grid list-disc content-center gap-x-10 gap-y-3 px-6 py-7 pl-10 marker:text-atardecer sm:p-7 sm:pl-12 lg:grid-cols-2 lg:p-10 lg:pl-14">
            {plan.incluye.map((i) => <li key={i} className="pl-1">{i}</li>)}
          </ul>
        </div>
        <ul className="mt-6 list-disc space-y-2 pl-5 text-suave">
          {precio.definidos && <li>{precio.nota} Una conversación son todos los mensajes con una persona en 24 horas.</li>}
          <li>Las páginas web se cotizan según lo que necesites. El dominio lo ponemos nosotros.</li>
          <li>Meta cobra algunos mensajes aparte. Los pagas en tu propia cuenta de WhatsApp.</li>
        </ul>
      </div>
    </section>
  );
}
