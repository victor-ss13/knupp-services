import type { MetadataRoute } from "next";
import { absoluteUrl } from "@/lib/absoluteUrl";

export const dynamic = "force-static"; // exigido pelo export estático

// Vira o out/robots.txt. Não bloqueia nada nem na prévia: o buscador precisa abrir a
// página para ver o noindex
export default function robots(): MetadataRoute.Robots {
  return {
    rules: { userAgent: "*", allow: "/" },
    sitemap: absoluteUrl("/sitemap.xml"),
  };
}
