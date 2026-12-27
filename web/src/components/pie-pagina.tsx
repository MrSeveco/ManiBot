import Image from "next/image";
import Link from "next/link";
import { sitio } from "@/lib/sitio";

export function PiePagina() {
  return (
    <footer className="bg-noche py-7 text-white">
      <div className="contenedor flex flex-wrap items-center justify-between gap-x-10 gap-y-4">
        <Image src="/marca/logo-claro.svg" alt="ManiBot" width={150} height={43} />
        <nav aria-label="Redes sociales" className="flex flex-wrap gap-x-6">
          {sitio.redes.map(([nombre, url]) => (
            <a key={nombre} href={url} target="_blank" rel="noopener" className="py-2 font-semibold underline-offset-4 hover:underline">{nombre}</a>
          ))}
        </nav>
        <Link href="/politica-de-datos/" className="py-2 underline underline-offset-4">Política de datos</Link>
        <span>Hecho en Manizales, Colombia</span>
      </div>
    </footer>
  );
}
