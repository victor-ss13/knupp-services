import type { ReactNode } from "react";
import { Eyebrow } from "@/components/Eyebrow/Eyebrow";
import styles from "./SectionHeading.module.scss";

type SectionHeadingProps = {
  id: string; // vai no <h2>; a <section> aponta para ele com aria-labelledby
  number: string;
  label: string;
  titleStart: string;
  titleEmphasis: string; // a única palavra em itálico
  titleEnd: string;
  children?: ReactNode; // texto opcional abaixo do título (como o <ng-content>)
};

// Cabeçalho padrão das seções: "0N ── LABEL" + H2 com uma palavra em itálico
export function SectionHeading({
  id,
  number,
  label,
  titleStart,
  titleEmphasis,
  titleEnd,
  children,
}: SectionHeadingProps) {
  return (
    <div className={styles.heading} data-reveal>
      <Eyebrow number={number} label={label} />
      <h2 id={id}>
        {titleStart} <em>{titleEmphasis}</em>
        {titleEnd}
      </h2>
      {children}
    </div>
  );
}
