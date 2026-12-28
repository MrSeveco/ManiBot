import { grupos } from "@/lib/mas-negocios";

export function ListaNegocios() {
  return (
    <div className="mt-8 border-t-2 border-t-tinta border-b border-b-linea py-7">
      <ul className="grid list-disc gap-x-12 gap-y-3 pl-5 font-titulo text-[20px] font-bold text-tinta marker:text-atardecer sm:grid-cols-2 lg:grid-cols-3">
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
