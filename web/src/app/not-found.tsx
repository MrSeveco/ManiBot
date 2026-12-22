import Link from "next/link";
import { Cabina } from "@/components/cabina";

export default function NoEncontrada() {
  return (
    <main className="grid min-h-dvh place-items-center bg-arrebol p-6 text-center text-noche">
      <div>
        <Cabina ojos="piensa" className="mx-auto w-40" />
        <h1 className="mt-6 text-4xl">Esta página no existe</h1>
        <p className="mt-3">Puede que el enlace haya cambiado.</p>
        <Link href="/" className="boton boton-azul mt-6">Volver al inicio</Link>
      </div>
    </main>
  );
}
