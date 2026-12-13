import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import { notFound } from "next/navigation";
import { NextIntlClientProvider, hasLocale } from "next-intl";
import { getMessages, getTranslations, setRequestLocale } from "next-intl/server";
import { routing } from "@/i18n/routing";
import { LinkParamsProvider } from "@/i18n/Link";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { PageTransition } from "@/components/PageTransition";
import { getSiteUrl, siteName } from "@/lib/site";
import { services, serviceSlug } from "@/content/services";

const manrope = localFont({
  src: "../../../node_modules/@fontsource-variable/manrope/files/manrope-latin-wght-normal.woff2",
  weight: "200 800", variable: "--font-manrope", display: "swap",
});

type Props = { children: React.ReactNode; params: Promise<{ locale: string }> };
export const viewport: Viewport = { colorScheme: "light", themeColor: "#faf9f7" };
export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}

export const metadata: Metadata = {
  metadataBase: new URL(getSiteUrl()),
  applicationName: siteName,
  title: siteName,
  verification: process.env.GOOGLE_SITE_VERIFICATION
    ? { google: process.env.GOOGLE_SITE_VERIFICATION } : undefined,
};

export default async function LocaleLayout({ children, params }: Props) {
  const { locale } = await params;
  if (!hasLocale(routing.locales, locale)) notFound();
  setRequestLocale(locale);
  const messages = await getMessages();
  const t = await getTranslations("home");
  const nav = await getTranslations("nav");
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Organization",
    "@id": getSiteUrl() + "/#organization",
    name: siteName, url: getSiteUrl(), description: t("metaDescription"),
    knowsLanguage: routing.locales,
    areaServed: ["Portugal", "Spain", "Europe"],
  };
  const slugs = Object.fromEntries(services.map(service => [
    serviceSlug(service, locale),
    Object.fromEntries(routing.locales.map(l => [l, serviceSlug(service, l)])),
  ]));

  return (
    <html lang={locale === "en" ? "en" : locale === "pt" ? "pt-PT" : "es-ES"} className={manrope.variable} data-scroll-behavior="smooth">
      <body>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }} />
        <NextIntlClientProvider messages={{ nav: messages.nav, demo: messages.demo }}>
          <LinkParamsProvider>
            <a href="#main-content" className="skip-link">{nav("skip")}</a>
            <Header slugs={slugs} />
            <main id="main-content" tabIndex={-1}>
              <PageTransition>{children}</PageTransition>
            </main>
            <Footer slugs={slugs} />
          </LinkParamsProvider>
        </NextIntlClientProvider>
      </body>
    </html>
  );
}
