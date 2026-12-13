"use client"; // o lightbox vai precisar de estado e eventos

import type { WorkPhoto } from "@/data/work";
import { workSrc, workSrcSet } from "@/lib/images";
import styles from "./Work.module.scss";

// Foto + textos prontos: quem monta a lista é o Work (Server Component)
export type GalleryPhoto = WorkPhoto & { alt: string; caption: string };

type GalleryProps = {
  photos: readonly GalleryPhoto[]; // como um @Input()
};

export function Gallery({ photos }: GalleryProps) {
  return (
    <ul className={styles.grid}>
      {/* map = *ngFor; key = trackBy */}
      {photos.map((photo) => (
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
              alt={photo.alt}
              loading="lazy" // abaixo da dobra: só baixa perto de aparecer
              decoding="async"
            />
            <figcaption className={styles.chip}>{photo.caption}</figcaption>
          </figure>
        </li>
      ))}
    </ul>
  );
}
