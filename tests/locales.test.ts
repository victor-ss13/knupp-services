import { describe, expect, it } from "vitest";
import { isPrefixedLocale, locales, prefixedLocales } from "@/i18n/locales";

describe("locales", () => {
  it("inglês fica na raiz; pt e es têm prefixo", () => {
    expect(locales.en.path).toBe("/");
    expect(locales.pt.path).toBe("/pt");
    expect(locales.es.path).toBe("/es");
  });

  it("prefixedLocales tem só pt e es", () => {
    expect([...prefixedLocales].sort()).toEqual(["es", "pt"]);
  });

  it("isPrefixedLocale aceita só pt e es", () => {
    expect(isPrefixedLocale("pt")).toBe(true);
    expect(isPrefixedLocale("es")).toBe(true);
    expect(isPrefixedLocale("en")).toBe(false);
    expect(isPrefixedLocale("fr")).toBe(false);
    expect(isPrefixedLocale("")).toBe(false);
  });

  it("o <html lang> do português é pt-BR", () => {
    expect(locales.pt.htmlLang).toBe("pt-BR");
  });
});
