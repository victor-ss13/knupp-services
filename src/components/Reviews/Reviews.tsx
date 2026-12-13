import { ArrowUpRightIcon } from "@/components/ArrowUpRightIcon";
import { SectionHeading } from "@/components/SectionHeading/SectionHeading";
import { StarIcon } from "@/components/StarIcon";
import { site } from "@/config/site";
import { reviews, reviewsSummary } from "@/data/reviews";
import type { Dictionary } from "@/i18n/en";
import styles from "./Reviews.module.scss";
import { ExternalLink } from "@/components/ExternalLink";

// As 5 posições das estrelas. "as const" trava os valores (1 a 5) como tipos literais
const STARS = [1, 2, 3, 4, 5] as const;

// Seção "03 — Reviews". Server Component: só HTML e CSS, nenhum JavaScript no navegador.
export function Reviews({ t, common }: { t: Dictionary["reviews"]; common: Dictionary["common"] }) {
  return (
    <section id="reviews" className={styles.reviews} aria-labelledby="reviews-title">
      <div className="container">
        <SectionHeading
          id="reviews-title"
          number={t.number}
          label={t.eyebrow}
          titleStart={t.titleStart}
          titleEmphasis={t.titleEmphasis}
          titleEnd={t.titleEnd}
        >
          {/* children (como <ng-content>): frase + nota agregada, abaixo do título */}
          <div className={styles.meta}>
            <p>{t.intro}</p>
            {t.originalNote && <p>{t.originalNote}</p>}
            <p className={styles.rating}>
              <span className={styles.score}>
                {reviewsSummary.score.replace(".", t.decimalSeparator)}
              </span>
              <span className={styles.ratingLabel}>
                {`${t.ratingSource} · ${reviewsSummary.count} ${t.ratingCount}`}
              </span>
            </p>
          </div>
        </SectionHeading>

        <ul className={styles.list}>
          {/* map = *ngFor; key = trackBy */}
          {reviews.map((review) => (
            <li key={review.id} className={styles.item} data-reveal>
              {/* <figure> + <blockquote> + <figcaption>: a marcação certa para uma citação com autor */}
              <figure className={styles.card}>
                {/* Estrelas só decoram: a nota está em texto no figcaption ("4 of 5") */}
                <span className={styles.stars} aria-hidden="true">
                  {STARS.map((n) => (
                    <StarIcon key={n} filled={n <= review.rating} />
                  ))}
                </span>

                {/* Texto exatamente como no Google; as aspas vêm do CSS */}
                <blockquote className={styles.quote} lang="en">
                  <p>{review.text}</p>
                </blockquote>

                <figcaption className={styles.byline}>
                  <span className={styles.author}>{review.author}</span>
                  <span className={styles.source}>
                    {`${t.source} · ${review.rating} ${t.outOf} 5`}
                  </span>
                </figcaption>
              </figure>
            </li>
          ))}
        </ul>

        <div data-reveal>
          <ExternalLink className={styles.link} href={site.google.href} newTabLabel={common.newTab}>
            {t.readAll}
            <span className={styles.arrow}>
              <ArrowUpRightIcon />
            </span>
          </ExternalLink>
        </div>
      </div>
    </section>
  );
}
