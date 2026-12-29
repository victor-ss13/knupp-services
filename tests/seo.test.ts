import { describe, expect, it } from "vitest";
import robots from "@/app/robots";
import sitemap from "@/app/sitemap";
import { site } from "@/config/site";
import { locales, type Locale } from "@/i18n/locales";
import { pageMetadata } from "@/i18n/metadata";
import { businessJsonLd } from "@/lib/businessJsonLd";

const all = Object.keys(locales) as Locale[];

describe("SEO", () => {
  it("site.url é só a origem, sem barra no fim", () => {
    expect(site.url).toBe(new URL(site.url).origin);
  });

  it.each(all)("%s: canonical próprio e as versões dos outros idiomas", (locale) => {
    const { alternates } = pageMetadata(locale);
    expect(alternates?.canonical).toBe(locales[locale].path);
    expect(alternates?.languages).toEqual({ en: "/", pt: "/pt", es: "/es", "x-default": "/" });
  });

  it("sitemap tem uma URL por idioma", () => {
    expect(sitemap().map(({ url }) => url)).toEqual([site.url, `${site.url}/pt`, `${site.url}/es`]);
  });

  it("robots.txt não bloqueia o site e aponta para o sitemap", () => {
    expect(robots()).toEqual({
      rules: { userAgent: "*", allow: "/" },
      sitemap: `${site.url}/sitemap.xml`,
    });
  });

  it("dados da empresa vêm do site.ts, sem nota nem avaliações", () => {
    const data = businessJsonLd();
    expect(data.telephone).toMatch(/^\+1\d{10}$/);
    expect(data.openingHoursSpecification.opens).toMatch(/^\d{2}:00$/);
    expect(data.openingHoursSpecification.closes).toMatch(/^\d{2}:00$/);
    expect(data).not.toHaveProperty("aggregateRating");
    expect(data).not.toHaveProperty("review");
  });
});
