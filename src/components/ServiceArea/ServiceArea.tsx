import { ClockIcon } from "@/components/ClockIcon";
import { CoastDrawing } from "@/components/CoastDrawing/CoastDrawing";
import { ExternalLink } from "@/components/ExternalLink";
import { MapIcon } from "@/components/MapIcon";
import { SectionHeading } from "@/components/SectionHeading/SectionHeading";
import { site } from "@/config/site";
import type { Dictionary } from "@/i18n/en";
import styles from "./ServiceArea.module.scss";

export function ServiceArea({
  t,
  common,
}: {
  t: Dictionary["serviceArea"];
  common: Dictionary["common"];
}) {
  return (
    <section id="service-area" className={styles.area} aria-labelledby="service-area-title">
      <div className="container">
        <div className={styles.body}>
          <div>
            <SectionHeading
              id="service-area-title"
              number={t.number}
              label={t.eyebrow}
              titleStart={t.titleStart}
              titleEmphasis={t.titleEmphasis}
              titleEnd={t.titleEnd}
            />

            <div data-reveal>
              <p className={styles.hours}>
                <span className={styles.clock}>
                  <ClockIcon />
                </span>
                {t.hours(site.hours.opens, site.hours.closes)}
              </p>

              <ExternalLink
                className={styles.maps}
                href={site.google.href}
                newTabLabel={common.newTab}
              >
                <MapIcon />
                {t.mapsLink}
              </ExternalLink>
            </div>
          </div>

          <CoastDrawing />
        </div>
      </div>
    </section>
  );
}
