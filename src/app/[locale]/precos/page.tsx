import { setRequestLocale } from "next-intl/server";
import { Icon } from "@/components/Icon";
import { getSecondaryContent, packageServices } from "@/content/secondary";
import { Link } from "@/i18n/navigation";
import { pageMetadata } from "@/lib/metadata";
import styles from "../secondary.module.css";

type Props = { params: Promise<{ locale: string }> };

export async function generateMetadata({ params }: Props) {
  const { locale, packages } = getSecondaryContent((await params).locale);
  return pageMetadata(locale, "/precos", packages.metaTitle, packages.description);
}

export default async function PackagesPage({ params }: Props) {
  const { locale, packages, request } = getSecondaryContent((await params).locale);
  setRequestLocale(locale);

  return (
    <>
      <div className="wrap">
        <header className={styles.intro}>
          <h1>{packages.title}<span aria-hidden="true">_</span></h1>
          <p>{packages.intro}</p>
        </header>

        <ul className={styles.packages}>
          {packageServices.map((service, index) => {
            const option = packages.options[service];
            return (
              <li key={service}>
                <Link
                  className={styles.package}
                  href={{ pathname: "/contacto", query: { service } }}
                  aria-label={`${request} — ${option.title}`}
                >
                  <span className="step-number" aria-hidden="true">0{index + 1}</span>
                  <h2>{option.title}</h2>
                  <p>{option.description}</p>
                  <span className={styles.action}>{request}<Icon name="arrow-up-right" className="row-arrow" /></span>
                </Link>
              </li>
            );
          })}
        </ul>
        <p className={styles.note}>{packages.adSpend}</p>
      </div>

      <section className={styles.band}>
        <div className={`wrap ${styles.call}`}>
          <h2>{packages.other}</h2>
          <Link className="button-inverse" href="/contacto">
            {request}<span className="button-icon"><Icon name="arrow" /></span>
          </Link>
        </div>
      </section>
    </>
  );
}
