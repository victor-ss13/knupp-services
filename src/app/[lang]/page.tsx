import { notFound } from "next/navigation";
import { HomePage } from "@/components/HomePage";
import { locales } from "@/i18n/locales";

export default async function Home({ params }: PageProps<"/[lang]">) {
  const { lang } = await params;
  if (lang !== "pt" && lang !== "es") notFound();
  return <HomePage dict={locales[lang].dict} />;
}
