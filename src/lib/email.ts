import { createHash } from "node:crypto";
import { Resend } from "resend";
import { services } from "@/content/services";
import { routing } from "@/i18n/routing";
import { siteName } from "./site";
import type { ContactInput } from "./validations";

const projectLabels = {
  development: "Desenvolvimento",
  marketing: "Marketing",
  combined: "Ambos",
  other: "Outro",
};

const budgetLabels = {
  "1500-2999": "1.500 € a 2.999 €",
  "3000-5999": "3.000 € a 5.999 €",
  "6000-14999": "6.000 € a 14.999 €",
  "15000-plus": "15.000 € ou mais",
  unsure: "Por definir",
};

const timelineLabels = {
  asap: "Assim que possível",
  "1-3-months": "1 a 3 meses",
  "3-6-months": "3 a 6 meses",
  flexible: "Prazo flexível",
};

export async function sendContactEmail(data: ContactInput) {
  const apiKey = process.env.RESEND_API_KEY?.trim();
  const to = process.env.CONTACT_TO?.trim() || process.env.CONTACT_TO_EMAIL?.trim();
  const from = process.env.CONTACT_FROM?.trim() || process.env.CONTACT_FROM_EMAIL?.trim();
  if (!apiKey || /^re_x+$/i.test(apiKey) || !to || !from) {
    throw new Error("Missing contact configuration");
  }

  const project = data.projectType === "website" ? "sites-landing-pages"
    : data.projectType === "web-app" ? "web-applications" : data.projectType;
  const service = services.find((item) => item.slug === project);
  const category = service?.group ?? (project === "combined" || project === "development" || project === "marketing" ? project : "other");
  const categoryLabel = projectLabels[category];
  const title = service?.pt.title ?? (project === "combined" ? "Desenvolvimento e marketing" : categoryLabel);

  const subject = `[${siteName}] [${categoryLabel}] Pedido de proposta — ${title} — ${data.name}`;
  const text = [
    `Nome: ${data.name}`,
    `Email: ${data.email}`,
    `Serviço: ${title}`,
    `Idioma: ${data.locale}`,
    `Origem: ${data.from ?? `/${data.locale}${routing.pathnames["/contacto"][data.locale]}`}`,
    data.utm_source && `Fonte: ${data.utm_source}`,
    data.utm_medium && `Meio: ${data.utm_medium}`,
    data.utm_campaign && `Campanha: ${data.utm_campaign}`,
    data.company && `Empresa: ${data.company}`,
    data.budget && `Orçamento: ${budgetLabels[data.budget]}`,
    data.timeline && `Prazo: ${timelineLabels[data.timeline]}`,
  ].filter(Boolean).join("\n") + `\n\nMensagem:\n${data.message}`;

  const email = { from, to: [to], replyTo: data.email, subject, text };
  // Retries of the same request use the same opaque key, even across instances.
  const idempotencyKey = createHash("sha256").update(JSON.stringify(email)).digest("hex");
  const resend = new Resend(apiKey);
  const result = await resend.emails.send(email, { idempotencyKey });
  if (result.error || !result.data?.id) throw new Error("Contact message not accepted");
}
