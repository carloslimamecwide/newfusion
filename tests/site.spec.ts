import { test, expect, type Locator } from "@playwright/test";

test("all sitemap pages resolve directly with public canonical, locale links and readable content", async ({ page, request }) => {
  test.setTimeout(75_000);
  const xml = await (await request.get("/sitemap.xml")).text();
  const urls = Array.from(xml.matchAll(/<loc>(.*?)<\/loc>/g), match => new URL(match[1]));
  expect(urls).toHaveLength(60);
  const errors: string[] = [];
  page.on("pageerror", e => errors.push(e.message));
  page.on("console", m => { if (m.type() === "error") errors.push(m.text()); });
  await page.setViewportSize({ width: 320, height: 750 });
  const titles = new Set<string>();
  for (const { href, pathname, origin } of urls) {
    const response = await page.goto(pathname);
    expect(response?.status(), pathname).toBe(200);
    expect(response?.request().redirectedFrom(), pathname).toBeNull();
    await page.evaluate(() => document.fonts.ready);
    const info = await page.evaluate(() => ({
      title: document.title,
      canonical: document.querySelector<HTMLLinkElement>('link[rel="canonical"]')?.href,
      alt: Object.fromEntries([...document.querySelectorAll<HTMLLinkElement>('link[rel="alternate"][hreflang]')].map(a => [a.hreflang, a.href])),
      languages: [...document.querySelectorAll<HTMLAnchorElement>("footer .languages a")].map(a => [a.lang, a.pathname]),
      lang: document.documentElement.lang,
      headings: document.querySelectorAll("h1").length,
      width: document.documentElement.scrollWidth,
      copy: document.body.innerText,
      graphs: [...document.querySelectorAll('script[type="application/ld+json"]')].map(s => JSON.parse(s.textContent || "")),
    }));
    expect(info.canonical).toBe(href);
    expect(info.title).toContain("Vuump");
    titles.add(info.title);
    expect(info.lang.split("-")[0]).toBe(pathname.split("/")[1]);
    expect(info.headings, pathname).toBe(1);
    expect(info.width, pathname).toBe(320);
    expect(info.copy).not.toMatch(/WebFusionLab|\d\s*€|\b(undefined|NaN)\b/i);
    expect(info.languages).toHaveLength(3);
    for (const [lang, dest] of info.languages) expect(info.alt[lang], pathname).toBe(origin + dest);
    expect(info.alt["x-default"]).toBe(info.alt.pt);
    expect(info.graphs[0]["@type"]).toBe("Organization");
    if (pathname.split("/").length === 4) {
      expect(info.graphs[1]["@graph"][0]).toMatchObject({ "@type": "Service", url: href });
    }
  }
  expect(titles.size).toBe(urls.length);
  expect(errors).toEqual([]);
});

