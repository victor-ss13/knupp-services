// Todo texto visível do site mora aqui, nunca dentro dos componentes.
import { to12h } from "@/lib/formatHour";

export const en = {
  meta: {
    title: "Knupp Services — Tile, marble and flooring in South Florida",
    description:
      "Tile, marble and flooring for South Florida homes, from preparation to the final detail.",
    shareImageAlt: "Gold Knupp Services K mark over a patterned tile floor",
  },
  a11y: {
    skipToContent: "Skip to content",
    language: "Language", // nome do seletor para leitor de tela
  },
  common: {
    call: "Call",
    newTab: "(opens in a new tab)",
  },
  header: {
    brand: "Knupp Services", // maiúsculas via CSS (leitor de tela lê normal)
    call: "Call", // botão do mobile; o número vem do site.ts
    // Menu de seções (só a partir de 1024px)
    nav: {
      label: "Page sections", // nome do <nav> para leitor de tela
      work: "Work",
      services: "Services",
      reviews: "Reviews",
      contact: "Contact",
    },
  },
  hero: {
    // Título em 3 partes para a palavra em itálico virar um <em>
    titleStart: "Every edge,",
    titleEmphasis: "considered",
    titleEnd: ".",
    subtitle:
      "Tile, marble and flooring for South Florida homes — from preparation to the final detail.",
    proof: "Free estimates · Over 10 years of experience",
    secondaryCta: "See the work",
    imageAlt: "Patterned tile floor set by Knupp Services",
  },
  work: {
    number: "01",
    eyebrow: "The work", // maiúsculas via CSS
    // Título em 3 partes, como no hero
    titleStart: "Finished work,",
    titleEmphasis: "up close",
    titleEnd: ".",
    intro: "Showers, kitchens, floors and details from our jobs.",
    instagramLink: "More on Instagram",
    lightbox: {
      title: "Photo viewer", // nome do diálogo para leitor de tela
      open: "View larger photo:", // + o alt da foto
      close: "Close",
      previous: "Previous photo",
      next: "Next photo",
    },
    // Legenda (só o tipo de obra) e texto alternativo de cada foto.
    // Os alts são rascunho feito pelas miniaturas: revisar com o primo.
    photos: {
      bathroom: {
        caption: "Bathroom",
        alt: "Bathroom with a freestanding tub and large-format floor tile",
      },
      shower: {
        caption: "Shower",
        alt: "Walk-in shower with marble-look wall tile and a linear drain",
      },
      niche: {
        caption: "Niche",
        alt: "Shower niche lined with mosaic tile",
      },
      fireplace: {
        caption: "Fireplace",
        alt: "Linear electric fireplace set in a floor-to-ceiling wall of blue stone-look tile",
      },
      kitchen: {
        caption: "Kitchen",
        alt: "Kitchen with a blue subway tile backsplash and a stainless steel range hood",
      },
    },
  },
  services: {
    number: "02",
    eyebrow: "Services",
    titleStart: "What we",
    titleEmphasis: "tile",
    titleEnd: ", lay and finish.",
    // Ordem = numeração na tela (01 a 07). "Flooring" sem "commercial" até o primo confirmar
    items: [
      { title: "Showers & bathrooms", text: "Walk-in showers, tub surrounds, niches and floors." },
      { title: "Kitchen transformations", text: "New surfaces that change how the room feels." },
      { title: "Tile & marble", text: "Natural stone and tile, cut and set with care." },
      { title: "Flooring", text: "LVP and tile floors." },
      { title: "Backsplashes", text: "The detail that ties a kitchen together." },
      { title: "Baseboards", text: "The clean finish at the edge of every floor." },
      {
        title: "Custom projects & more",
        text: "Tailored solutions for your space, with the same dedication to quality and detail.",
      },
    ],
  },
  reviews: {
    number: "03",
    eyebrow: "Reviews",
    // Título em 3 partes. O espaço de " words." é de propósito: depois do <em> não há espaço automático
    titleStart: "In",
    titleEmphasis: "their",
    titleEnd: " words.",
    intro: "Real reviews from Google.",
    // Linha da nota: "4.7" + "ON GOOGLE · 3 REVIEWS" (o número e a contagem vêm de reviewsSummary)
    ratingSource: "on Google",
    ratingCount: "reviews",
    source: "Google", // rodapé do cartão: "GOOGLE · 4 OF 5"
    outOf: "of", // montado no componente: `${rating} ${outOf} 5`
    readAll: "Read all reviews on Google",
    originalNote: "", // só PT e ES avisam que as avaliações estão no original em inglês
    decimalSeparator: ".", // usado na nota "4.7"
  },
  about: {
    number: "04",
    eyebrow: "About",
    // Título em 3 partes. O espaço no início de " to detail." é de propósito (como em " words.")
    titleStart: "Over ten years of",
    titleEmphasis: "attention",
    titleEnd: " to detail.",
    text: "Knupp Services is a tile and transformation company serving South Florida. Our work starts long before the first tile is set — with preparation — and ends only when the final detail is right.",
    // Os 4 valores das artes e flyers que a empresa publica. O slogan NÃO entra aqui: fica só no Footer
    values: [
      "Quality craftsmanship",
      "Attention to detail",
      "Reliable & professional",
      "Honest communication",
    ],
  },
  serviceArea: {
    number: "05",
    eyebrow: "Service area",
    titleStart: "Serving South",
    titleEmphasis: "Florida",
    titleEnd: ".",
    // Função: as horas vêm de config/site.ts
    hours: (opens: number, closes: number) =>
      `Open every day, ${to12h(opens, "AM", "PM")} to ${to12h(closes, "AM", "PM")}.`,
    mapsLink: "View on Google Maps",
  },
  contact: {
    // Título em 3 partes. O "?" cola na palavra em itálico, então não leva espaço.
    // Sem eyebrow numerado: é o fechamento da página
    titleStart: "Ready to talk about your",
    titleEmphasis: "project",
    titleEnd: "?",
    text: "Call for a free estimate.",
    instagram: "Instagram",
    google: "Google",
  },
  footer: {
    slogan: "Driven by Dedication. Focused on Results.",
    // Aviso sempre visível enquanto o primo não aprovar o site
    previewNotice: "Preview version — not yet published by Knupp Services.",
    instagram: "Instagram",
    google: "Google",
  },
  notFound: {
    metaTitle: "Page not found — Knupp Services",
    titleStart: "This page isn't",
    titleEmphasis: "here",
    titleEnd: ".",
    text: "The link may be old or mistyped. Head back to the home page or give us a call.",
    home: "Back to home",
  },
};

// Formato de todo dicionário: se faltar uma chave em outro idioma, o build quebra
export type Dictionary = typeof en;
