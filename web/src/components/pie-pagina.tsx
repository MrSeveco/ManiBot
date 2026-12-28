import Image from "next/image";
import Link from "next/link";
import { enlaceWhatsApp, sitio } from "@/lib/sitio";

const secciones = [
  ["/#servicios", "Servicios"],
  ["/#negocios", "Chatbot"],
  ["/#plan", "Plan"],
  ["/#preguntas", "Preguntas"],
  ["/#contacto", "Contacto"],
] as const;

const formatoWhatsApp = (n: string) =>
  n.startsWith("57") && n.length === 12
    ? `+57 ${n.slice(2, 5)} ${n.slice(5, 8)} ${n.slice(8)}`
    : `+${n}`;

function IconoRed({ nombre }: { nombre: string }) {
  switch (nombre) {
    case "Instagram":
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className="size-[18px]">
          <rect x="3" y="3" width="18" height="18" rx="5" />
          <circle cx="12" cy="12" r="4" />
          <circle cx="17.5" cy="6.5" r="0.8" fill="currentColor" stroke="none" />
        </svg>
      );
    case "Facebook":
      return (
        <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className="size-[18px]">
          <path d="M13.5 21v-8h2.7l.4-3h-3.1V8.1c0-.9.3-1.5 1.6-1.5h1.6V3.9c-.3 0-1.3-.1-2.4-.1-2.4 0-4 1.4-4 4.1V10H7.5v3h2.8v8h3.2Z" />
        </svg>
      );
    case "TikTok":
      return (
        <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className="size-[18px]">
          <path d="M16.6 5.8A4.3 4.3 0 0 1 15.5 3h-3v12.4a2.6 2.6 0 1 1-1.8-2.5V9.8a5.7 5.7 0 1 0 4.8 5.6V9.1a7.2 7.2 0 0 0 4.2 1.3V7.4a4.2 4.2 0 0 1-3.1-1.6Z" />
        </svg>
      );
    case "Threads":
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className="size-[18px]">
          <path d="M19.3 10.5c-.2-4-2.8-6.5-7-6.5C7.6 4 4.8 7.3 4.8 12s2.8 8 7.5 8c2.6 0 4.9-1 6.2-2.7" />
          <path d="M15.4 10.8c0-2.1-1.2-3.3-3.2-3.3-1.6 0-2.9.8-3.3 2.1" />
          <path d="M15.4 10.8v2.4c0 1.9 1 3 2.4 3 1.2 0 2-1.2 2-3.3 0-1-.2-1.8-.5-2.4" />
          <path d="M15.4 12.6c-.7-.8-1.9-1.3-3.2-1.3-2 0-3.4 1-3.4 2.5s1.2 2.4 3 2.4c1.9 0 3.6-1.3 3.6-3.6Z" />
        </svg>
      );
    default:
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className="size-[18px]">
          <path d="M7 17L17 7M9 7h8v8" />
        </svg>
      );
  }
}

export function PiePagina() {
  const anio = new Date().getFullYear();

  return (
    <footer className="bg-noche text-white">
      <div className="contenedor py-14 lg:py-16">
        <div className="grid gap-x-10 gap-y-10 sm:grid-cols-2 lg:grid-cols-[1.45fr_.75fr_.95fr_.95fr]">
          <div>
            <Link href="/" className="inline-block rounded-lg">
              <Image src="/marca/logo-claro.svg" alt="ManiBot" width={160} height={46} className="h-auto w-[160px]" />
            </Link>
            <p className="mt-4 font-titulo text-[18px] font-bold text-arrebol">{sitio.eslogan}</p>
            <p className="mt-3 max-w-[34ch] text-[15px] leading-relaxed text-white/75">
              Chatbots de WhatsApp, páginas web y automatización con inteligencia artificial para empresas de cualquier sector.
            </p>
          </div>

          <div>
            <h2 className="font-titulo text-[16px] font-bold tracking-wide text-white uppercase">Secciones</h2>
            <ul className="mt-4 space-y-2.5 text-[15px]">
              {secciones.map(([href, texto]) => (
                <li key={href}>
                  <Link href={href} className="text-white/80 transition-colors hover:text-arrebol">
                    {texto}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h2 className="font-titulo text-[16px] font-bold tracking-wide text-white uppercase">Contacto</h2>
            <ul className="mt-4 space-y-3 text-[15px]">
              {sitio.whatsapp && (
                <li>
                  <a
                    href={enlaceWhatsApp(sitio.whatsapp, "Hola, ManiBot. Quiero información sobre sus servicios.")}
                    target="_blank"
                    rel="noopener"
                    className="group inline-flex items-center gap-2.5 text-white/85 transition-colors hover:text-arrebol"
                  >
                    <span className="grid size-8 shrink-0 place-items-center rounded-full bg-white/10 transition-colors group-hover:bg-arrebol group-hover:text-noche">
                      <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className="size-[17px]">
                        <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z" />
                      </svg>
                    </span>
                    <span className="font-semibold">{formatoWhatsApp(sitio.whatsapp)}</span>
                  </a>
                </li>
              )}
              <li className="flex items-center gap-2.5 text-white/75">
                <span className="grid size-8 shrink-0 place-items-center rounded-full bg-white/10">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className="size-[17px]">
                    <path d="M12 21s7-5.6 7-11a7 7 0 1 0-14 0c0 5.4 7 11 7 11Z" />
                    <circle cx="12" cy="10" r="2.5" />
                  </svg>
                </span>
                <span>Manizales, Caldas, Colombia</span>
              </li>
              <li>
                <Link href="/#contacto-formulario" className="inline-block pt-1 font-semibold text-arrebol underline underline-offset-4 transition-opacity hover:opacity-85">
                  Escribir en el formulario
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h2 className="font-titulo text-[16px] font-bold tracking-wide text-white uppercase">Síguenos</h2>
            <ul className="mt-4 grid grid-cols-2 gap-2.5 text-[15px] sm:grid-cols-1">
              {sitio.redes.map(([nombre, url]) => (
                <li key={nombre}>
                  <a
                    href={url}
                    target="_blank"
                    rel="noopener"
                    className="group inline-flex items-center gap-2.5 text-white/80 transition-colors hover:text-arrebol"
                  >
                    <span className="grid size-8 shrink-0 place-items-center rounded-full bg-white/10 transition-colors group-hover:bg-arrebol group-hover:text-noche">
                      <IconoRed nombre={nombre} />
                    </span>
                    <span className="font-medium">{nombre}</span>
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-3 border-t border-white/15 pt-6 text-[14px] text-white/70 sm:flex-row sm:items-center sm:justify-between">
          <p>© {anio} {sitio.nombre}. Todos los derechos reservados.</p>
          <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
            <Link href="/politica-de-datos/" className="underline underline-offset-4 transition-colors hover:text-white">
              Política de datos
            </Link>
            <span aria-hidden="true" className="text-atardecer">•</span>
            <span>Hecho en Manizales, Colombia</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
