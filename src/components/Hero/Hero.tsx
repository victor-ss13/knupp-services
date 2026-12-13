import { CallButton } from "@/components/CallButton/CallButton";
import type { Dictionary } from "@/i18n/en";
import styles from "./Hero.module.scss";

// Larguras geradas pelo script de imagens (a maior é a largura real da foto recortada)
const HERO_WIDTHS = [480, 828, 1200, 1600, 1780] as const;
const heroSrc = (w: number) => `/images/work/knupp-floor-pattern-01-${w}.webp`;
// "arquivo 480w, arquivo 828w, ...": o navegador escolhe o menor que basta
const heroSrcSet = HERO_WIDTHS.map((w) => `${heroSrc(w)} ${w}w`).join(", ");

// Server Component: só HTML e CSS, nenhum JavaScript no navegador.
export function Hero({ t, common }: { t: Dictionary["hero"]; common: Dictionary["common"] }) {
  return (
    <section className={styles.hero} aria-labelledby="hero-title">
      {/* eslint-disable-next-line @next/next/no-img-element -- export estático com images.unoptimized: o next/image não gera srcSet, e esta é a maior imagem da primeira tela */}
      <img
        className={styles.photo}
        src={heroSrc(1200)} // reserva para navegador sem srcSet
        srcSet={heroSrcSet}
        // Em tela mais "em pé" que 4:3, o cover amplia a foto pela altura:
        // a largura desenhada é altura x 4/3 (≈ 134vh), maior que a da tela
        sizes="(max-aspect-ratio: 4/3) 134vh, 100vw"
        width={1780}
        height={1335}
        alt={t.imageAlt}
        fetchPriority="high" // maior imagem da primeira tela: baixa antes do resto
      />

      <div className={`container ${styles.content}`}>
        <h1 id="hero-title">
          {t.titleStart} <em>{t.titleEmphasis}</em>
          {t.titleEnd}
        </h1>

        <p className={styles.subtitle}>{t.subtitle}</p>
        <p className={styles.proof}>{t.proof}</p>

        <div className={styles.actions}>
          <CallButton label={common.call} />
          {/* #work: a galeria, que entra logo depois do hero */}
          <a className={styles.secondary} href="#work">
            {t.secondaryCta}
          </a>
        </div>
      </div>
    </section>
  );
}
