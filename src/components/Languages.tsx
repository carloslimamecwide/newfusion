"use client";

import { useLocale, useTranslations } from "next-intl";
import { useParams } from "next/navigation";
import { Link, usePathname } from "@/i18n/navigation";
import { routing, type Locale } from "@/i18n/routing";

export type LanguageProps = { slugs: Record<string, Record<string, string>> };

export function Languages({ slugs }: LanguageProps) {
  const locale = useLocale();
  const t = useTranslations("nav");
  const path = usePathname();
  const { slug } = useParams<{ slug?: string }>();

  function destination(target: Locale) {
    if (path === "/servicos/[slug]") {
      const otherSlug = slug && slugs[slug]?.[target];
      return otherSlug ? { pathname: path, params: { slug: otherSlug } } : "/servicos";
    }
    if (path === "/portfolio/[slug]") {
      return slug ? { pathname: path, params: { slug } } : "/portfolio";
    }
    return path;
  }

  return (
    <nav className="languages" aria-label={t("language")}>
      {routing.locales.map((language) => (
        <Link key={language} locale={language} href={destination(language)}
          aria-current={language === locale ? "true" : undefined} hrefLang={language}
          lang={language} prefetch={false}>
          {language.toUpperCase()}
        </Link>
      ))}
    </nav>
  );
}
