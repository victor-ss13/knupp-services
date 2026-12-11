// Todo texto visível do site mora aqui, nunca dentro dos componentes.
export const en = {
  meta: {
    title: "Knupp Services — Tile, marble and flooring in South Florida",
    description:
      "Tile, marble and flooring for South Florida homes, from preparation to the final detail.",
  },
  a11y: {
    skipToContent: "Skip to content",
  },
  header: {
    brand: "Knupp Services", // maiúsculas via CSS (leitor de tela lê normal)
    call: "Call", // botão do mobile; o número vem do site.ts
    monogram: "K", // placeholder do logo, até a origem do selo ser confirmada
  },
  hero: {
    // Título em 3 partes para a palavra em itálico virar um <em>
    titleStart: "Every edge,",
    titleEmphasis: "considered",
    titleEnd: ".",
    subtitle:
      "Tile, marble and flooring for South Florida homes — from preparation to the final detail.",
    proof: "Free estimates · Over 10 years of experience",
    primaryCta: "Call", // vira "Call 772-985-2631" no componente
    secondaryCta: "See the work",
    imageAlt: "Patterned tile floor set by Knupp Services",
  },
} as const;
