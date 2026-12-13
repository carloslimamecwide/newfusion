import { routing } from "@/i18n/routing";
import { sendContactEmail } from "@/lib/email";
import { checkRateLimit, contactIp } from "@/lib/rate-limit";
import { contactSchema, projectTypeSchema } from "@/lib/validations";

type Result = "sent" | "invalid" | "rate_limit" | "server";

export async function POST(request: Request) {
  const type = request.headers.get("content-type")?.split(";")[0].trim();
  const isForm = type === "application/x-www-form-urlencoded" || type === "multipart/form-data";
  const nativeForm = isForm && request.headers.get("accept")?.includes("text/html");
  const headers = new Headers({ "Cache-Control": "no-store" });
  let body: Record<string, unknown> = {};

  function respond(result: Result, status: number, fieldErrors?: Record<string, string[] | undefined>) {
    if (nativeForm) {
      // Post/redirect/get for browsers without JavaScript. Never put contact details in a URL.
      const locale = routing.locales.find((item) => item === body.locale) ?? routing.defaultLocale;
      const params = new URLSearchParams({ result });
      const service = projectTypeSchema.safeParse(body.projectType);
      if (service.success) params.set("service", service.data);
      headers.set("Location", `/${locale}${routing.pathnames["/contacto"][locale]}?${params}#contact-status`);
      return new Response(null, { status: 303, headers });
    }
    const payload = result === "sent" ? { ok: true } : { error: result, fieldErrors };
    return Response.json(payload, { status, headers });
  }

  if (request.headers.get("sec-fetch-site") === "cross-site") return respond("invalid", 403);
  if (Number(request.headers.get("content-length")) > 65_536) return respond("invalid", 413);

  const limit = checkRateLimit(contactIp(request.headers));
  if (!limit.ok && !nativeForm) {
    headers.set("Retry-After", String(limit.retryAfterSec));
    return respond("rate_limit", 429);
  }

  try {
    const input = isForm ? Object.fromEntries(await request.formData()) : await request.json();
    if (!input || typeof input !== "object" || Array.isArray(input)) return respond("invalid", 400);
    body = input;
  } catch {
    return respond("invalid", 400);
  }

  if (!limit.ok) return respond("rate_limit", 429);
  if (typeof body.website === "string" && body.website) return respond("sent", 200);

  const parsed = contactSchema.safeParse({ ...body, projectType: body.projectType ?? body.service });
  if (!parsed.success) return respond("invalid", 400, parsed.error.flatten().fieldErrors);

  try {
    await sendContactEmail(parsed.data);
    return respond("sent", 200);
  } catch {
    // The provider's error can include the submitted name or address.
    console.error("[contact] Failed to send proposal request");
    return respond("server", 500);
  }
}
