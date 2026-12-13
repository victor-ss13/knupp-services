"use client"; // o lightbox precisa de estado e eventos

import { useRef, useState, type KeyboardEvent, type MouseEvent, type TouchEvent } from "react";
import { ChevronLeftIcon } from "@/components/ChevronLeftIcon";
import { ChevronRightIcon } from "@/components/ChevronRightIcon";
import { CloseIcon } from "@/components/CloseIcon";
import type { WorkPhoto } from "@/data/work";
import { workSrc, workSrcSet } from "@/lib/images";
import styles from "./Work.module.scss";

// Foto + textos prontos: quem monta a lista é o Work (Server Component)
export type GalleryPhoto = WorkPhoto & { alt: string; caption: string };

type GalleryProps = {
  photos: readonly GalleryPhoto[]; // como um @Input()
  labels: { title: string; open: string; close: string; previous: string; next: string };
};

const SWIPE_MIN = 48; // px: abaixo disso é só um toque

export function Gallery({ photos, labels }: GalleryProps) {
  const [index, setIndex] = useState(0); // qual foto o diálogo mostra
  // Onde o dedo encostou. useRef porque mudar isto não precisa redesenhar a tela
  const swipeStart = useRef<{ x: number; y: number } | null>(null);
  const dialogRef = useRef<HTMLDialogElement>(null); // como um @ViewChild
  const current = photos[index];
  // Largura máxima da foto ampliada: a tela toda, ou a altura × a proporção dela
  const largeSizes = `min(100vw, ${Math.round((current.width / current.height) * 100)}vh)`;

  function openPhoto(position: number) {
    setIndex(position);
    dialogRef.current?.showModal(); // modal: o resto da página fica inerte
  }

  // step = -1 (anterior) ou 1 (próxima). O % faz a volta: da última vai para a primeira
  function go(step: number) {
    setIndex((value) => (value + step + photos.length) % photos.length);
  }

  function handleKeyDown(event: KeyboardEvent<HTMLDialogElement>) {
    if (event.key === "ArrowLeft") go(-1);
    if (event.key === "ArrowRight") go(1);
  }

  function handleTouchStart(event: TouchEvent<HTMLDialogElement>) {
    const { clientX, clientY } = event.touches[0];
    // 2 dedos = pinça (zoom), não é swipe
    swipeStart.current = event.touches.length === 1 ? { x: clientX, y: clientY } : null;
  }

  function handleTouchEnd(event: TouchEvent<HTMLDialogElement>) {
    const start = swipeStart.current;
    swipeStart.current = null;
    // Com zoom, arrastar serve para andar pela foto
    if (!start || (window.visualViewport?.scale ?? 1) > 1) return;

    const dx = event.changedTouches[0].clientX - start.x;
    const dy = event.changedTouches[0].clientY - start.y;
    if (Math.abs(dx) >= SWIPE_MIN && Math.abs(dx) > Math.abs(dy)) {
      go(dx < 0 ? 1 : -1);
    }
  }

  // Só fecha se o clique foi no próprio diálogo (fora da foto e dos botões)
  function closeOnOutside(event: MouseEvent<HTMLDialogElement>) {
    if (event.target === event.currentTarget) event.currentTarget.close();
  }

  return (
    <>
      <ul className={styles.grid}>
        {/* map = *ngFor; key = trackBy */}
        {photos.map((photo, position) => (
          <li key={photo.key} className={styles.item} data-reveal="fade">
            <figure className={styles.figure}>
              <button type="button" className={styles.zoom} onClick={() => openPhoto(position)}>
                {/* Nome do botão: este texto + o alt da foto */}
                <span className="sr-only">{labels.open} </span>
                {/* eslint-disable-next-line @next/next/no-img-element -- export estático com images.unoptimized: srcSet montado à mão */}
                <img
                  className={styles.photo}
                  src={workSrc(photo.file, 1200)}
                  srcSet={workSrcSet(photo.file)}
                  sizes={photo.sizes}
                  width={photo.width}
                  height={photo.height}
                  alt={photo.alt}
                  loading="lazy" // abaixo da dobra: só baixa perto de aparecer
                  decoding="async"
                />
              </button>
              <figcaption className={styles.chip}>{photo.caption}</figcaption>
            </figure>
          </li>
        ))}
      </ul>

      <dialog
        ref={dialogRef}
        className={styles.lightbox}
        aria-label={labels.title}
        onClick={closeOnOutside}
        onKeyDown={handleKeyDown}
        onTouchStart={handleTouchStart}
        onTouchEnd={handleTouchEnd}
      >
        <button
          type="button"
          className={`${styles.control} ${styles.close}`}
          onClick={() => dialogRef.current?.close()}
          aria-label={labels.close}
        >
          <CloseIcon />
        </button>
        {/* eslint-disable-next-line @next/next/no-img-element -- mesmo motivo da grade */}
        <img
          key={current.key} // foto nova = <img> novo, sem piscar a anterior
          className={styles.large}
          src={workSrc(current.file, 1600)}
          srcSet={workSrcSet(current.file)}
          sizes={largeSizes}
          width={current.width}
          height={current.height}
          alt={current.alt}
          loading="lazy" // com o diálogo fechado, não baixa
        />
        <p className={styles.caption}>{current.caption}</p>
        <div className={styles.nav}>
          <button
            type="button"
            className={`${styles.control} ${styles.previous}`}
            onClick={() => go(-1)}
            aria-label={labels.previous}
          >
            <ChevronLeftIcon />
          </button>
          {/* aria-live: o leitor de tela anuncia a troca de foto */}
          <p className={styles.counter} aria-live="polite" aria-atomic="true">
            {index + 1} / {photos.length}
            <span className="sr-only">: {current.alt}</span>
          </p>
          <button
            type="button"
            className={`${styles.control} ${styles.next}`}
            onClick={() => go(1)}
            aria-label={labels.next}
          >
            <ChevronRightIcon />
          </button>
        </div>
      </dialog>
    </>
  );
}
