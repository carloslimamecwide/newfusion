import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { after, test } from "node:test";
import robots from "../src/app/robots.ts";
import sitemap from "../src/app/sitemap.ts";
import { publishedCases } from "../src/content/portfolio.ts";
import { findServiceBySlug, services } from "../src/content/services.ts";
import { pageMetadata, serviceMetadata } from "../src/lib/metadata.ts";

// Exercise the production fallback regardless of the developer's local URL.
const configuredUrl = process.env.NEXT_PUBLIC_SITE_URL;
delete process.env.NEXT_PUBLIC_SITE_URL;
after(() => {
  if (configuredUrl !== undefined) process.env.NEXT_PUBLIC_SITE_URL = configuredUrl;
});

const origin = "https://webfusionlab.pt";
const locales = ["pt", "es", "en"];
const pages = {
  "/": { pt: "/pt", es: "/es", en: "/en" },
  "/servicos": { pt: "/pt/servicos", es: "/es/servicios", en: "/en/services" },
  "/precos": { pt: "/pt/precos", es: "/es/paquetes", en: "/en/pricing" },
  "/sobre": { pt: "/pt/sobre", es: "/es/equipo", en: "/en/about" },
  "/contacto": { pt: "/pt/contacto", es: "/es/contacto", en: "/en/contact" },
  "/privacidade": { pt: "/pt/privacidade", es: "/es/privacidad", en: "/en/privacy" },
};

function servicePaths(service) {
  return Object.fromEntries(locales.map((locale) => [
    locale, pages["/servicos"][locale] + "/" + (service[locale].slug ?? service.slug),
  ]));
}

test("sitemap lists each translated page and all 14 services once, excluding an empty portfolio", () => {
  assert.equal(services.length, 14);
  const paths = [...Object.values(pages), ...services.map(servicePaths)];
  const expected = locales.flatMap((locale) => {
    const urls = paths.map((path) => origin + path[locale]);
    if (publishedCases.length) {
      const portfolio = origin + pages["/"][locale] + "/portfolio";
      urls.push(portfolio, ...publishedCases.map(({ slug }) => portfolio + "/" + slug));
    }
    return urls;
  });
  const urls = sitemap.default().map(({ url }) => url);
  assert.equal(new Set(urls).size, urls.length);
  assert.deepEqual(urls.sort(), expected.sort());
});

test("robots allows public pages, excludes the API and points to the sitemap", () => {
  const { rules, sitemap } = robots.default();
  assert.deepEqual(rules, { userAgent: "*", allow: "/", disallow: "/api/" });
  assert.equal(sitemap, origin + "/sitemap.xml");
});

function assertAlternates(metadata, locale, paths) {
  const canonical = origin + paths[locale];
  const languages = Object.fromEntries(locales.map((lang) => [lang, origin + paths[lang]]));
  assert.deepEqual(metadata.alternates, {
    canonical, languages: { ...languages, "x-default": languages.pt },
  });
  assert.equal(metadata.openGraph.url, canonical);
}

test("static pages have a self-canonical URL and reciprocal alternates defaulting to Portuguese", () => {
  for (const [page, paths] of Object.entries(pages)) {
    for (const locale of locales) {
      assertAlternates(pageMetadata(locale, page, "Title", "Description"), locale, paths);
    }
  }
});

test("each translated service URL resolves to the same service in all three languages", () => {
  for (const service of services) {
    const paths = servicePaths(service);
    for (const locale of locales) {
      const metadata = serviceMetadata(locale, service);
      assertAlternates(metadata, locale, paths);
      const slug = metadata.alternates.canonical.split("/").at(-1);
      assert.equal(findServiceBySlug(slug, locale)?.slug, service.slug);
      assert.equal(metadata.description, service[locale].seoDescription);
      assert.equal(metadata.title.absolute, service[locale].seoTitle + " | Vuump");
    }
  }
});

function messageShape(value) {
  if (typeof value === "string") {
    assert.ok(value.trim(), "Translations must not be blank");
    return (value.match(/\{\w+\}/g) ?? []).sort();
  }
  return Object.fromEntries(Object.entries(value).map(([key, child]) => [key, messageShape(child)]));
}

test("Portuguese, Spanish and English messages share nested keys and placeholders", () => {
  const [pt, es, en] = locales.map((locale) => {
    const file = new URL(`../messages/${locale}.json`, import.meta.url);
    return messageShape(JSON.parse(readFileSync(file, "utf8")));
  });
  assert.deepEqual(es, pt);
  assert.deepEqual(en, pt);
});
