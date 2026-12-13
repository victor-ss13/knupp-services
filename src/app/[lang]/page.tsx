import { notFound } from "next/navigation";
import { HomePage } from "@/components/HomePage";

export default async function Home({ params }: PageProps<"/[lang]">) {
  const { lang } = await params;
  if (lang !== "pt" && lang !== "es") notFound();
  return <HomePage locale={lang} />;
}
