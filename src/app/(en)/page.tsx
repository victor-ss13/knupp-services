import { HomePage } from "@/components/HomePage";
import { locales } from "@/i18n/locales";

export default function Home() {
  return <HomePage dict={locales.en.dict} />;
}
