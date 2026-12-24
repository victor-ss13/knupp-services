import { PhoneIcon } from "@/components/PhoneIcon";
import { site } from "@/config/site";
import type { Dictionary } from "@/i18n/en";
import type { ReactNode } from "react";
import styles from "./Header.module.scss";
import { brandLogo } from "@/lib/images";

// Na ordem em que as seções aparecem na página. O nome é o id da <section>
const SECTIONS = ["work", "services", "reviews", "contact"] as const;

// Server Component (sem "use client"): sem estado e sem eventos, então vira
// HTML puro no build. Nenhum JavaScript vai para o navegador por causa dele.
type HeaderProps = {
  t: Dictionary["header"];
  homeHref?: string;
  showNav?: boolean; // âncoras das seções: só a home tem as seções
  children?: ReactNode; // o seletor de idioma (a 404 não tem)
};

export function Header({ t, homeHref = "#top", showNav = false, children }: HeaderProps) {
  return (
    <header className={styles.header}>
      {/* "container" é a classe global; styles.inner é só deste módulo */}
      <div className={`container ${styles.inner}`}>
        {/* #top (padrão): âncora nativa, volta ao topo sem JavaScript.
            A 404 passa "/", porque lá o logo leva para a home */}
        <a className={styles.brand} href={homeHref}>
          {/* O nome está desenhado na logo, então o alt dá nome ao link */}
          {/* eslint-disable-next-line @next/next/no-img-element -- export estático com images.unoptimized: SVG não precisa de otimização */}
          <img
            className={styles.logo}
            src={brandLogo.src}
            width={brandLogo.width}
            height={brandLogo.height}
            alt={t.brand}
          />
        </a>

        {showNav && (
          <nav className={styles.nav} aria-label={t.nav.label}>
            <ul className={styles.navList}>
              {SECTIONS.map((id) => (
                <li key={id}>
                  <a className={styles.navLink} href={`#${id}`}>
                    {t.nav[id]}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        )}

        <div className={styles.actions}>
          {children}

          {/* A partir de 768px: o número por extenso */}
          <a className={styles.phone} href={site.phone.href}>
            {site.phone.display}
          </a>

          {/* Abaixo de 768px: botão "Call". O aria-label começa pelo texto visível
              e acrescenta o número (WCAG 2.5.3: o nome acessível contém o rótulo) */}
          <a
            className={styles.call}
            href={site.phone.href}
            aria-label={`${t.call} ${site.phone.display}`}
          >
            <PhoneIcon />
            {t.call}
          </a>
        </div>
      </div>
    </header>
  );
}
