// Dados do negócio (não são traduções). Parecido com um environment.ts do
// Angular, mas versionado: o telefone é público, não é segredo.
export const site = {
  phone: {
    display: "772-985-2631", // como aparece na tela
    href: "tel:+17729852631", // formato E.164: +1 (EUA) + número sem traços
  },
  instagram: {
    handle: "@knuppservices",
    href: "https://www.instagram.com/knuppservices/",
  },
} as const; // "as const": tudo vira readonly e os tipos ficam literais
