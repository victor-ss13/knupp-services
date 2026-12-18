import { describe, expect, it } from "vitest";
import { site } from "@/config/site";
import { reviews, reviewsSummary } from "@/data/reviews";
import { workPhotos } from "@/data/work";

describe("site", () => {
  it("o link de ligar é o mesmo número da tela, em E.164", () => {
    const digits = site.phone.display.replace(/\D/g, "");
    expect(site.phone.href).toBe(`tel:+1${digits}`);
    expect(site.phone.href).toMatch(/^tel:\+1\d{10}$/);
  });

  it("horário em horas cheias de 0 a 23, abrindo antes de fechar", () => {
    const { opens, closes } = site.hours;
    for (const hour of [opens, closes]) {
      expect(Number.isInteger(hour)).toBe(true);
      expect(hour).toBeGreaterThanOrEqual(0);
      expect(hour).toBeLessThanOrEqual(23);
    }
    expect(opens).toBeLessThan(closes);
  });

  it("links externos usam https", () => {
    for (const href of [site.url, site.instagram.href, site.google.href]) {
      expect(new URL(href).protocol).toBe("https:");
    }
  });
});

describe("avaliações", () => {
  it("ids únicos", () => {
    const ids = reviews.map((review) => review.id);
    expect(new Set(ids).size).toBe(ids.length);
  });

  it("textos e autores preenchidos", () => {
    for (const review of reviews) {
      expect(review.author.trim()).not.toBe("");
      expect(review.text.trim()).not.toBe("");
    }
  });

  it("o resumo conta as avaliações da lista", () => {
    expect(reviewsSummary.count).toBe(reviews.length);
  });
});

describe("galeria", () => {
  it("cada foto aparece uma vez, com chave e arquivo únicos", () => {
    expect(new Set(workPhotos.map((photo) => photo.key)).size).toBe(workPhotos.length);
    expect(new Set(workPhotos.map((photo) => photo.file)).size).toBe(workPhotos.length);
  });

  it("dimensões positivas", () => {
    for (const photo of workPhotos) {
      expect(photo.width).toBeGreaterThan(0);
      expect(photo.height).toBeGreaterThan(0);
    }
  });
});
