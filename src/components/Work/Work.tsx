import { SectionHeading } from "@/components/SectionHeading/SectionHeading";
import { site } from "@/config/site";
import { workPhotos } from "@/data/work";
import { en } from "@/i18n/en";
import { workSrc, workSrcSet } from "@/lib/images";
import styles from "./Work.module.scss";
import { CallButton } from "@/components/CallButton/CallButton";
import { ExternalLink } from "@/components/ExternalLink";

// Seção "01 — The work". Server Component: só HTML e CSS.
export function Work() {
  const t = en.work; // atalho para os textos desta seção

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

        <ul className={styles.grid}>
          {/* map = *ngFor; key = trackBy (identifica cada item) */}
          {workPhotos.map((photo) => (
            <li key={photo.key} className={styles.item} data-reveal="fade">
              <figure className={styles.figure}>
                {/* eslint-disable-next-line @next/next/no-img-element -- export estático com images.unoptimized: srcSet montado à mão */}
                <img
                  className={styles.photo}
                  src={workSrc(photo.file, 1200)}
                  srcSet={workSrcSet(photo.file)}
                  sizes={photo.sizes}
                  width={photo.width}
                  height={photo.height}
                  alt={t.photos[photo.key].alt}
                  loading="lazy" // abaixo da dobra: só baixa perto de aparecer
                  decoding="async"
                />
                <figcaption className={styles.chip}>
                  {t.photos[photo.key].caption}
                </figcaption>
              </figure>
            </li>
          ))}
        </ul>

        {/* Logo depois de ver as obras: ligar (principal) ou ver mais no Instagram */}
        <div className={styles.actions}>
          <CallButton />
          <ExternalLink className={styles.instagram} href={site.instagram.href}>
            {t.instagramLink}
          </ExternalLink>
        </div>
      </div>
    </section>
  );
}
