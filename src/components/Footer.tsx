import { getTranslations } from "next-intl/server";
import { Link } from "@/i18n/navigation";
import { siteName } from "@/lib/site";
import { Languages, type LanguageProps } from "./Languages";
import { Wordmark } from "./Wordmark";

export async function Footer({ slugs }: LanguageProps) {
  const t = await getTranslations("nav");
  return (
    <footer className="wrap site-footer">
      <Link href="/" className="site-logo" aria-label={t("homeLabel", { brand: siteName })}><Wordmark /></Link>
      <div className="footer-links">
        <Link href="/servicos">{t("services")}</Link>
        <Link href="/precos">{t("pricing")}</Link>
        <Link href="/sobre">{t("studio")}</Link>
        <Link href="/contacto">{t("contact")}</Link>
        <Link href="/privacidade">{t("privacy")}</Link>
      </div>
      <Languages slugs={slugs} />
    </footer>
  );
}
