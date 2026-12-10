import type { Metadata } from "next";
import { Inter, Newsreader } from "next/font/google";
import { en } from "@/i18n/en";
import "./globals.scss";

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

export const metadata: Metadata = {
  title: en.meta.title,
  description: en.meta.description,
  // Prévia: fora dos buscadores até o dono aprovar.
  robots: { index: false, follow: false },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    // As classes do next/font declaram --font-newsreader e --font-inter no <html>
    <html lang="en" className={`${newsreader.variable} ${inter.variable}`}>
      <body>
        {/* Primeiro elemento focável: pula o header e vai direto ao conteúdo */}
        <a className="skip-link" href="#main">
          {en.a11y.skipToContent}
        </a>
        {children}
      </body>
    </html>
  );
}
