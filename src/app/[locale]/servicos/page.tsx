import { hasLocale } from "next-intl";
import { setRequestLocale } from "next-intl/server";
import { notFound } from "next/navigation";
import type { CSSProperties } from "react";
import { Icon } from "@/components/Icon";
import { team } from "@/content/secondary";
import { services, serviceSlug } from "@/content/services";
import { labels } from "@/content/services/details";
import { Link } from "@/i18n/navigation";
import { routing } from "@/i18n/routing";
import { pageMetadata } from "@/lib/metadata";
import shared from "../secondary.module.css";
import styles from "./services.module.css";

type Props = { params: Promise<{ locale: string }> };

const groups = team.map(({ name, service: group }) => ({
  name,
  group,
  entries: services.filter((service) => service.group === group),
}));
const rows = 1 + Math.max(...groups.map(({ entries }) => entries.length));

export async function generateMetadata({ params }: Props) {
  const { locale } = await params;
  if (!hasLocale(routing.locales, locale)) notFound();
  const t = labels[locale];
  return pageMetadata(locale, "/servicos", t.seoTitle, t.description);
}

export default async function ServicesPage({ params }: Props) {
  const { locale } = await params;
  if (!hasLocale(routing.locales, locale)) notFound();
  setRequestLocale(locale);
  const t = labels[locale];

  return (
    <>
      <div className="wrap">
        <header className={shared.intro}>
          <h1>{t.title.toLowerCase()}<span aria-hidden="true">_</span></h1>
          <p>{t.intro}</p>
          <div className={styles.jumpLinks}>
            {groups.map(({ group }) => (
              <a key={group} className="editorial-link" href={`#${group}`}>{t[group]}</a>
            ))}
          </div>
        </header>
        <div className={styles.directory} style={{ "--catalogue-rows": rows } as CSSProperties}>
          {groups.map(({ name, group, entries }) => (
            <section id={group} key={group} className={styles.group}>
              <header>
                <h2>{t[group]}</h2>
                <p>{name}</p>
              </header>
              <ul>
                {entries.map((service) => (
                  <li key={service.slug} id={service.slug}>
                    <Link
                      className={styles.row}
                      href={{
                        pathname: "/servicos/[slug]",
                        params: { slug: serviceSlug(service, locale) },
                      }}
                    >
                      <div>
                        <h3>{service[locale].title}</h3>
                        <p>{service[locale].short}</p>
                      </div>
                      <Icon name="arrow-up-right" className="row-arrow" />
                    </Link>
                  </li>
                ))}
              </ul>
            </section>
          ))}
        </div>
      </div>
      <section className={shared.band}>
        <div className={`wrap ${shared.call}`}>
          <h2>{t.unsure}</h2>
          <Link className="button-inverse" href="/contacto">
            {t.action}<span className="button-icon"><Icon name="arrow" /></span>
          </Link>
        </div>
      </section>
    </>
  );
}
