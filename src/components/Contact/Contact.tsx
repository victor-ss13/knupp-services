import { ArrowUpRightIcon } from "@/components/ArrowUpRightIcon";
import { CallButton } from "@/components/CallButton/CallButton";
import { ExternalLink } from "@/components/ExternalLink";
import { site } from "@/config/site";
import type { Dictionary } from "@/i18n/en";
import styles from "./Contact.module.scss";

// Seção final: chamada para ligar + Instagram e Google. Sem eyebrow numerado.
// Server Component: só HTML e CSS.
export function Contact({ t, common }: { t: Dictionary["contact"]; common: Dictionary["common"] }) {
  return (
    <section id="contact" className={styles.contact} aria-labelledby="contact-title">
      <div className="container">
        <div className={styles.body}>
          {/* Título com uma só palavra em itálico; o "?" cola nela, sem espaço */}
          <h2 id="contact-title" data-reveal>
            {t.titleStart} <em>{t.titleEmphasis}</em>
            {t.titleEnd}
          </h2>

          <p className={styles.text} data-reveal>
            {t.text}
          </p>

          <div className={styles.actions}>
            <CallButton label={common.call} />

            <ul className={styles.links}>
              <li>
                <ExternalLink
                  className={styles.link}
                  href={site.instagram.href}
                  newTabLabel={common.newTab}
                >
                  {t.instagram}
                  <span className={styles.arrow}>
                    <ArrowUpRightIcon />
                  </span>
                </ExternalLink>
              </li>
              <li>
                <ExternalLink
                  className={styles.link}
                  href={site.google.href}
                  newTabLabel={common.newTab}
                >
                  {t.google}
                  <span className={styles.arrow}>
                    <ArrowUpRightIcon />
                  </span>
                </ExternalLink>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
