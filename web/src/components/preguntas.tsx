const preguntas = [
  ["¿Sirve para mi tipo de empresa?", "Trabajamos con micro, pequeñas y medianas empresas de cualquier sector. Lo revisamos contigo antes de cobrarte. Por ahora no manejamos datos de salud de personas."],
  ["¿Qué incluye la página web?", "Nos encargamos del diseño, el dominio y la publicación. Las secciones y el contenido los definimos contigo."],
  ["¿Y si necesito otra automatización?", "Cuéntanos la idea. La analizamos y te decimos si la podemos hacer."],
  ["¿Cuánto cuesta?", "Depende de lo que necesites. Nos cuentas cómo trabajas hoy y te cotizamos antes de empezar."],
  ["¿Puedo conservar mi número de WhatsApp?", "Depende de cómo lo uses hoy. Lo revisamos antes de instalar para que no pierdas conversaciones."],
  ["¿Qué pasa si el bot no sabe la respuesta?", "Lo dice, avisa a tu equipo y se detiene. Los precios salen de tu catálogo, no de la inteligencia artificial."],
  ["¿Mis clientes sabrán que es un bot?", "Sí. Se presenta como asistente automático y ofrece hablar con una persona."],
  ["¿De quién son los datos?", "De tu negocio. Si te retiras, te los entregamos y los borramos en 30 días."],
  ["¿Cómo cancelo el chatbot?", "Avisas con 15 días. El servicio es mes a mes."],
];

export function Preguntas() {
  return (
    <section id="preguntas" className="franja">
      <div className="contenedor grid gap-x-20 gap-y-8 lg:grid-cols-[.7fr_1.3fr]">
        <h2 className="titulo-2">Lo que casi todos preguntan</h2>
        <div>
          {preguntas.map(([p, r], i) => (
            <details key={p} open={i === 0} className="border-b border-linea">
              <summary className="py-4 text-lg font-bold">{p}</summary>
              <p className="max-w-[66ch] pb-4.5 text-suave">{r}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
