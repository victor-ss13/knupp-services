// Larguras que o script de imagens gera para as fotos de 2048 px
export const WORK_WIDTHS = [480, 828, 1200, 1600, 2048] as const;

// Caminho de um arquivo: /images/work/knupp-shower-01-828.webp
export const workSrc = (file: string, width: number) => `/images/work/${file}-${width}.webp`;

// "arquivo 480w, arquivo 828w, ..." para o srcSet
export const workSrcSet = (file: string, widths: readonly number[] = WORK_WIDTHS) =>
  widths.map((w) => `${workSrc(file, w)} ${w}w`).join(", ");

// Logo do header: vetor com fundo transparente. width e height são os do viewBox;
// a altura na tela vem de --logo-h (_tokens.scss)
export const brandLogo = {
  src: "/images/knupp-logo.svg",
  width: 740,
  height: 784,
} as const;

// Foto do hero: recortada pelo script, então a maior largura é a real dela (1780)
export const heroPhoto = {
  file: "knupp-floor-pattern-01",
  widths: [480, 828, 1200, 1600, 1780],
  width: 1780,
  height: 1335,
  // Recorte central de mesma altura, para celular em pé. A proporção (0,7) precisa ser
  // maior ou igual à da tela da media query, senão o cover amplia a foto
  portrait: {
    file: "knupp-floor-pattern-01-portrait",
    width: 934,
    media: "(max-width: 767px) and (max-aspect-ratio: 7/10)",
  },
} as const;
