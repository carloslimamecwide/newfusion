import { setRequestLocale } from "next-intl/server";
import { Icon } from "@/components/Icon";
import { getSecondaryContent, team } from "@/content/secondary";
import { Link } from "@/i18n/navigation";
import { pageMetadata } from "@/lib/metadata";
import { getSiteUrl } from "@/lib/site";
import styles from "../secondary.module.css";

type Props = { params: Promise<{ locale: string }> };

export async function generateMetadata({ params }: Props) {
  const { locale, about } = getSecondaryContent((await params).locale);
  return pageMetadata(locale, "/sobre", about.metaTitle, about.description);
}

export default async function TeamPage({ params }: Props) {
  const { locale, about, request } = getSecondaryContent((await params).locale);
  setRequestLocale(locale);

  const people = team.map(({ name, service }) => ({
    "@context": "https://schema.org",
    "@type": "Person",
    name,
    jobTitle: about.profiles[service].role,
    worksFor: { "@id": getSiteUrl() + "/#organization" },
  }));

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(people).replace(/</g, "\\u003c") }}
      />
      <div className="wrap">
        <header className={styles.intro}>
          <h1>{about.title}<span aria-hidden="true">_</span></h1>
          <p>{about.intro}</p>
        </header>

        <div className={styles.profiles}>
          {team.map(({ name, service }) => {
            const profile = about.profiles[service];
            return (
              <article className="team-profile" key={service}>
                <h2>{name}</h2>
                <p className="team-role">{profile.role}</p>
                <p>{profile.bio}</p>
                <Link className="editorial-link" href={{ pathname: "/contacto", query: { service } }}>
                  {profile.link}<Icon name="arrow" />
                </Link>
              </article>
            );
          })}
        </div>
      </div>

      <section className={styles.band}>
        <div className={`wrap ${styles.together}`}>
          <h2>{about.together}</h2>
          <div>
            <p>{about.example}</p>
            <Link className="button-inverse" href={{ pathname: "/contacto", query: { service: "combined" } }}>
              {request}<span className="button-icon"><Icon name="arrow" /></span>
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
