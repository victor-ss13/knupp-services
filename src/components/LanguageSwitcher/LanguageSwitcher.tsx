import { CheckIcon } from "@/components/CheckIcon";
import { locales, type Locale } from "@/i18n/locales";
import styles from "./LanguageSwitcher.module.scss";

type LanguageSwitcherProps = {
  locale: Locale; // o idioma da página atual
  label: string; // "Language", para o leitor de tela
};

// Seletor sem JavaScript: <details> abre e fecha sozinho, e cada idioma é um link comum
export function LanguageSwitcher({ locale, label }: LanguageSwitcherProps) {
  return (
    <details>
      <summary className={styles.current}>
        {/* O nome acessível contém a sigla visível (WCAG 2.5.3) */}
        <span className="sr-only">{label}: </span>
        {locale.toUpperCase()}
      </summary>

      <ul className={styles.list}>
        {Object.entries(locales).map(([code, { path, htmlLang, name }]) => (
          <li key={code}>
            {/* lang: o leitor de tela pronuncia cada nome no idioma dele */}
            <a
              className={styles.option}
              href={path}
              lang={htmlLang}
              hrefLang={htmlLang}
              aria-current={code === locale ? "page" : undefined}
            >
              {name}
              {code === locale && <CheckIcon />}
            </a>
          </li>
        ))}
      </ul>
    </details>
  );
}
