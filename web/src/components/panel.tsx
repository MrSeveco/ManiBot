const puntos = [
  "Lees todas las conversaciones en un solo lugar.",
  "Tomas una conversación y el bot se calla.",
  "Cambias precios, horarios y respuestas.",
  "Ves cada pedido, cita o cotización que llegó.",
];
const chats = [
  { nombre: "Laura", texto: "¿Me pueden cambiar la hora?", aviso: "Pide una persona" },
  { nombre: "Andrés", texto: "Cotización recibida" },
  { nombre: "Marcela", texto: "Pedido confirmado" },
  { nombre: "Julián", texto: "¿Hasta qué hora abren?" },
];
const hilo = [
  { mio: false, texto: "Tengo cita a las 3, ¿me pueden cambiar la hora?" },
  { mio: true, texto: "Claro. Le aviso a alguien del equipo para que te confirme." },
  { mio: true, texto: "Hola, Laura, soy Camilo. ¿Te sirve a las 5?" },
  { mio: false, texto: "¡Perfecto!" },
];

export function Panel() {
  return (
    <section className="franja bg-bruma">
      <div className="contenedor grid items-center gap-x-16 gap-y-9 lg:grid-cols-[.8fr_1.2fr]">
        <div>
          <h2 className="titulo-2">Tú sigues al mando desde el panel del chatbot</h2>
          <ul className="mt-5 list-disc space-y-2 pl-5 marker:text-atardecer">{puntos.map((p) => <li key={p}>{p}</li>)}</ul>
          <p className="mt-4 text-sm font-semibold">Vista previa del diseño, con datos de ejemplo.</p>
        </div>
        <div className="overflow-hidden rounded-[22px] border-2 border-linea bg-tarjeta text-[15px]">
          <div className="flex justify-between bg-cielo px-4.5 py-3 font-bold text-white"><span>Conversaciones</span><span>Hoy</span></div>
          <div className="grid sm:grid-cols-[1fr_1.25fr]">
            <div className="py-2">
              {chats.map((c, i) => (
                <div key={c.nombre} className={`px-4 py-2.5 leading-snug ${i === 0 ? "bg-bruma" : ""}`}>
                  <b className="block">{c.nombre}</b><span className="text-suave">{c.texto}</span>
                  {c.aviso && <span className="block font-bold text-alerta">{c.aviso}</span>}
                </div>
              ))}
            </div>
            <div className="flex flex-col gap-2 border-t border-linea p-4 sm:border-t-0 sm:border-l">
              {hilo.map((h) => (
                <div key={h.texto} className={`max-w-[90%] rounded-[15px] px-3.5 py-2 ${h.mio ? "self-end bg-cielo text-white" : "self-start bg-bruma"}`}>{h.texto}</div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
