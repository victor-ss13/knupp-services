// Dados do negócio (não são traduções). Parecido com um environment.ts do
// Angular, mas versionado: o telefone é público, não é segredo.
export const site = {
  url: "https://knuppservices.com", // domínio oficial, sem barra no fim: base do canonical, do sitemap e da prévia do link
  name: "Knupp Services", // nome do negócio (não é traduzido)
  // Interruptor de prévia: true = noindex em todas as páginas e aviso no rodapé
  preview: false as boolean,
  phone: {
    display: "772-985-2631", // como aparece na tela
    href: "tel:+17729852631", // formato E.164: +1 (EUA) + número sem traços
  },
  // Horário de funcionamento, todos os dias, em horas cheias de 0 a 23
  hours: { opens: 9, closes: 17 },
  instagram: {
    handle: "@knuppservices",
    href: "https://www.instagram.com/knuppservices/",
  },
  google: {
    href: "https://www.google.com/maps/place/Knupp+Services/@26.873965,-80.4301795,9z/data=!3m1!4b1!4m6!3m5!1s0xa006344799546251:0x9b4aa070f1dc9977!8m2!3d26.873965!4d-80.4301795!16s%2Fg%2F11z_sshh7k",
  },
  // Dados legais, exibidos no rodapé (não são traduzidos)
  legalName: "Knupp Services LLC",
  btr: "BTR #153118", // Business Tax Receipt: registro local, não é licença de obra
} as const; // "as const": tudo vira readonly e os tipos ficam literais