test("indexing rules, default language, translated share images and missing services", async ({ request }) => {
  const root = await request.get("/", { maxRedirects: 0, headers: { "accept-language": "en" } });
  expect(root.headers().location).toBe("/pt");
  for (const locale of ["pt", "es", "en"]) {
    const portfolio = await request.get("/" + locale + "/portfolio");
    expect(await portfolio.text()).toMatch(/name="robots" content="noindex/);
    const image = await request.get("/" + locale + "/opengraph-image");
    expect(image.headers()["content-type"]).toContain("image/png");
    expect((await image.body()).readUInt32BE(16)).toBe(1200);
  }
  expect((await request.get("/pt/servicos/inexistente")).status()).toBe(404);
});

test("campaign attribution survives language and package selection, failure and retry", async ({ page }) => {
  const submissions: Record<string, string>[] = [];
  await page.route("**/api/contact", async route => {
    submissions.push(route.request().postDataJSON());
    if (submissions.length === 1) return route.fulfill({ status: 500, json: { error: "server" } });
    return route.fulfill({ status: 200, json: { ok: true } });
  });
  await page.goto("/pt?utm_source=google&utm_medium=cpc&utm_campaign=teste&private=discard");
  const packages = page.locator(".hero-actions .editorial-link");
  await expect(packages).toHaveAttribute("href", /utm_campaign=teste/);
  await packages.click();
  await page.locator('main a[href*="service=marketing"]').click();
  await expect(page.locator("select")).toHaveValue("marketing");
  const english = page.locator('header .desktop-actions [lang="en"]');
  await expect(english).toHaveAttribute("href", /service=marketing/);
  await english.click();
  await expect(page).toHaveURL(/\/en\/contact\?/);
  expect(page.url()).not.toContain("private");
  await expect(page.locator("select")).toHaveValue("marketing");
  await page.fill('input[name="name"]', "Ana Test");
  await page.fill('input[name="email"]', "ana@example.org");
  await page.fill("textarea", "Pedido de teste.");
  await page.locator("form button").click();
  await expect(page.locator("form [role=alert]")).toBeVisible();
  await expect(page.locator("textarea")).toHaveValue("Pedido de teste.");
  await page.locator("form button").click();
  await expect(page.locator("form [role=status]")).toBeVisible();
  await expect(page.locator("textarea")).toHaveValue("");
  expect(submissions).toHaveLength(2);
  expect(submissions[0]).toEqual(submissions[1]);
  expect(submissions[0]).toMatchObject({
    email: "ana@example.org", projectType: "marketing", from: "/pt/precos", locale: "en",
    utm_source: "google", utm_medium: "cpc", utm_campaign: "teste",
  });
  expect((await page.context().cookies()).length).toBe(0);
});

test("translated service links select the same service with its public source", async ({ page }) => {
  await page.goto("/pt/servicos/seo-local");
  await page.locator('header .desktop-actions [lang="es"]').click();
  await expect(page).toHaveURL(/\/es\/servicios\/posicionamiento-seo-local$/);
  await page.locator("main .button-primary").first().click();
  await expect(page.locator("select")).toHaveValue("seo");
  await expect(page.locator('input[name="from"]')).toHaveValue("/es/servicios/posicionamiento-seo-local");
  await page.locator("main summary").first().click();
  await expect(page.locator("main details[open] p")).toBeVisible();
});

test("mobile menu, anchors and fictional demo work without submitting data", async ({ page }) => {
  const posts: string[] = [];
  await page.route("**/api/contact", route => { posts.push(route.request().url()); return route.abort(); });
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto("/pt");
  await expect(page.locator(".hero-sculpture")).toHaveAttribute("data-webgl", "fallback");
  const menu = page.locator(".mobile-menu summary");
  await menu.click();
  await page.keyboard.press("Escape");
  await expect(page.locator(".menu-panel")).not.toBeVisible();
  await menu.click();
  await page.locator('.menu-panel a[href$="#processo"]').click();
  await expect(page.locator("#processo")).toBeInViewport();
  await page.locator(".demo-trigger").click();
  const demo = page.getByRole("dialog");
  await expect(demo).toContainText("fictício");
  await demo.locator(".button-primary").click();
  await demo.locator(".button-primary").click();
  await demo.getByLabel("À tarde").check();
  await demo.locator(".button-primary").click();
  await expect(demo).toContainText("Pedido simulado");
  await expect(demo).toContainText("À tarde");
  await page.keyboard.press("Escape");
  await expect(demo).not.toBeVisible();
  await expect(page.locator(".demo-trigger")).toBeFocused();
  expect(posts).toHaveLength(0);
});

test("the first invalid field and its message stay visible below the mobile header", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto("/pt/contacto");
  await page.locator("form button").click();

  const name = page.locator("#contact-name");
  const message = page.locator("#error-name");
  await expect(name).toBeFocused();
  await expect(name).toHaveAttribute("aria-invalid", "true");
  await expect(name).toHaveAttribute("aria-describedby", "error-name");
  await expect(message).toBeInViewport({ ratio: 1 });
  const headerBottom = await page.locator(".site-header").evaluate(el => el.getBoundingClientRect().bottom);
  expect(await name.evaluate(el => el.getBoundingClientRect().top)).toBeGreaterThan(headerBottom);
  await name.fill("Ana");
  await expect(message).toHaveCount(0);
  await expect(name).not.toHaveAttribute("aria-invalid", "true");
});

