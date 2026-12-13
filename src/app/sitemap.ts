import type { MetadataRoute } from "next";
import { services } from "@/content/services";
import { publishedCases } from "@/content/portfolio";
import { routing, type StaticPath } from "@/i18n/routing";
import { getPathname } from "@/i18n/base";
import { staticPath, servicePath } from "@/lib/metadata";
import { getSiteUrl } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const pages: StaticPath[] = ["/", "/servicos", "/precos", "/sobre", "/contacto", "/privacidade"];
  if (publishedCases.length) pages.push("/portfolio");
  return routing.locales.flatMap((locale) => [
    ...pages.map((page) => staticPath(locale, page)),
    ...services.map((service) => servicePath(locale, service)),
    ...publishedCases.map(({ slug }) => getPathname({
      locale, href: { pathname: "/portfolio/[slug]", params: { slug } },
    })),
  ].map((path) => ({ url: getSiteUrl() + path })));
}
