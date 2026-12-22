import type { MetadataRoute } from "next";
import { sitio } from "@/lib/sitio";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  return sitio.url ? ["/", "/politica-de-datos/"].map((r) => ({ url: sitio.url + r })) : [];
}
