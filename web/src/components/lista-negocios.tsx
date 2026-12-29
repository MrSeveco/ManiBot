const grupos = [
  "Comida y bebida", "Tiendas", "Belleza y bienestar", "Construcción y hogar", "Vehículos y transporte",
  "Turismo y eventos", "Servicios profesionales", "Educación", "Mascotas y campo", "Industria y distribución",
];

export function ListaNegocios() {
  return (
    <div className="mt-8 border-t-2 border-t-tinta pt-7">
      <ul className="grid list-disc gap-x-12 gap-y-2.5 pl-5 font-titulo text-[17px] font-bold text-tinta marker:text-atardecer sm:grid-cols-2 sm:gap-y-3 sm:text-[20px] lg:grid-cols-3">
        {grupos.map((g) => (
          <li key={g} className="pl-1">{g}</li>
        ))}
        <li className="pl-1 text-enlace">Y muchos más…</li>
      </ul>
      <p className="mt-6 text-[17px] text-suave">
        ¿No ves tu sector?{" "}
        <a href="#contacto" className="font-semibold text-enlace underline underline-offset-4 hover:no-underline">
          Cuéntanos de tu negocio
        </a>{" "}
        y lo armamos contigo.
      </p>
    </div>
  );
}
