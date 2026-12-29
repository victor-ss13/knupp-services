import type { MetadataRoute } from "next";
import { locales } from "@/i18n/locales";
import { absoluteUrl } from "@/lib/absoluteUrl";

export const dynamic = "force-static"; // exigido pelo export estático

// Vira o out/sitemap.xml: uma entrada por idioma
export default function sitemap(): MetadataRoute.Sitemap {
  return Object.values(locales).map(({ path }) => ({ url: absoluteUrl(path) }));
}
