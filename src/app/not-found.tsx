import type { Metadata } from "next";
import { CallButton } from "@/components/CallButton/CallButton";
import { Header } from "@/components/Header/Header";
import { en } from "@/i18n/en";
import styles from "./not-found.module.scss";

// Troca só o título; o resto da metadata vem do layout
export const metadata: Metadata = {
  title: en.notFound.metaTitle,
};

// Vira o out/404.html no build. Server Component, como a home.
export default function NotFound() {
  return (
    <>
      <Header t={en.header} homeHref="/" />
      <main id="main" className={styles.main}>
        <div className={`container ${styles.content}`}>
          <h1>
            {en.notFound.titleStart} <em>{en.notFound.titleEmphasis}</em>
            {en.notFound.titleEnd}
          </h1>

          <p className={styles.text}>{en.notFound.text}</p>

          <div className={styles.actions}>
            <CallButton label={en.common.call} />
            {/* eslint-disable-next-line @next/next/no-html-link-for-pages -- o <Link> aqui mandaria JavaScript também para a home */}
            <a className={styles.secondary} href="/">
              {en.notFound.home}
            </a>
          </div>
        </div>
      </main>
    </>
  );
}
