import type { NextConfig } from "next";

// La página se exporta como archivos estáticos: sirve en Cloudflare Pages o en cualquier alojamiento.
const config: NextConfig = {
  output: "export",
  trailingSlash: true,
  images: { unoptimized: true },
  turbopack: { root: import.meta.dirname },
};

export default config;
