import Image from "next/image";
import Link from "next/link";

export function PiePagina() {
  return (
    <footer className="bg-noche py-7 text-white">
      <div className="contenedor flex flex-wrap items-center justify-between gap-x-10 gap-y-4">
        <Image src="/marca/logo-claro.svg" alt="ManiBot" width={150} height={43} />
        <Link href="/politica-de-datos/" className="py-2 underline underline-offset-4">Política de datos</Link>
        <span>Hecho en Manizales, Colombia</span>
      </div>
    </footer>
  );
}
