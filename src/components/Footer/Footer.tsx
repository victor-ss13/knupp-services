import { ExternalLink } from "@/components/ExternalLink";
import { site } from "@/config/site";
import type { Dictionary } from "@/i18n/en";
import styles from "./Footer.module.scss";

// Rodapé: dados do negócio, links e, na prévia, o aviso. Server Component.
export function Footer({ t, common }: { t: Dictionary["footer"]; common: Dictionary["common"] }) {
  return (
    <footer className={styles.footer}>
      <div className={`container ${styles.inner}`}>
        <div className={styles.main}>
          <div className={styles.brand}>
            {/* Maiúsculas via CSS */}
            <p className={styles.name}>{site.legalName}</p>
            <p className={styles.slogan} lang="en">
              {t.slogan}
            </p>
          </div>

          <ul className={styles.items}>
            <li>
              {/* Só texto, mas com a mesma altura dos links para alinhar */}
              <span className={`${styles.item} ${styles.btr}`}>{site.btr}</span>
            </li>
            <li>
              <a className={`${styles.item} ${styles.link}`} href={site.phone.href}>
                {site.phone.display}
              </a>
            </li>
            <li>
              <ExternalLink
                className={`${styles.item} ${styles.link}`}
                href={site.instagram.href}
                newTabLabel={common.newTab}
              >
                {t.instagram}
              </ExternalLink>
            </li>
            <li>
              <ExternalLink
                className={`${styles.item} ${styles.link}`}
                href={site.google.href}
                newTabLabel={common.newTab}
              >
                {t.google}
              </ExternalLink>
            </li>
          </ul>
        </div>

        {site.preview && <p className={styles.notice}>{t.previewNotice}</p>}
      </div>
    </footer>
  );
}
