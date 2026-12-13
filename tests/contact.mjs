import assert from "node:assert/strict";
import { afterEach, beforeEach, test } from "node:test";
import { POST } from "../src/app/api/contact/route.ts";
import { services } from "../src/content/services.ts";
import { contactSchema, attributionSchema } from "../src/lib/validations.ts";
import { getWhatsAppUrl } from "../src/lib/whatsapp.ts";
import { checkRateLimit, contactIp } from "../src/lib/rate-limit.ts";

const env = { ...process.env };
const example = {
  name: "Ana Pérez",
  email: "ana@example.org",
  locale: "es",
  projectType: "paid-ads",
  message: "Queremos lanzar una campaña.",
};

let calls;
let visitor = 0;
beforeEach((t) => {
  // Always terminate at the SDK transport boundary, even with live credentials in the environment.
  calls = [];
  t.mock.method(globalThis, "fetch", async (url, init) => {
    calls.push({ url, headers: new Headers(init.headers), body: JSON.parse(init.body) });
    return Response.json({ id: "mock-email" });
  });
  process.env.RESEND_API_KEY = "re_test";
  process.env.CONTACT_FROM = "notifications@example.org";
  process.env.CONTACT_TO = "team@example.org";
  process.env.CONTACT_TO_EMAIL = "old@example.org";
  process.env.CONTACT_FROM_EMAIL = "old-sender@example.org";
});

afterEach(() => {
  process.env = { ...env };
});

function post(body, headers = {}) {
  return POST(new Request("https://example.org/api/contact", {
    method: "POST",
    body: typeof body === "string" ? body : JSON.stringify(body),
    headers: {
      "content-type": "application/json",
      "x-real-ip": `192.0.2.${++visitor}`,
      ...headers,
    },
  }));
}

test("all service IDs and locales are accepted, including requests without a budget or timeline", () => {
  for (const locale of ["pt", "es", "en"]) {
    for (const projectType of ["development", "marketing", "combined", "other", ...services.map((item) => item.slug)]) {
      assert.ok(contactSchema.safeParse({ ...example, projectType, locale }).success, projectType);
    }
  }
});

test("marketing enquiries reach the shared inbox with language, source, campaign and reply-to", async () => {
  const request = { ...example, from: "/es/servicios/publicidad", utm_source: "google", utm_medium: "cpc", utm_campaign: "Mercado de España" };
  const response = await post(request);
  assert.equal(response.status, 200);
  assert.deepEqual(await response.json(), { ok: true });
  assert.equal(calls.length, 1);
  const { body, headers } = calls[0];
  assert.equal(body.from, process.env.CONTACT_FROM);
  assert.deepEqual(body.to, [process.env.CONTACT_TO]);
  assert.equal(body.reply_to, example.email);
  assert.match(body.subject, /^\[Vuump\] \[Marketing\]/);
  assert.match(body.text, /Idioma: es\nOrigem: \/es\/servicios\/publicidad\nFonte: google\nMeio: cpc\nCampanha: Mercado de España/);
  assert.ok(body.text.includes(example.message));

  const key = headers.get("idempotency-key");
  assert.match(key, /^[a-f0-9]{64}$/);
  await post(request);
  assert.equal(calls[1].headers.get("idempotency-key"), key);
  await post({ ...request, message: "Otro proyecto" });
  assert.notEqual(calls[2].headers.get("idempotency-key"), key);
});

test("legacy submissions and environment names continue to work", async () => {
  delete process.env.CONTACT_TO;
  delete process.env.CONTACT_FROM;
  const response = await post({
    ...example, locale: undefined, projectType: "web-app", company: "Example",
    budget: "1500-2999", timeline: "flexible",
  });
  assert.equal(response.status, 200);
  const { body } = calls[0];
  assert.deepEqual(body.to, [process.env.CONTACT_TO_EMAIL]);
  assert.equal(body.from, process.env.CONTACT_FROM_EMAIL);
  assert.match(body.subject, /\[Desenvolvimento\]/);
  assert.match(body.text, /Empresa: Example/);
  assert.match(body.text, /Orçamento: 1\.500 €/);
  assert.match(body.text, /Prazo: Prazo flexível/);
});

