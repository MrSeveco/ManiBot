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
        <ol className="relative mt-11 grid gap-y-9 before:absolute before:-inset-x-[50vw] before:top-[2px] before:hidden before:h-1.5 before:bg-atardecer sm:grid-cols-2 lg:grid-cols-4 lg:before:block">
          {pasos.map((p) => (
            <li key={p.titulo} className="relative pr-7">
              <Cabina ojos={p.ojos} className="-ml-1.5 w-[104px]" />
              <h3 className="mt-3 text-[22px]">{p.titulo}</h3>
              <p className="mt-1.5 text-suave">{p.texto}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
