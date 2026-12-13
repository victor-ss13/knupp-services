import { notFound } from "next/navigation";
import { RootDocument } from "@/components/RootDocument";
import { locales } from "@/i18n/locales";
import { pageMetadata } from "@/i18n/metadata";

// Só estas duas páginas são geradas no build; qualquer outro valor é 404
export const dynamicParams = false;

export function generateStaticParams() {
  return [{ lang: "pt" }, { lang: "es" }];
}

export async function generateMetadata({ params }: LayoutProps<"/[lang]">) {
  const { lang } = await params;
  if (lang !== "pt" && lang !== "es") notFound();
  return pageMetadata(locales[lang].dict);
}

export default async function RootLayout({ children, params }: LayoutProps<"/[lang]">) {
  const { lang } = await params;
  if (lang !== "pt" && lang !== "es") notFound();
  const { dict, htmlLang } = locales[lang];

  return (
    <RootDocument lang={htmlLang} skipLabel={dict.a11y.skipToContent}>
      {children}
    </RootDocument>
  );
}
