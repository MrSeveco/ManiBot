import { grupos } from "@/lib/mas-negocios";

export function ListaNegocios() {
  return (
    <ul className="mt-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
      {grupos.map((g) => (
        <li key={g} className="flex items-center rounded-[20px] border-2 border-linea bg-tarjeta px-5 py-4">
          <span className="font-titulo text-[20px] font-bold text-tinta">{g}</span>
        </li>
      ))}
      <li className="flex flex-col justify-center rounded-[20px] bg-cielo px-5 py-4 text-white sm:col-span-2">
        <a href="#contacto" className="group block">
          <span className="font-titulo text-[20px] font-bold underline-offset-4 group-hover:underline">Y muchos más…</span>
          <span className="mt-1 block text-[15px] text-white/90">
            ¿No ves tu sector? Cuéntanos de tu negocio y lo armamos contigo.
          </span>
        </a>
      </li>
    </ul>
  );
}
