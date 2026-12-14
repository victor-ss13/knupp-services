import { RootDocument } from "@/components/RootDocument";
import { locales } from "@/i18n/locales";
import { pageMetadata } from "@/i18n/metadata";

const { dict, htmlLang } = locales.en;

export const metadata = pageMetadata("en");

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <RootDocument lang={htmlLang} skipLabel={dict.a11y.skipToContent}>
      {children}
    </RootDocument>
  );
}
