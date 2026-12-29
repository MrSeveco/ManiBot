import type { Metadata, Viewport } from "next";
import "@fontsource-variable/figtree";
import "@fontsource-variable/outfit";
import "./globals.css";
import { sitio } from "@/lib/sitio";

const titulo = "ManiBot | Automatización con IA para tu negocio";

export const metadata: Metadata = {
  // Cloudflare Pages entrega CF_PAGES_URL al compilar; sirve mientras no haya dominio.
  metadataBase: new URL(sitio.url || process.env.CF_PAGES_URL || "http://localhost:3000"),
  title: { default: titulo, template: "%s | ManiBot" },
  description: sitio.descripcion,
  openGraph: { type: "website", locale: "es_CO", siteName: sitio.nombre, title: titulo, description: sitio.descripcion },
  // Sin dominio definitivo, los buscadores no deben guardar la página.
  robots: sitio.url ? undefined : { index: false },
};

export const viewport: Viewport = {
  viewportFit: "cover",
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#ffd0b8" },
    { media: "(prefers-color-scheme: dark)", color: "#11143d" },
  ],
};

export default function Raiz({ children }: { children: React.ReactNode }) {
  return (
    <html lang="es-CO">
      <body>{children}</body>
    </html>
  );
}
