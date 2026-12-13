import { en, type Dictionary } from "./en";

// Espanhol neutro dos EUA, com "usted". Nomes, marcas e slogan não são traduzidos: vêm do en.
export const es: Dictionary = {
  meta: {
    title: "Knupp Services — Azulejos, mármol y pisos en el sur de Florida",
    description:
      "Azulejos, mármol y pisos para hogares del sur de Florida, desde la preparación hasta el último detalle.",
  },
  a11y: {
    skipToContent: "Saltar al contenido",
    language: "Idioma", // nome do seletor para leitor de tela
  },
  common: {
    call: "Llamar",
    newTab: "(se abre en una pestaña nueva)",
  },
  header: {
    brand: en.header.brand,
    call: "Llamar",
  },
  hero: {
    titleStart: "Cada borde,",
    titleEmphasis: "cuidado",
    titleEnd: ".",
    subtitle:
      "Azulejos, mármol y pisos para hogares del sur de Florida: desde la preparación hasta el último detalle.",
    proof: "Estimados gratis · Más de 10 años de experiencia",
    secondaryCta: "Ver los trabajos",
    imageAlt: "Piso de azulejo con diseño, instalado por Knupp Services",
  },
  work: {
    number: en.work.number,
    eyebrow: "Trabajos",
    titleStart: "Trabajos terminados,",
    titleEmphasis: "de cerca",
    titleEnd: ".",
    intro: "Duchas, cocinas, pisos y detalles de nuestros trabajos.",
    instagramLink: "Más en Instagram",
    lightbox: {
      title: "Visor de fotos",
      open: "Ampliar foto:",
      close: "Cerrar",
      previous: "Foto anterior",
      next: "Foto siguiente",
    },
    photos: {
      bathroom: {
        caption: "Baño",
        alt: "Baño con tina independiente y piso de azulejo de gran formato",
      },
      shower: {
        caption: "Ducha",
        alt: "Ducha sin bordillo con azulejo tipo mármol en la pared y desagüe lineal",
      },
      niche: {
        caption: "Nicho",
        alt: "Nicho de ducha revestido con mosaico",
      },
      marble: {
        caption: "Mármol",
        alt: "Piso de azulejo tipo mármol con vetas grises",
      },
      kitchen: {
        caption: "Cocina",
        alt: "Cocina con salpicadero de azulejo tipo metro azul y campana de acero inoxidable",
      },
    },
  },
  services: {
    number: en.services.number,
    eyebrow: "Servicios",
    titleStart: "Lo que",
    titleEmphasis: "revestimos",
    titleEnd: ", instalamos y terminamos.",
    items: [
      { title: "Duchas y baños", text: "Duchas sin bordillo, paredes de tina, nichos y pisos." },
      {
        title: "Transformación de cocinas",
        text: "Superficies nuevas que cambian cómo se siente el espacio.",
      },
      {
        title: "Azulejos y mármol",
        text: "Piedra natural y azulejo, cortados e instalados con cuidado.",
      },
      { title: "Pisos", text: "Pisos de vinilo (LVP) y de azulejo." },
      { title: "Salpicaderos", text: "El detalle que une toda la cocina." },
      { title: "Zócalos", text: "El acabado limpio en el borde de cada piso." },
    ],
  },
  reviews: {
    number: en.reviews.number,
    eyebrow: "Reseñas",
    titleStart: "En sus",
    titleEmphasis: "propias",
    titleEnd: " palabras.",
    intro: "Reseñas reales de Google.",
    ratingSource: "en Google",
    ratingCount: "reseñas",
    source: "Reseña de Google",
    outOf: "de",
    readAll: "Ver todas las reseñas en Google",
    originalNote: "Textos originales, en inglés.",
    decimalSeparator: ".",
  },
  about: {
    number: en.about.number,
    eyebrow: "Nosotros",
    titleStart: "Más de diez años de",
    titleEmphasis: "atención",
    titleEnd: " al detalle.",
    text: "Knupp Services es una empresa de azulejos y transformación de espacios que atiende el sur de Florida. Nuestro trabajo empieza mucho antes de colocar la primera pieza, con la preparación, y solo termina cuando el último detalle está bien.",
    values: [
      "Trabajo de calidad",
      "Atención al detalle",
      "Confiables y profesionales",
      "Comunicación honesta",
    ],
  },
  serviceArea: {
    number: en.serviceArea.number,
    eyebrow: "Zona de servicio",
    titleStart: "Atendemos el sur de",
    titleEmphasis: "Florida",
    titleEnd: ".",
    hours: "Abierto todos los días, de 9 a.m. a 5 p.m.",
    mapsLink: "Ver en Google Maps",
  },
  contact: {
    titleStart: "¿Hablamos de su",
    titleEmphasis: "proyecto",
    titleEnd: "?",
    text: "Llame y pida un estimado gratis.",
    instagram: en.contact.instagram,
    google: en.contact.google,
  },
  footer: {
    slogan: en.footer.slogan,
    previewNotice: "Versión preliminar: aún no publicada por Knupp Services.",
    instagram: en.footer.instagram,
    google: en.footer.google,
  },
  notFound: en.notFound, // a 404 é uma só, em inglês
};
