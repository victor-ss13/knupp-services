import { SectionHeading } from "@/components/SectionHeading/SectionHeading";
import { site } from "@/config/site";
import { workPhotos } from "@/data/work";
import type { Dictionary } from "@/i18n/en";
import styles from "./Work.module.scss";
import { CallButton } from "@/components/CallButton/CallButton";
import { ExternalLink } from "@/components/ExternalLink";
import { Gallery } from "@/components/Work/Gallery";

// Seção "01 — The work". Server Component: só HTML e CSS.
export function Work({ t, common }: { t: Dictionary["work"]; common: Dictionary["common"] }) {
  // Junta cada foto com seus textos (alt e caption) antes de passar ao client
  const photos = workPhotos.map((photo) => ({ ...photo, ...t.photos[photo.key] }));

  return (
    // id="work": destino do "See the work" do hero
    <section id="work" className={styles.work} aria-labelledby="work-title">
      <div className="container">
        {/* Mesmo cabeçalho do Services. O <p> vira o `children` (como <ng-content> no Angular) */}
        <SectionHeading
          id="work-title"
          number={t.number}
          label={t.eyebrow}
          titleStart={t.titleStart}
          titleEmphasis={t.titleEmphasis}
          titleEnd={t.titleEnd}
        >
          <p className={styles.intro}>{t.intro}</p>
        </SectionHeading>

        <Gallery photos={photos} labels={t.lightbox} />

        {/* Logo depois de ver as obras: ligar (principal) ou ver mais no Instagram */}
        <div className={styles.actions}>
          <CallButton label={common.call} />
          <ExternalLink
            className={styles.instagram}
            href={site.instagram.href}
            newTabLabel={common.newTab}
          >
            {t.instagramLink}
          </ExternalLink>
        </div>
      </div>
    </section>
  );
}
