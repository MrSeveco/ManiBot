const piezas = [
  ["Preguntas frecuentes", "Contesta con las respuestas que tú aprobaste."],
  ["Catálogo o menú", "Muestra productos, servicios y precios al día."],
  ["Solicitudes", "Pide los datos de un pedido, una cita, una cotización o una reserva."],
  ["Inteligencia artificial", "Entiende mensajes escritos de cualquier forma y solo usa la información de tu negocio."],
  ["Paso a una persona", "Si no sabe o se lo piden, te avisa y se detiene."],
  ["Panel", "Reúne conversaciones y solicitudes para tu equipo."],
];

export function Piezas() {
  return (
    <div className="mt-12 grid gap-x-10 gap-y-7 sm:grid-cols-2 lg:grid-cols-3">
      {piezas.map(([titulo, texto]) => (
        <div key={titulo}><h3 className="text-[22px]">{titulo}</h3><p className="mt-1.5 text-suave">{texto}</p></div>
      ))}
    </div>
  );
}
