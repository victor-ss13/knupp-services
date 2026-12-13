import { en, type Dictionary } from "./en";

// Português do Brasil. Nomes, marcas e slogan não são traduzidos: vêm do en.
export const pt: Dictionary = {
  meta: {
    title: "Knupp Services — Revestimentos, mármore e pisos no sul da Flórida",
    description:
      "Revestimentos, mármore e pisos para casas no sul da Flórida, do preparo ao último detalhe.",
  },
  a11y: {
    skipToContent: "Ir para o conteúdo",
    language: "Idioma", // nome do seletor para leitor de tela
  },
  common: {
    call: "Ligar",
    newTab: "(abre em nova aba)",
  },
  header: {
    brand: en.header.brand,
    call: "Ligar",
  },
  hero: {
    titleStart: "Cada canto,",
    titleEmphasis: "pensado",
    titleEnd: ".",
    subtitle:
      "Revestimentos, mármore e pisos para casas no sul da Flórida — do preparo ao último detalhe.",
    proof: "Orçamento grátis · Mais de 10 anos de experiência",
    secondaryCta: "Ver os trabalhos",
    imageAlt: "Piso com revestimento estampado, assentado pela Knupp Services",
  },
  work: {
    number: en.work.number,
    eyebrow: "Trabalhos",
    titleStart: "Trabalhos prontos,",
    titleEmphasis: "de perto",
    titleEnd: ".",
    intro: "Boxes, cozinhas, pisos e detalhes das nossas obras.",
    instagramLink: "Mais no Instagram",
    lightbox: {
      title: "Visualizador de fotos",
      open: "Ampliar foto:",
      close: "Fechar",
      previous: "Foto anterior",
      next: "Próxima foto",
    },
    photos: {
      bathroom: {
        caption: "Banheiro",
        alt: "Banheiro com banheira solta e piso de peças grandes",
      },
      shower: {
        caption: "Box",
        alt: "Box aberto com parede em revestimento imitando mármore e ralo linear",
      },
      niche: {
        caption: "Nicho",
        alt: "Nicho de box revestido com pastilhas",
      },
      marble: {
        caption: "Mármore",
        alt: "Piso em revestimento imitando mármore, com veios cinza",
      },
      kitchen: {
        caption: "Cozinha",
        alt: "Cozinha com parede da pia em azulejo de metrô azul e coifa de inox",
      },
    },
  },
  services: {
    number: en.services.number,
    eyebrow: "Serviços",
    titleStart: "O que",
    titleEmphasis: "revestimos",
    titleEnd: ", assentamos e finalizamos.",
    items: [
      { title: "Boxes e banheiros", text: "Box sem degrau, paredes de banheira, nichos e pisos." },
      {
        title: "Transformação de cozinhas",
        text: "Novas superfícies que mudam a cara do ambiente.",
      },
      {
        title: "Revestimentos e mármore",
        text: "Pedra natural e revestimento, cortados e assentados com cuidado.",
      },
      { title: "Pisos", text: "Pisos vinílicos (LVP) e de cerâmica ou porcelanato." },
      { title: "Revestimento de pia", text: "O detalhe que dá unidade à cozinha." },
      { title: "Rodapés", text: "O acabamento limpo na borda de cada piso." },
    ],
  },
  reviews: {
    number: en.reviews.number,
    eyebrow: "Avaliações",
    titleStart: "Com as",
    titleEmphasis: "próprias",
    titleEnd: " palavras.",
    intro: "Avaliações reais do Google.",
    ratingSource: "no Google",
    ratingCount: "avaliações",
    source: "Avaliação no Google",
    outOf: "de",
    readAll: "Ler todas as avaliações no Google",
    originalNote: "Textos originais, em inglês.",
    decimalSeparator: ",",
  },
  about: {
    number: en.about.number,
    eyebrow: "Sobre",
    titleStart: "Mais de dez anos de",
    titleEmphasis: "atenção",
    titleEnd: " aos detalhes.",
    text: "A Knupp Services é uma empresa de revestimentos e transformação de ambientes que atende o sul da Flórida. Nosso trabalho começa muito antes de a primeira peça ser assentada — no preparo — e só termina quando o último detalhe está certo.",
    values: [
      "Trabalho de qualidade",
      "Atenção aos detalhes",
      "Confiança e profissionalismo",
      "Comunicação honesta",
    ],
  },
  serviceArea: {
    number: en.serviceArea.number,
    eyebrow: "Área de atendimento",
    titleStart: "Atendemos o sul da",
    titleEmphasis: "Flórida",
    titleEnd: ".",
    hours: "Aberto todos os dias, das 9h às 17h.",
    mapsLink: "Ver no Google Maps",
  },
  contact: {
    titleStart: "Vamos falar sobre o seu",
    titleEmphasis: "projeto",
    titleEnd: "?",
    text: "Ligue e peça um orçamento grátis.",
    instagram: en.contact.instagram,
    google: en.contact.google,
  },
  footer: {
    slogan: en.footer.slogan,
    previewNotice: "Versão de prévia — ainda não publicada pela Knupp Services.",
    instagram: en.footer.instagram,
    google: en.footer.google,
  },
  notFound: en.notFound, // a 404 é uma só, em inglês
};
