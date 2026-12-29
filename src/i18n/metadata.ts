import type { Metadata } from "next";
import { site } from "@/config/site";
import { locales, type Locale } from "./locales";

// Mesma imagem nos três idiomas (sem texto); gerada por scripts/make-share-image.mjs
const shareImage = { url: "/images/knupp-share.jpg", width: 1200, height: 630 };

// Versões da página por idioma (hreflang). "pt" sem região: serve a quem lê português em
// qualquer país. x-default é a versão para os demais idiomas
const languages = {
  ...Object.fromEntries(Object.entries(locales).map(([locale, { path }]) => [locale, path])),
  "x-default": locales.en.path,
};

// Título, descrição e prévia do link (Open Graph) de cada idioma
export function pageMetadata(locale: Locale): Metadata {
  const { dict, path, ogLocale } = locales[locale];
  const { title, description, shareImageAlt } = dict.meta;

  return {
    metadataBase: new URL(site.url), // torna absolutas as URLs abaixo
    title,
    description,
    // Endereço oficial de cada página e as versões nos outros idiomas
    alternates: { canonical: path, languages },
    // Prévia fica fora dos buscadores (config/site.ts)
    robots: site.preview ? { index: false, follow: false } : undefined,
    openGraph: {
      type: "website",
      siteName: site.name,
      title,
      description,
      url: path,
      locale: ogLocale,
      images: [{ ...shareImage, alt: shareImageAlt }],
    },
    // O Next preenche título, descrição e imagem do Twitter com os do openGraph
    twitter: { card: "summary_large_image" },
  };
}
