import { notFound } from "next/navigation";
import { RootDocument } from "@/components/RootDocument";
import { isPrefixedLocale, locales, prefixedLocales } from "@/i18n/locales";
import { pageMetadata } from "@/i18n/metadata";

// Só os idiomas de i18n/locales.ts são gerados no build; qualquer outro valor é 404
export const dynamicParams = false;

export function generateStaticParams() {
  return prefixedLocales.map((lang) => ({ lang }));
}

export async function generateMetadata({ params }: LayoutProps<"/[lang]">) {
  const { lang } = await params;
  if (!isPrefixedLocale(lang)) notFound();
  return pageMetadata(lang);
}

export default async function RootLayout({ children, params }: LayoutProps<"/[lang]">) {
  const { lang } = await params;
  if (!isPrefixedLocale(lang)) notFound();
  const { dict, htmlLang } = locales[lang];

  return (
    <RootDocument lang={htmlLang} skipLabel={dict.a11y.skipToContent}>
      {children}
    </RootDocument>
  );
}
