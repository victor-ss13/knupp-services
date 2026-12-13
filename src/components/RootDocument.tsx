import type { ReactNode } from "react";
import { Inter, Newsreader } from "next/font/google";
import "@/app/globals.scss";

// Títulos: só o peso 400, normal e itálico (é o que o DESIGN.md usa).
const newsreader = Newsreader({
  subsets: ["latin"],
  weight: "400",
  style: ["normal", "italic"],
  display: "swap",
  variable: "--font-newsreader",
});

// Texto e interface: fonte variável, um arquivo cobre 400, 500 e 600.
const inter = Inter({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-inter",
});

type RootDocumentProps = {
  lang: string;
  skipLabel: string;
  children: ReactNode;
};

// O <html> comum a todos os root layouts e à 404: muda só o idioma
export function RootDocument({ lang, skipLabel, children }: RootDocumentProps) {
  return (
    // As classes do next/font declaram --font-newsreader e --font-inter no <html>
    <html lang={lang} className={`${newsreader.variable} ${inter.variable}`}>
      <body>
        {/* Primeiro elemento focável: pula o header e vai direto ao conteúdo */}
        <a className="skip-link" href="#main">
          {skipLabel}
        </a>
        {children}
      </body>
    </html>
  );
}
