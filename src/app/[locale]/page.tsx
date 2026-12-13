import Image from "next/image";
import { hasLocale } from "next-intl";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { notFound } from "next/navigation";
import { HeroSculpture } from "@/components/HeroSculpture";
import { CampaignDemo } from "@/components/CampaignDemo";
import { Icon } from "@/components/Icon";
import { getService, serviceSlug, type ServiceSlug } from "@/content/services";
import { Link } from "@/i18n/navigation";
import { routing } from "@/i18n/routing";
import { pageMetadata } from "@/lib/metadata";

type Props = { params: Promise<{ locale: string }> };
const groups = {
  development: ["sites-landing-pages", "web-applications", "integrations-apis"],
  marketing: ["social-media", "paid-ads", "seo"],
} satisfies Record<string, ServiceSlug[]>;

export async function generateMetadata({ params }: Props) {
  const { locale } = await params;
  if (!hasLocale(routing.locales, locale)) notFound();
  const t = await getTranslations({ locale, namespace: "home" });
  return pageMetadata(locale, "/", t("metaTitle"), t("metaDescription"));
}

export default async function HomePage({ params }: Props) {
  const { locale } = await params;
  if (!hasLocale(routing.locales, locale)) notFound();
  setRequestLocale(locale);
  const t = await getTranslations("home");
  const nav = await getTranslations("nav");
  const request = (
    <Link href="/contacto" className="button-primary">
      {nav("cta")}<span className="button-icon"><Icon name="arrow" /></span>
    </Link>
  );

  return (
    <>
      <section className="wrap home-hero">
        <div className="hero-copy">
          <h1>
            <span>{t("title.0")}</span>{" "}
            <span>{t("title.1")}</span>{" "}
            <span>{t("title.2")}<span aria-hidden="true">_</span></span>
          </h1>
          <p className="body-copy">{t("subtitle")}</p>
          <div className="hero-actions">
            {request}
            <Link href="/precos" className="editorial-link">{t("packages")}</Link>
          </div>
        </div>
        <div className="hero-art">
          <HeroSculpture alt={t("art")} />
        </div>
      </section>

      <section className="dark-band" id="servicos">
        <div className="wrap home-columns home-services">
          <div>
            <h2>{t("services")}</h2>
            <Link href="/servicos" className="editorial-link">{t("all")}</Link>
          </div>
          {(["development", "marketing"] as const).map((group, i) => (
            <div key={group}>
              <h3>{t(group)}</h3>
              <ul>
                {groups[group].map((id, j) => {
                  const item = getService(id)!;
                  return (
                    <li key={id}>
                      <Link href={{ pathname: "/servicos/[slug]", params: { slug: serviceSlug(item, locale) } }}>
                        {t("links." + (i * 3 + j))}<Icon name="arrow-up-right" className="row-arrow" />
                      </Link>
                    </li>
                  );
                })}
              </ul>
            </div>
          ))}
        </div>
      </section>

      <section className="demo" id="trabalho">
        <div className="wrap demo-inner">
          <div>
            <p className="eyebrow">{t("demo")}</p>
            <h2>{t("demoTitle")}</h2>
            <p className="demo-description body-copy">{t("demoText")}</p>
            <CampaignDemo label={t("demoAction")} />
          </div>
          <Image src="/images/editorial/architecture-demo.webp" width={1536} height={1024}
            alt={t("demoAlt")} sizes="(max-width: 767px) 100vw, 64vw" />
        </div>
      </section>

      <section id="equipa" className="wrap home-columns home-team">
        <div>
          <h2>{t("team")}</h2>
          <Link href="/sobre" className="editorial-link">{t("meet")}</Link>
        </div>
        <article className="team-profile">
          <h3>Carlos Lima</h3>
          <p className="team-role">{t("development")}</p>
          <p>{t("carlos")}</p>
        </article>
        <article className="team-profile">
          <h3>Catarina Ferreira</h3>
          <p className="team-role">{t("marketing")}</p>
          <p>{t("catarina")}</p>
        </article>
      </section>

      <section id="processo" className="dark-band">
        <div className="wrap process">
          <h2>{t("process")}</h2>
          <ol>{[0, 1, 2, 3].map(step => (
            <li key={step}><span aria-hidden="true">0{step + 1}</span>{t("steps." + step)}</li>
          ))}</ol>
        </div>
      </section>
      <section className="wrap home-cta">
        <h2>{t("cta")}</h2>
        {request}
      </section>
    </>
  );
}
