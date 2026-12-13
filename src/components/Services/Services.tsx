import { SectionHeading } from "@/components/SectionHeading/SectionHeading";
import type { Dictionary } from "@/i18n/en";
import styles from "./Services.module.scss";

// "01", "02"...: o número vem da posição na lista
const numeral = (index: number) => String(index + 1).padStart(2, "0");

// Seção "02 — Services". Server Component.
export function Services({ t }: { t: Dictionary["services"] }) {
  return (
    <section id="services" className={styles.services} aria-labelledby="services-title">
      <div className="container">
        <SectionHeading
          id="services-title"
          number={t.number}
          label={t.eyebrow}
          titleStart={t.titleStart}
          titleEmphasis={t.titleEmphasis}
          titleEnd={t.titleEnd}
        />

        <ul className={styles.list}>
          {t.items.map((item, index) => (
            <li key={item.title} className={styles.item} data-reveal>
              {/* Decorativo: a ordem da lista já existe para o leitor de tela */}
              <span className={styles.numeral} aria-hidden="true">
                {numeral(index)}
              </span>
              <div className={styles.text}>
                <h3>{item.title}</h3>
                <p className={styles.line}>{item.text}</p>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
