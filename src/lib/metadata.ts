import type { Metadata } from "next";
import { serviceSlug, type ServiceContent } from "@/content/services";
import { getPathname } from "@/i18n/base";
import { type Locale, type StaticPath, routing } from "@/i18n/routing";
import { getSiteUrl, siteName } from "@/lib/site";

export const socialLocales = { pt: "pt_PT", es: "es_ES", en: "en_GB" } as const;

export function staticPath(locale: Locale, pathname: StaticPath) {
  return getPathname({ locale, href: pathname });
}

export function servicePath(locale: Locale, service: ServiceContent) {
  return getPathname({
    locale, href: { pathname: "/servicos/[slug]", params: { slug: serviceSlug(service, locale) } },
  });
}

function localizedMetadata(
  locale: Locale, path: (language: Locale) => string, title: string, description: string,
  media?: { url: string; alt: string },
): Metadata {
  const base = getSiteUrl();
  const url = base + path(locale);
  const languages = Object.fromEntries(routing.locales.map((l) => [l, base + path(l)]));
  const image = media
    ? { ...media, url: new URL(media.url, base).href }
    : { url: base + "/" + locale + "/opengraph-image", width: 1200, height: 630, alt: siteName };
  const fullTitle = title + " | " + siteName;
  return {
    title: { absolute: fullTitle }, description,
    alternates: { canonical: url, languages: { ...languages, "x-default": languages.pt } },
    openGraph: {
      type: "website", siteName, title: fullTitle, description, url,
      locale: socialLocales[locale],
      alternateLocale: routing.locales.filter((l) => l !== locale).map((l) => socialLocales[l]),
      images: [image],
    },
    twitter: { card: "summary_large_image", title: fullTitle, description, images: [image] },
  };
}

export function pageMetadata(locale: Locale, pathname: StaticPath, title: string, description: string) {
  return localizedMetadata(locale, (language) => staticPath(language, pathname), title, description);
}

export function serviceMetadata(locale: Locale, service: ServiceContent) {
  const { seoTitle, seoDescription } = service[locale];
  return localizedMetadata(locale, (language) => servicePath(language, service), seoTitle, seoDescription);
}

export function caseMetadata(
  locale: Locale, slug: string, title: string, description: string, media: { url: string; alt: string },
) {
  return localizedMetadata(locale, (language) => getPathname({
    locale: language, href: { pathname: "/portfolio/[slug]", params: { slug } },
  }), title, description, media);
}