test("the HTML form redirects to the correct locale without personal data, JSON API remains available", async () => {
  const headers = { "content-type": "application/x-www-form-urlencoded" };
  const body = new URLSearchParams({ ...example, locale: "en", projectType: "combined" }).toString();
  const response = await post(body, { ...headers, accept: "text/html" });
  assert.equal(response.status, 303);
  assert.equal(response.headers.get("location"), "/en/contact?result=sent&service=combined#contact-status");
  assert.match(calls[0].body.subject, /\[Ambos\]/);
  assert.deepEqual(await (await post(body, headers)).json(), { ok: true });
  const invalid = await post("locale=es&name=Ana", { ...headers, accept: "text/html" });
  assert.equal(invalid.headers.get("location"), "/es/contacto?result=invalid#contact-status");
  assert.equal(calls.length, 2);
});

test("bad attribution cannot block a valid enquiry or introduce arbitrary URLs", () => {
  const context = attributionSchema.parse({
    from: "https://example.net", utm_medium: "hello\nworld", utm_campaign: "x".repeat(200), utm_source: "adwords",
  });
  assert.equal(context.from, undefined);
  assert.equal(context.utm_medium, undefined);
  assert.equal(context.utm_campaign, undefined);
  assert.equal(context.utm_source, "adwords");
});

test("malformed and invalid submissions fail without contacting the provider", async () => {
  assert.equal((await post("{")).status, 400);
  const invalid = await post({ ...example, email: "bad", name: "A\nB", projectType: "nope", message: " " });
  assert.equal(invalid.status, 400);
  assert.deepEqual(Object.keys((await invalid.json()).fieldErrors).sort(), ["email", "message", "name", "projectType"]);
  assert.equal((await post(example, { "sec-fetch-site": "cross-site" })).status, 403);
  assert.equal((await post(example, { "content-length": "70000" })).status, 413);
  const honeypot = await post({ ...example, website: "spam" });
  assert.deepEqual(await honeypot.json(), { ok: true });
  assert.equal(calls.length, 0);
});

test("too many attempts are rejected and spoofed forwarding prefixes are ignored", async () => {
  for (let index = 0; index < 6; index++) {
    const response = await post({ ...example, website: "spam" }, {
      "x-real-ip": "203.0.113.1",
      "x-forwarded-for": `198.51.100.${index}, 203.0.113.1`,
    });
    if (index < 5) assert.equal(response.status, 200);
    else {
      assert.equal(response.status, 429);
      assert.ok(Number(response.headers.get("retry-after")) > 0);
    }
  }
  assert.equal(calls.length, 0);
  assert.equal(contactIp(new Headers({ "x-forwarded-for": "bad, 192.0.2.1" })), "192.0.2.1");
});

test("the rate limit expires after one minute", (t) => {
  const now = Date.now();
  t.mock.method(Date, "now", () => now);
  for (let i = 0; i < 5; i++) assert.ok(checkRateLimit("test").ok);
  assert.equal(checkRateLimit("test").ok, false);
  Date.now.mock.mockImplementation(() => now + 60_000);
  assert.ok(checkRateLimit("test").ok);
});

test("missing credentials, failed delivery and malformed provider replies never return success", async (t) => {
  t.mock.method(console, "error", () => {});
  process.env.RESEND_API_KEY = "re_xxxxxxxxxxxxxxxxxxxx";
  assert.equal((await post(example)).status, 500);
  assert.equal(calls.length, 0);
  process.env.RESEND_API_KEY = "re_test";
  globalThis.fetch.mock.mockImplementation(async () => Response.json({ message: "private details" }, { status: 422 }));
  const failure = await post(example);
  assert.equal(failure.status, 500);
  assert.deepEqual(await failure.json(), { error: "server" });
  globalThis.fetch.mock.mockImplementation(async () => Response.json({}));
  assert.equal((await post(example)).status, 500);
});

test("WhatsApp is only exposed when the number is usable", () => {
  for (const phone of ["", "abc", "+351 912 345 678", "123", "001231231231"]) {
    process.env.NEXT_PUBLIC_WHATSAPP_NUMBER = phone;
    assert.equal(getWhatsAppUrl(), null);
  }
  process.env.NEXT_PUBLIC_WHATSAPP_NUMBER = "+351 900 000 000";
  assert.equal(getWhatsAppUrl("Olá!"), "https://wa.me/351900000000?text=Ol%C3%A1!");
});
