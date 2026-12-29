import { Cabina } from "./cabina";

const pasos = [
  { ojos: "normal", titulo: "Nos cuentas", texto: "Nos das precios, horarios, preguntas comunes y la forma en que hablas." },
  { ojos: "piensa", titulo: "Lo armamos", texto: "Encendemos las piezas que tu negocio necesita y cargamos tus datos." },
  { ojos: "guino", titulo: "Lo apruebas", texto: "Le escribes desde tu celular y corriges lo que quieras." },
  { ojos: "listo", titulo: "Sale al aire", texto: "Revisamos las conversaciones cada día durante la primera semana." },
] as const;

export function Pasos() {
  return (
    <section id="pasos" className="franja">
      <div className="contenedor">
        <h2 className="titulo-2">Tu chatbot en cuatro pasos</h2>
        <p className="mt-4 text-[19px] text-suave">Nosotros lo instalamos y tú lo apruebas. La meta es tenerlo listo en 5 días hábiles desde que nos entregas tu información.</p>
        <ol className="relative mt-11 grid gap-y-8 border-l-4 border-atardecer pl-5 before:absolute before:-inset-x-[50vw] before:top-[2px] before:hidden before:h-1.5 before:bg-atardecer sm:grid-cols-2 sm:gap-x-8 sm:gap-y-9 sm:border-l-0 sm:pl-0 lg:grid-cols-4 lg:gap-x-0 lg:before:block">
          {pasos.map((p, i) => (
            <li key={p.titulo} className="relative lg:pr-7">
              <div className="flex items-center gap-3 sm:block">
                <Cabina ojos={p.ojos} className="-ml-1.5 w-[80px] shrink-0 sm:w-[104px]" />
                <span className="font-titulo text-[13px] font-extrabold tracking-[0.08em] text-enlace sm:hidden">
                  PASO 0{i + 1}
                </span>
              </div>
              <h3 className="mt-2 text-[22px] sm:mt-3">{p.titulo}</h3>
              <p className="mt-1.5 text-suave">{p.texto}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
