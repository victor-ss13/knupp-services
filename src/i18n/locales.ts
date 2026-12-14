import { en, type Dictionary } from "./en";
import { es } from "./es";
import { pt } from "./pt";

export type Locale = "en" | "pt" | "es";

type LocaleInfo = {
  dict: Dictionary;
  htmlLang: string; // vai no <html lang>
  ogLocale: string; // vai no og:locale
  path: string;
  name: string; // o nome do idioma, escrito nele mesmo
};

// Os três idiomas do site. O inglês fica na raiz para o link já enviado continuar valendo
export const locales: Record<Locale, LocaleInfo> = {
  en: { dict: en, htmlLang: "en", ogLocale: "en_US", path: "/", name: "English" },
  pt: { dict: pt, htmlLang: "pt-BR", ogLocale: "pt_BR", path: "/pt", name: "Português" },
  es: { dict: es, htmlLang: "es", ogLocale: "es_US", path: "/es", name: "Español" },
};
