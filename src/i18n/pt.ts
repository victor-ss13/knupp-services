import { en, type Dictionary } from "./en";

// Português do Brasil. Nomes, marcas e slogan não são traduzidos: vêm do en.
export const pt: Dictionary = {
  meta: {
    title: "Knupp Services — Pisos, revestimentos e mármore no sul da Flórida",
    description:
      "Reforma de banheiros, cozinhas e pisos no sul da Flórida, do preparo ao acabamento. Orçamento gratuito.",
    shareImageAlt:
      "Símbolo K da Knupp Services, em dourado, sobre um piso de revestimento estampado",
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
    // Menu de seções (só a partir de 1024px)
    nav: {
      label: "Seções da página", // nome do <nav> para leitor de tela
      work: "Trabalhos",
      services: "Serviços",
      reviews: "Avaliações",
      contact: "Contato",
    },
  },
  hero: {
    titleStart: "Capricho em cada",
    titleEmphasis: "detalhe",
    titleEnd: ".",
    subtitle:
      "Pisos, revestimentos e mármore para a sua casa no sul da Flórida, do preparo ao acabamento.",
    proof: "Orçamento gratuito · Mais de 10 anos de experiência",
    secondaryCta: "Ver os trabalhos",
    imageAlt: "Piso com revestimento estampado, assentado pela Knupp Services",
  },
  work: {
    number: en.work.number,
    eyebrow: "Trabalhos",
    titleStart: "Veja de",
    titleEmphasis: "perto",
    titleEnd: ".",
    intro: "Banheiros, cozinhas, pisos e detalhes de obras que fizemos.",
    instagramLink: "Veja mais no Instagram",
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
        alt: "Banheiro com banheira independente e piso de peças grandes",
      },
      shower: {
        caption: "Box",
        alt: "Box aberto com parede em revestimento imitando mármore e ralo linear",
      },
      niche: {
        caption: "Nicho",
        alt: "Nicho de box revestido com pastilhas",
      },
      fireplace: {
        caption: "Lareira",
        alt: "Lareira elétrica linear em parede revestida do piso ao teto com peças azuis que imitam pedra",
      },
      kitchen: {
        caption: "Cozinha",
        alt: "Cozinha com backsplash de azulejo metrô azul e coifa de inox",
      },
    },
  },
  services: {
    number: en.services.number,
    eyebrow: "Serviços",
    titleStart: "Do piso ao",
    titleEmphasis: "acabamento",
    titleEnd: ".",
    items: [
      { title: "Banheiros e boxes", text: "Box, área da banheira, nichos e piso do banheiro." },
      {
        title: "Reforma de cozinhas",
        text: "Revestimentos novos que mudam a cara do ambiente.",
      },
      {
        title: "Revestimentos e mármore",
        text: "Cerâmica e pedra natural, com corte e assentamento cuidadosos.",
      },
      { title: "Pisos", text: "Instalação de piso vinílico (LVP) e de piso cerâmico." },
      {
        title: "Backsplash",
        text: "O revestimento acima da bancada que dá o toque final à cozinha.",
      },
      { title: "Rodapés", text: "O arremate que deixa o piso com cara de pronto." },
      {
        title: "Projetos personalizados e mais",
        text: "Soluções sob medida para o seu espaço, com a mesma dedicação à qualidade e aos detalhes.",
      },
    ],
  },
  reviews: {
    number: en.reviews.number,
    eyebrow: "Avaliações",
    titleStart: "Quem contratou,",
    titleEmphasis: "conta",
    titleEnd: ".",
    intro: "Avaliações reais, publicadas no Google.",
    ratingSource: "no Google",
    ratingCount: "avaliações",
    source: en.reviews.source,
    outOf: "de",
    readAll: "Ler todas as avaliações no Google",
    originalNote: "Mantidas no original, em inglês.",
    decimalSeparator: ",",
  },
  about: {
    number: en.about.number,
    eyebrow: "Quem somos",
    titleStart: "Mais de dez anos de",
    titleEmphasis: "mão na massa",
    titleEnd: ".",
    text: "A Knupp Services trabalha com revestimentos e reformas no sul da Flórida. Para nós, um bom resultado começa antes da primeira peça, no preparo, e só termina quando o último detalhe está no lugar.",
    values: [
      "Trabalho bem-feito",
      "Atenção aos detalhes",
      "Seriedade e profissionalismo",
      "Comunicação transparente",
    ],
  },
  serviceArea: {
    number: en.serviceArea.number,
    eyebrow: "Onde atendemos",
    titleStart: "Atendemos o sul da",
    titleEmphasis: "Flórida",
    titleEnd: ".",
    hours: (opens, closes) => `Todos os dias, das ${opens}h às ${closes}h.`,
    mapsLink: "Ver no Google Maps",
  },
  contact: {
    titleStart: "Vamos tirar sua obra do",
    titleEmphasis: "papel",
    titleEnd: "?",
    text: "Ligue e peça seu orçamento gratuito.",
    instagram: en.contact.instagram,
    google: en.contact.google,
  },
  footer: {
    slogan: en.footer.slogan,
    previewNotice: "Prévia do site, ainda não publicada pela Knupp Services.",
    instagram: en.footer.instagram,
    google: en.footer.google,
  },
  notFound: en.notFound, // a 404 é uma só, em inglês
};
