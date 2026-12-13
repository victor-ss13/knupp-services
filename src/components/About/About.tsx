import { CheckIcon } from "@/components/CheckIcon";
import { SectionHeading } from "@/components/SectionHeading/SectionHeading";
import type { Dictionary } from "@/i18n/en";
import styles from "./About.module.scss";

// Seção "04 — About". Server Component: só HTML e CSS.
// Sem faixa surface e sem o slogan (ele fica só no Footer).
export function About({ t }: { t: Dictionary["about"] }) {
  return (
    <section id="about" className={styles.about} aria-labelledby="about-title">
      <div className="container">
        {/* .body vira grid de 2 colunas a partir de 1024: título à esquerda, texto à direita */}
        <div className={styles.body}>
          <SectionHeading
            id="about-title"
            number={t.number}
            label={t.eyebrow}
            titleStart={t.titleStart}
            titleEmphasis={t.titleEmphasis}
            titleEnd={t.titleEnd}
          />

          <div className={styles.copy} data-reveal>
            <p className={styles.text}>{t.text}</p>

            <ul className={styles.values}>
              {/* map = *ngFor; o próprio texto serve de key (os 4 valores são únicos) */}
              {t.values.map((value) => (
                <li key={value} className={styles.value}>
                  <span className={styles.check}>
                    <CheckIcon />
                  </span>
                  {value}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
