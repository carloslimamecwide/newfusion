import { hasLocale } from "next-intl";
import { setRequestLocale } from "next-intl/server";
import { notFound } from "next/navigation";
import { ContactForm } from "@/components/ContactForm";
import { Icon } from "@/components/Icon";
import { contact } from "@/content/contact";
import { services } from "@/content/services";
import { routing } from "@/i18n/routing";
import { pageMetadata } from "@/lib/metadata";
import { attributionSchema } from "@/lib/validations";
import { getWhatsAppUrl } from "@/lib/whatsapp";
import styles from "./contact.module.css";

type Props = {
  params: Promise<{ locale: string }>;
  searchParams: Promise<Record<string, string | string[] | undefined>>;
};

export async function generateMetadata({ params }: Props) {
  const { locale } = await params;
  if (!hasLocale(routing.locales, locale)) notFound();
  const copy = contact[locale];
  return pageMetadata(locale, "/contacto", copy.title, copy.description);
}

export default async function ContactPage({ params, searchParams }: Props) {
  const { locale } = await params;
  if (!hasLocale(routing.locales, locale)) notFound();
  setRequestLocale(locale);

  const copy = contact[locale];
  const query = await searchParams;
  const attribution = attributionSchema.parse(query);
  const choices = [
    { value: "combined", label: copy.groups.combined },
    { value: "development", label: copy.groups.development },
    { value: "marketing", label: copy.groups.marketing },
    ...services.map((service) => ({ value: service.slug, label: service[locale].title })),
    { value: "other", label: copy.groups.other },
  ];
  const selected = choices.find((item) => item.value === query.service)?.value ?? "combined";
  const { result } = query;
  const status = result === "sent" || result === "invalid" || result === "server" || result === "rate_limit" ? result : "idle";
  const whatsapp = getWhatsAppUrl(copy.greeting);

  return (
    <div className="wrap">
      <section className={styles.main}>
        <div className={styles.intro}>
          <h1 className={styles.heading}>
            {copy.heading[0]} <br />{copy.heading[1]}<span aria-hidden="true">_</span>
          </h1>
          <p>{copy.intro}</p>
          {whatsapp && (
            <a href={whatsapp} rel="noopener noreferrer" target="_blank" className="editorial-link">
              {copy.whatsapp} <Icon name="arrow" />
            </a>
          )}
        </div>

        <ContactForm
          key={`${locale}-${selected}-${status}`}
          choices={choices}
          selected={selected}
          initialStatus={status}
          locale={locale}
          attribution={attribution}
          labels={copy.form}
        />
      </section>

      <section id="faq" className={styles.faq}>
        <h2>{copy.faqTitle}</h2>
        {copy.faq.map(([question, answer]) => (
          <details key={question} name="contact-faq">
            <summary>{question}<span aria-hidden="true">+</span></summary>
            <p>{answer}</p>
          </details>
        ))}
      </section>
    </div>
  );
}
