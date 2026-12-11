// Larguras que o script de imagens gera para as fotos de 2048 px
export const WORK_WIDTHS = [480, 828, 1200, 1600, 2048] as const;

// Caminho de um arquivo: /images/work/knupp-shower-01-828.webp
export const workSrc = (file: string, width: number) =>
  `/images/work/${file}-${width}.webp`;

// "arquivo 480w, arquivo 828w, ..." para o srcSet
export const workSrcSet = (file: string, widths: readonly number[] = WORK_WIDTHS) =>
  widths.map((w) => `${workSrc(file, w)} ${w}w`).join(", ");
