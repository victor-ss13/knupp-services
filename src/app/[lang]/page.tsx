import { notFound } from "next/navigation";
import { HomePage } from "@/components/HomePage";
import { isPrefixedLocale } from "@/i18n/locales";

export default async function Home({ params }: PageProps<"/[lang]">) {
  const { lang } = await params;
  if (!isPrefixedLocale(lang)) notFound();
  return <HomePage locale={lang} />;
}
