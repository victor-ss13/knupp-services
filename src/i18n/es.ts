import { to12h } from "@/lib/formatHour";
import { en, type Dictionary } from "./en";

// Espanhol neutro dos EUA, com "usted". Nomes, marcas e slogan não são traduzidos: vêm do en.
export const es: Dictionary = {
  meta: {
    title: "Knupp Services — Pisos, azulejos y mármol en el sur de Florida",
    description:
      "Remodelación de baños, cocinas y pisos en el sur de Florida, desde la preparación hasta el acabado. Presupuesto gratis.",
    shareImageAlt: "Símbolo K de Knupp Services, en dorado, sobre un piso de azulejo con diseño",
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
    // Menu de seções (só a partir de 1024px)
    nav: {
      label: "Secciones de la página", // nome do <nav> para leitor de tela
      work: "Trabajos",
      services: "Servicios",
      reviews: "Reseñas",
      contact: "Contacto",
    },
  },
  hero: {
    titleStart: "Cuidamos cada",
    titleEmphasis: "detalle",
    titleEnd: ".",
    subtitle:
      "Pisos, azulejos y mármol para su hogar en el sur de Florida, desde la preparación hasta el acabado.",
    proof: "Presupuesto gratis · Más de 10 años de experiencia",
    secondaryCta: "Ver trabajos",
    imageAlt: "Piso de azulejo con diseño, instalado por Knupp Services",
  },
  work: {
    number: en.work.number,
    eyebrow: "Trabajos",
    titleStart: "Véalo de",
    titleEmphasis: "cerca",
    titleEnd: ".",
    intro: "Baños, cocinas, pisos y detalles de obras que hemos hecho.",
    instagramLink: "Ver más en Instagram",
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
        alt: "Ducha abierta con azulejo tipo mármol en la pared y desagüe lineal",
      },
      niche: {
        caption: "Nicho",
        alt: "Nicho de ducha revestido con mosaico",
      },
      fireplace: {
        caption: "Chimenea",
        alt: "Chimenea eléctrica lineal en una pared revestida de piso a techo con azulejo azul tipo piedra",
      },
      kitchen: {
        caption: "Cocina",
        alt: "Cocina con backsplash de azulejo tipo metro azul y campana de acero inoxidable",
      },
    },
  },
  services: {
    number: en.services.number,
    eyebrow: "Servicios",
    titleStart: "Del piso al",
    titleEmphasis: "acabado",
    titleEnd: ".",
    items: [
      { title: "Baños y duchas", text: "Duchas walk-in, paredes de tina, nichos y pisos." },
      {
        title: "Remodelación de cocinas",
        text: "Superficies nuevas que le cambian la cara a su cocina.",
      },
      {
        title: "Azulejos y mármol",
        text: "Cerámica y piedra natural, cortadas e instaladas con esmero.",
      },
      { title: "Pisos", text: "Instalación de pisos de vinilo (LVP) y de losetas." },
      { title: "Backsplash", text: "El toque final que une toda la cocina." },
      { title: "Zócalos", text: "El remate que deja cada piso bien terminado." },
      {
        title: "Proyectos personalizados y más",
        text: "Soluciones a la medida de su espacio, con la misma dedicación a la calidad y al detalle.",
      },
    ],
  },
  reviews: {
    number: en.reviews.number,
    eyebrow: "Reseñas",
    titleStart: "Lo dicen los",
    titleEmphasis: "clientes",
    titleEnd: ".",
    intro: "Reseñas reales publicadas en Google.",
    ratingSource: "en Google",
    ratingCount: "reseñas",
    source: en.reviews.source,
    outOf: "de",
    readAll: "Ver todas las reseñas en Google",
    originalNote: "Se muestran en inglés, su idioma original.",
    decimalSeparator: ".",
  },
  about: {
    number: en.about.number,
    eyebrow: "Nosotros",
    titleStart: "Más de diez años de",
    titleEmphasis: "oficio",
    titleEnd: ".",
    text: "Knupp Services hace trabajos de azulejo y remodelación en el sur de Florida. Para nosotros, un buen resultado empieza antes de la primera pieza, con la preparación, y solo termina cuando el último detalle está en su lugar.",
    values: [
      "Trabajo bien hecho",
      "Atención al detalle",
      "Seriedad y profesionalismo",
      "Comunicación honesta",
    ],
  },
  serviceArea: {
    number: en.serviceArea.number,
    eyebrow: "Zona de servicio",
    titleStart: "Atendemos el sur de",
    titleEmphasis: "Florida",
    titleEnd: ".",
    hours: (opens, closes) =>
      `Todos los días, de ${to12h(opens, "a.m.", "p.m.")} a ${to12h(closes, "a.m.", "p.m.")}`,
    mapsLink: "Ver en Google Maps",
  },
  contact: {
    titleStart: "¿Empezamos su",
    titleEmphasis: "proyecto",
    titleEnd: "?",
    text: "Llame y pida su presupuesto gratis.",
    instagram: en.contact.instagram,
    google: en.contact.google,
  },
  footer: {
    slogan: en.footer.slogan,
    previewNotice: "Vista previa: Knupp Services aún no ha publicado este sitio.",
    instagram: en.footer.instagram,
    google: en.footer.google,
  },
  notFound: en.notFound, // a 404 é uma só, em inglês
};
