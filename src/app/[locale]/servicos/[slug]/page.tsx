import Image from "next/image";
import { notFound } from "next/navigation";
import { hasLocale } from "next-intl";
import { setRequestLocale } from "next-intl/server";
import { Icon } from "@/components/Icon";
import { findServiceBySlug, relatedService, services, serviceSlug } from "@/content/services";
import { details, labels } from "@/content/services/details";
import { Link } from "@/i18n/navigation";
import { routing } from "@/i18n/routing";
import { serviceMetadata, servicePath, staticPath } from "@/lib/metadata";
import { getSiteUrl, siteName } from "@/lib/site";
import contactStyles from "../../contacto/contact.module.css";
import shared from "../../secondary.module.css";
import styles from "../services.module.css";

type Params = { locale: string; slug: string };
type Props = { params: Promise<Params> };

export function generateStaticParams({ params: { locale } }: { params: { locale: string } }) {
  if (!hasLocale(routing.locales, locale)) return [];
  return services.map((service) => ({ slug: serviceSlug(service, locale) }));
}

function resolveService({ locale, slug }: Params) {
  if (!hasLocale(routing.locales, locale)) notFound();
  const service = findServiceBySlug(slug, locale);
  if (!service) notFound();
  return { locale, service };
}

export async function generateMetadata({ params }: Props) {
  const { locale, service } = resolveService(await params);
  return serviceMetadata(locale, service);
}

export default async function ServiceDetailPage({ params }: Props) {
  const { locale, service } = resolveService(await params);
  setRequestLocale(locale);
  const t = labels[locale];
  const { title, short } = service[locale];
  const copy = details[locale][service.slug];
  const related = relatedService(service.slug);
  const contact = { pathname: "/contacto", query: { service: service.slug } } as const;
  const base = getSiteUrl();
  const url = base + servicePath(locale, service);
  const schema = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Service",
        name: title,
        description: short,
        url,
        provider: { "@id": base + "/#organization" },
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: siteName, item: base + staticPath(locale, "/") },
          { "@type": "ListItem", position: 2, name: t.title, item: base + staticPath(locale, "/servicos") },
          { "@type": "ListItem", position: 3, name: title, item: url },
        ],
      },
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schema).replace(/</g, "\\u003c") }}
      />
      <div className={`wrap ${styles.detail}`}>
        <Link className="editorial-link" href={{ pathname: "/servicos", hash: service.slug }}>
          <Icon name="arrow-left" />{t.all}
        </Link>
        <header className={styles.hero}>
          <div>
            <h1>{title}</h1>
            <p>{short}</p>
            <div className={styles.actions}>
              <Link className="button-primary" href={contact}>
                {t.action}<span className="button-icon"><Icon name="arrow" /></span>
              </Link>
              <Link className="editorial-link" href={{
                pathname: "/servicos/[slug]", params: { slug: serviceSlug(related, locale) },
              }}>
                {related[locale].title}<Icon name="arrow" size={18} />
              </Link>
            </div>
          </div>
          <div className={styles.image}>
            <Image src={service.image} alt="" fill sizes="(max-width: 768px) 90vw, (max-width: 1536px) 38vw, 580px" />
          </div>
        </header>
        <section className={styles.scope}>
          <h2>{t.includes}</h2>
          <div>
            <p>{copy.pitch}</p>
            <ul>
              {copy.includes.map((item) => (
                <li key={item}><Icon name="check" size={20} />{item}</li>
              ))}
            </ul>
          </div>
        </section>
      </div>
      <section className={shared.band}>
        <div className="wrap process">
          <h2>{t.process}</h2>
          <ol>
            {copy.process.map((step, index) => (
              <li key={step}><span aria-hidden="true">0{index + 1}</span>{step}</li>
            ))}
          </ol>
        </div>
      </section>
      <section className={`wrap ${contactStyles.faq}`}>
        <h2>{t.faq}</h2>
        <div>
          <details>
            <summary>{copy.question}<span aria-hidden="true">+</span></summary>
            <p>{copy.answer}</p>
          </details>
          <details>
            <summary>{t.pricing}<span aria-hidden="true">+</span></summary>
            <p>{t.quote}</p>
          </details>
        </div>
        <div className={styles.actions}>
          <Link className="button-primary" href={contact}>
            {t.action}<span className="button-icon"><Icon name="arrow" /></span>
          </Link>
          <Link className="editorial-link" href="/precos">{t.packs}</Link>
        </div>
      </section>
    </>
  );
}
