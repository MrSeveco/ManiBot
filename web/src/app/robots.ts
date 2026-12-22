import type { MetadataRoute } from "next";
import { sitio } from "@/lib/sitio";

export const dynamic = "force-static";

export default function robots(): MetadataRoute.Robots {
  return sitio.url
    ? { rules: { userAgent: "*", allow: "/" }, sitemap: `${sitio.url}/sitemap.xml` }
    : { rules: { userAgent: "*", disallow: "/" } };
}
