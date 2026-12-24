import { existsSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { describe, expect, it } from "vitest";
import { workPhotos } from "@/data/work";
import { WORK_WIDTHS, brandLogo, heroPhoto, workSrc, workSrcSet } from "@/lib/images";

// "/images/work/x.webp" -> caminho real dentro de public/
const publicFile = (src: string) => fileURLToPath(new URL(`../public${src}`, import.meta.url));

describe("workSrc", () => {
  it("monta o caminho do arquivo com a largura", () => {
    expect(workSrc("knupp-shower-01", 828)).toBe("/images/work/knupp-shower-01-828.webp");
  });
});

describe("workSrcSet", () => {
  it("lista todas as larguras padrão, na ordem", () => {
    const parts = workSrcSet("foto").split(", ");
    expect(parts).toHaveLength(WORK_WIDTHS.length);
    expect(parts[0]).toBe("/images/work/foto-480.webp 480w");
    expect(parts.at(-1)).toBe("/images/work/foto-2048.webp 2048w");
  });

  it("aceita larguras próprias", () => {
    expect(workSrcSet("foto", [100, 200])).toBe(
      "/images/work/foto-100.webp 100w, /images/work/foto-200.webp 200w",
    );
  });
});

// Pega foto que falta gerar (npm run images) antes do deploy
describe("arquivos das fotos", () => {
  it.each(workPhotos.map((photo) => photo.file))(
    "galeria: %s existe em todas as larguras",
    (file) => {
      for (const width of WORK_WIDTHS) {
        expect(existsSync(publicFile(workSrc(file, width))), `${file}-${width}`).toBe(true);
      }
    },
  );

  it("logo do header existe", () => {
    expect(existsSync(publicFile(brandLogo.src))).toBe(true);
  });

  it("hero: todas as larguras e o recorte em pé existem", () => {
    for (const width of heroPhoto.widths) {
      expect(existsSync(publicFile(workSrc(heroPhoto.file, width))), `${width}`).toBe(true);
    }
    const { portrait } = heroPhoto;
    expect(existsSync(publicFile(workSrc(portrait.file, portrait.width)))).toBe(true);
  });

  it("hero: a maior largura é o tamanho real da foto", () => {
    expect(Math.max(...heroPhoto.widths)).toBe(heroPhoto.width);
  });

  it("hero não se repete na galeria", () => {
    expect(workPhotos.map((photo) => photo.file)).not.toContain(heroPhoto.file);
  });
});
