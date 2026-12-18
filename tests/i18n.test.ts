import { describe, expect, it } from "vitest";
import { site } from "@/config/site";
import { locales, type Locale } from "@/i18n/locales";

// Percorre o dicionário e devolve [caminho, texto] de cada string
function strings(value: unknown, path = ""): [string, string][] {
  if (typeof value === "string") return [[path, value]];
  if (Array.isArray(value)) return value.flatMap((item, i) => strings(item, `${path}[${i}]`));
  if (value && typeof value === "object") {
    return Object.entries(value).flatMap(([key, item]) =>
      strings(item, path ? `${path}.${key}` : key),
    );
  }
  return []; // funções (ex.: serviceArea.hours) são testadas à parte
}

const all = Object.keys(locales) as Locale[];

// Vazios de propósito: só PT e ES avisam que as avaliações estão em inglês
const intentionallyEmpty: Partial<Record<Locale, string[]>> = {
  en: ["reviews.originalNote"],
};

describe("dicionários", () => {
  it.each(all)("%s: nenhum texto vazio", (locale) => {
    const empty = strings(locales[locale].dict)
      .filter(([path, text]) => text.trim() === "" && !intentionallyEmpty[locale]?.includes(path))
      .map(([path]) => path);
    expect(empty).toEqual([]);
  });

  it.each(all)("%s: listas com o mesmo tamanho do inglês", (locale) => {
    const lengths = (dict: unknown) =>
      strings(dict)
        .map(([path]) => path.replace(/\[\d+\]$/, ""))
        .reduce<Record<string, number>>(
          (acc, path) => ({ ...acc, [path]: (acc[path] ?? 0) + 1 }),
          {},
        );
    expect(lengths(locales[locale].dict)).toEqual(lengths(locales.en.dict));
  });

  it("horário em cada idioma, com as horas do site.ts", () => {
    const { opens, closes } = site.hours;
    expect(locales.en.dict.serviceArea.hours(opens, closes)).toContain("9 AM to 5 PM");
    expect(locales.es.dict.serviceArea.hours(opens, closes)).toContain("9 a.m.");
    expect(locales.es.dict.serviceArea.hours(opens, closes)).toContain("5 p.m.");
    expect(locales.pt.dict.serviceArea.hours(opens, closes)).not.toBe("");
  });

  it("nomes que não se traduzem continuam iguais", () => {
    for (const locale of all) {
      const { dict } = locales[locale];
      expect(dict.header.brand).toBe(site.name);
      expect(dict.footer.slogan).toBe(locales.en.dict.footer.slogan);
    }
  });
});
