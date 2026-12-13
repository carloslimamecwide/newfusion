import { setRequestLocale } from "next-intl/server";
import { Icon } from "@/components/Icon";
import { getSecondaryContent } from "@/content/secondary";
import { Link } from "@/i18n/navigation";
import { pageMetadata } from "@/lib/metadata";
import styles from "../secondary.module.css";

type Props = { params: Promise<{ locale: string }> };

export async function generateMetadata({ params }: Props) {
  const { locale, privacy } = getSecondaryContent((await params).locale);
  return pageMetadata(locale, "/privacidade", privacy.metaTitle, privacy.description);
}

export default async function PrivacyPage({ params }: Props) {
  const { locale, privacy } = getSecondaryContent((await params).locale);
  setRequestLocale(locale);

  return (
    <article className="wrap">
      <header className={styles.intro}>
        <h1>{privacy.title}<span aria-hidden="true">_</span></h1>
        <p>{privacy.intro}</p>
      </header>

      {privacy.sections.map(({ title, text, link }) => (
        <section key={title} className={styles.policy}>
          <h2>{title}</h2>
          <div>
            <p>{text}</p>
            {link && (
              <a className="editorial-link" href={link.url}>
                {link.label}<Icon name="external" size={18} />
              </a>
            )}
          </div>
        </section>
      ))}
      <div className={styles.privacyContact}>
        <Link className="button-primary" href={{ pathname: "/contacto", query: { service: "other" } }}>
          {privacy.contact}<span className="button-icon"><Icon name="arrow" /></span>
        </Link>
      </div>
    </article>
  );
}
