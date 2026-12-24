import type { Dictionary } from "@/i18n/en";

// Só as chaves que existem em work.photos do dicionário ("bathroom" | "shower" | ...).
// Se uma chave for digitada errada, o TypeScript acusa.
type PhotoKey = keyof Dictionary["work"]["photos"];

export type WorkPhoto = {
  key: PhotoKey;
  file: string; // nome-base em public/images/work
  width: number; // tamanho real da foto (evita salto de layout)
  height: number;
  sizes: string; // largura em que a foto aparece, para o navegador escolher o arquivo
};

// A ordem importa: o CSS posiciona pela ordem (1ª, 2ª...)
export const workPhotos: readonly WorkPhoto[] = [
  {
    key: "bathroom",
    file: "knupp-bathroom-tub-01",
    width: 2048,
    height: 1536,
    sizes: "(min-width: 1024px) 60vw, 100vw",
  },
  {
    key: "shower",
    file: "knupp-shower-01",
    width: 2048,
    height: 2731,
    sizes: "(min-width: 1024px) 40vw, 50vw",
  },
  {
    key: "niche",
    file: "knupp-shower-niche-01",
    width: 2048,
    height: 2731,
    sizes: "(min-width: 1024px) 30vw, 50vw",
  },
  {
    key: "fireplace",
    file: "knupp-fireplace-01",
    width: 2048,
    height: 1536,
    sizes: "(min-width: 1024px) 40vw, 50vw",
  },
  {
    key: "kitchen",
    file: "knupp-kitchen-backsplash-01",
    width: 2048,
    height: 1536,
    sizes: "(min-width: 1024px) 40vw, 90vw",
  },
];