test("navigation and content fit the mobile, tablet and desktop breakpoints", async ({ page }) => {
  for (const path of ["/pt", "/es", "/en", "/es/paquetes", "/es/contacto", "/pt/servicos", "/en/about"]) {
    await page.goto(path);
    await page.evaluate(() => document.fonts.ready);
    for (const width of [320, 375, 768, 1024, 1280, 1536]) {
      await page.setViewportSize({ width, height: 900 });
      const { overflow, overlap, lines, ctas, buttonLines } = await page.evaluate(() => {
        const nav = document.querySelector(".desktop-nav")!.getBoundingClientRect();
        const actions = document.querySelector(".desktop-actions")!.getBoundingClientRect();
        const title = document.querySelector(".hero-copy h1");
        const buttons = document.querySelectorAll(".hero-actions a");
        const request = document.querySelector(".desktop-actions .button-primary")!;
        const range = document.createRange();
        range.selectNodeContents(request.firstChild!);
        return {
          buttonLines: range.getClientRects().length,
          overflow: document.documentElement.scrollWidth > window.innerWidth,
          overlap: actions.left < nav.right,
          lines: title && Math.round(title.clientHeight / parseFloat(getComputedStyle(title).lineHeight)),
          ctas: [...buttons].map(a => a.getBoundingClientRect().top),
        };
      });
      const label = path + " at " + width;
      expect.soft(overflow || overlap, label).toBe(false);
      if (width >= 1024) expect.soft(buttonLines, label).toBe(1);
      if (lines) {
        expect.soft(lines, label).toBe(3);
        expect.soft(Math.abs(ctas[1] - ctas[0]), label).toBeLessThan(12);
      }
    }
  }
});

test("page titles, team profiles and process steps share typography on mobile and desktop", async ({ page }) => {
  async function typography(elements: Locator, count = 1) {
    await expect(elements).toHaveCount(count);
    return elements.evaluateAll(async nodes => {
      await document.fonts.ready;
      return nodes.map(node => {
        const { fontSize, lineHeight, fontWeight, letterSpacing, fontFamily } = getComputedStyle(node);
        return { fontSize, lineHeight, fontWeight, letterSpacing, fontFamily };
      });
    });
  }

  async function team(articles: Locator, heading: "h2" | "h3") {
    const names = articles.locator(heading);
    await expect(names).toHaveText(["Carlos Lima", "Catarina Ferreira"]);
    return {
      names: await typography(names, 2),
      descriptions: await typography(articles.locator("p:last-of-type"), 2),
    };
  }

  async function processStyles() {
    const title = page.getByRole("heading", { name: "como trabalhamos", level: 2, exact: true });
    const section = page.locator("section").filter({ has: title });
    return { title: await typography(title), steps: await typography(section.locator("ol li"), 4) };
  }

  for (const width of [390, 1440]) {
    await page.setViewportSize({ width, height: 900 });
    await page.goto("/pt");
    const homeTeam = await team(page.locator("#equipa article"), "h3");
    const homeProcess = await processStyles();

    await page.goto("/pt/servicos/ecommerce");
    expect.soft(await processStyles(), `Process at ${width}px`).toEqual(homeProcess);

    await page.goto("/pt/sobre");
    expect.soft(await team(page.locator("main article"), "h2"), `Team at ${width}px`).toEqual(homeTeam);
    const aboutTitle = await typography(page.locator("main h1"));
    for (const path of ["/pt/servicos", "/pt/precos", "/pt/privacidade"]) {
      await page.goto(path);
      expect.soft(await typography(page.locator("main h1")), `${path} at ${width}px`).toEqual(aboutTitle);
    }
  }
});

test.describe("without client scripting", () => {
  test.use({ javaScriptEnabled: false });
  test("native form preserves service and shows localized errors", async ({ page }) => {
    await page.goto("/es/contacto?service=ecommerce");
    await expect(page.locator("select")).toHaveValue("ecommerce");
    await page.fill('input[name="name"]', "  ");
    await page.fill('input[name="email"]', "anon@example.org");
    await page.fill("textarea", "   ");
    await page.locator("form button").click();
    await expect(page).toHaveURL(/\/es\/contacto\?result=invalid&service=ecommerce#contact-status/);
    await expect(page.locator("form [role=alert]")).toBeVisible();
    expect(page.url()).not.toContain("anon");
  });
});
