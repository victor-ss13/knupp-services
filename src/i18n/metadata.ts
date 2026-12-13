import type { Metadata } from "next";
import type { Dictionary } from "./en";

// Título e descrição de cada idioma
export function pageMetadata(dict: Dictionary): Metadata {
  return {
    title: dict.meta.title,
    description: dict.meta.description,
    // Prévia: fora dos buscadores até o dono aprovar.
    robots: { index: false, follow: false },
  };
}
