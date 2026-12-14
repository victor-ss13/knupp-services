import { CallButton } from "@/components/CallButton/CallButton";
import type { Dictionary } from "@/i18n/en";
import { heroPhoto, workSrc, workSrcSet } from "@/lib/images";
import styles from "./Hero.module.scss";

// Server Component: só HTML e CSS, nenhum JavaScript no navegador.
export function Hero({ t, common }: { t: Dictionary["hero"]; common: Dictionary["common"] }) {
  return (
    <section className={styles.hero} aria-labelledby="hero-title">
      <picture>
        <source
          media={heroPhoto.portrait.media}
          srcSet={workSrc(heroPhoto.portrait.file, heroPhoto.portrait.width)}
        />
        {/* export estático com images.unoptimized: o next/image não gera srcSet, e esta é a maior imagem da primeira tela */}
        <img
          className={styles.photo}
          src={workSrc(heroPhoto.file, 1200)} // reserva para navegador sem srcSet
          // O navegador escolhe o menor arquivo que basta
          srcSet={workSrcSet(heroPhoto.file, heroPhoto.widths)}
          // Em tela mais "em pé" que 4:3, o cover amplia a foto pela altura:
          // a largura desenhada é altura x 4/3 (≈ 134vh), maior que a da tela
          sizes="(max-aspect-ratio: 4/3) 134vh, 100vw"
          width={heroPhoto.width}
          height={heroPhoto.height}
          alt={t.imageAlt}
          fetchPriority="high" // maior imagem da primeira tela: baixa antes do resto
        />
      </picture>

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
