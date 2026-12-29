import { site } from "@/config/site";

// "/pt" -> "https://dominio/pt"; "/" -> "https://dominio" (sem barra, como o canonical do Next)
export const absoluteUrl = (path: string) => `${site.url}${path === "/" ? "" : path}`;
