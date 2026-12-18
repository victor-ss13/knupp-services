import { describe, expect, it } from "vitest";
import { site } from "@/config/site";
import { locales, type Locale } from "@/i18n/locales";
import { pageMetadata } from "@/i18n/metadata";

const all = Object.keys(locales) as Locale[];

describe("pageMetadata", () => {
  it.each(all)("%s: título e descrição vêm do dicionário", (locale) => {
    const meta = pageMetadata(locale);
    expect(meta.title).toBe(locales[locale].dict.meta.title);
    expect(meta.description).toBe(locales[locale].dict.meta.description);
  });

  it.each(all)("%s: Open Graph com URL e idioma corretos", (locale) => {
    const og = pageMetadata(locale).openGraph as Record<string, unknown>;
    expect(og.url).toBe(locales[locale].path);
    expect(og.locale).toBe(locales[locale].ogLocale);
    expect(og.siteName).toBe(site.name);
  });

  it.each(all)("%s: noindex enquanto o site for prévia", (locale) => {
    const { robots } = pageMetadata(locale);
    if (site.preview) {
      expect(robots).toEqual({ index: false, follow: false });
    } else {
      expect(robots).toBeUndefined();
    }
  });

  it("metadataBase é o endereço do site", () => {
    expect(String(pageMetadata("en").metadataBase)).toBe(new URL(site.url).href);
  });
});
