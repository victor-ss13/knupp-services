// Uma avaliação real do Google. Texto e autor ficam em inglês, como no original:
// avaliação é dado, não tradução (quando entrar PT/ES, estes textos não mudam).
// "type" aqui faz o papel de uma interface do Angular/C#.
export type Review = {
  id: string; // identifica o item na lista (como o trackBy / key)
  author: string; // como aparece no Google
  rating: 1 | 2 | 3 | 4 | 5; // união de literais: o TypeScript recusa 6 ou 0
  text: string; // sem aspas e sem edição: as aspas vêm do CSS
  date: string; // aproximada (o Google só mostra "a month ago"); não aparece na tela
};

// As 3 avaliações reais. NÃO corrigir, encurtar nem juntar trechos (CLAUDE.md, doc 03).
export const reviews: readonly Review[] = [
  {
    id: "natalie-roberts",
    author: "Natalie Roberts",
    rating: 4,
    text: "Knupp Services. They did an awesome job with my kitchen. They did the black splash on the wall. It was beautiful. They worked very clean and efficient. I would recommend them to anyone. Good price too. 🙏",
    date: "Nov 2026",
  },
  {
    id: "cheyenne-crum",
    author: "Cheyenne Crum",
    rating: 5,
    text: "Knupp Services is a very professional and reliable company. Great communication, very organized, and always focused on doing things the right way. Highly recommend!",
    date: "Nov 2026",
  },
  {
    id: "realmysan",
    author: "Realmysan",
    rating: 5,
    text: "Top tier service, handled all the paperwork, very open with communication throughout the process, job was done the same day, would recommend them again for a future job.",
    date: "Nov 2026",
  },
];

// Nota do Google em 10/12/2026. Valor do Google, não calculado aqui:
// se entrar uma 4ª avaliação, o número muda no Google e estes dois precisam ser revistos.
export const reviewsSummary = {
  score: "4.7",
  count: 3,
} as const;
