import type { Metadata } from "next";
import { CallButton } from "@/components/CallButton/CallButton";
import { Header } from "@/components/Header/Header";
import { RootDocument } from "@/components/RootDocument";
import { site } from "@/config/site";
import { en } from "@/i18n/en";
import styles from "./global-not-found.module.scss";

export const metadata: Metadata = {
  title: en.notFound.metaTitle,
  robots: site.preview ? { index: false, follow: false } : undefined,
};

// Vira o out/404.html no build. Com um root layout por idioma, a 404 não usa layout
// nenhum: monta o próprio <html>. Server Component, como a home.
export default function GlobalNotFound() {
  return (
    <RootDocument lang="en" skipLabel={en.a11y.skipToContent}>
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
    </RootDocument>
  );
}
