import { test, expect } from "@playwright/test";
import path from "node:path";

const slugs = ["wtfcode","avtonet-garage","delohub-si","borza","youtube-focus","recepti"];

test("search, empty state and category reset work together", async ({ page }) => {
  await page.goto("/");
  const search = page.getByRole("searchbox", { name: "Search selected projects" });
  await search.fill("no-such-project");
  await expect(page.getByRole("heading", { name: "No projects match that search." })).toBeVisible();
  await page.getByRole("button", { name: "Reset filters" }).click();
  await page.getByRole("button", { name: "Browser extensions" }).click();
  await expect(page.getByRole("status")).toHaveText("2 projects");
  await expect(page.locator(".catalog-list a")).toHaveCount(2);
  await page.getByRole("button", { name: "All", exact: true }).click();
  await expect(page.locator(".catalog-list a")).toHaveCount(6);
  await search.fill("vue delohubsi");
  await expect(page.getByRole("status")).toHaveText("1 project");
});

test("theme persists and mobile navigation closes on Escape or selection", async ({ page }) => {
  await page.emulateMedia({ colorScheme: "light", reducedMotion: "reduce" });
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto("/");
  await page.getByRole("button", { name: "Toggle color theme" }).click();
  await expect(page.locator("html")).toHaveAttribute("data-theme", "dark");
  await page.reload();
  await expect(page.locator("html")).toHaveAttribute("data-theme", "dark");
  const trigger = page.locator("summary");
  await trigger.focus();
  await page.keyboard.press("Enter");
  const menu = page.getByRole("navigation", { name: "Mobile navigation" });
  await expect(menu).toBeVisible();
  await page.keyboard.press("Escape");
  await expect(menu).toBeHidden();
  await expect(trigger).toBeFocused();
  await trigger.click();
  await menu.getByRole("link", { name: "Services" }).click();
  await expect(menu).toBeHidden();
  await expect(page).toHaveURL(/#services$/);
  expect(await page.locator(".hero-copy").evaluate((element) => getComputedStyle(element).animationName)).toBe("none");
});

test("language switch keeps the project or section and the home catalog is localized", async ({ page }) => {
  await page.goto("/work/delohub-si");
  await page.getByRole("link", { name: "Slovenščina" }).click();
  await expect(page).toHaveURL(/\/sl\/work\/delohub-si$/);
  await expect(page.locator("html")).toHaveAttribute("lang", "sl");
  await expect(page.getByRole("heading", { name: "Tehnične odločitve" })).toBeVisible();
  await page.getByRole("link", { name: "Vsi projekti" }).click();
  await expect(page).toHaveURL(/\/sl#work$/);
  await page.getByRole("searchbox", { name: "Iskanje po izbranih projektih" }).fill("zaposlitev");
  await expect(page.getByRole("status")).toHaveText("1 projekt");
  await page.getByRole("link", { name: "English", exact: true }).click();
  await expect(page).toHaveURL(/\/#work$/);
  await expect(page.locator("html")).toHaveAttribute("lang", "en");
});

for (const locale of ["en", "sl"] as const) {
  const prefix = locale === "sl" ? "/sl" : "";
  const routes = [prefix || "/", ...slugs.map((slug) => `${prefix}/work/${slug}`)];
  const sourceLabel = locale === "en" ? "Explore the source" : "Oglejte si izvorno kodo";

  test(`${locale} pages expose reciprocal metadata, source and case evidence`, async ({ page, request }) => {
    for (const route of routes) {
      const response = await page.goto(route);
      expect(response?.status()).toBe(200);
      await expect(page.locator("html")).toHaveAttribute("lang", locale);
      await expect(page.locator("h1")).toHaveCount(1);
      const canonical = await page.locator('link[rel="canonical"]').getAttribute("href");
      expect(new URL(canonical!).pathname).toBe(route);
      const other = locale === "en" ? "sl" : "en";
      const otherHref = await page.locator(`link[hreflang="${other}"]`).getAttribute("href");
      const expectedPath = locale === "sl" ? route.slice(3) || "/" : route === "/" ? "/sl" : "/sl" + route;
      expect(new URL(otherHref!).pathname).toBe(expectedPath);
      await expect(page.locator('link[hreflang="x-default"]')).toHaveCount(1);
      await expect(page.locator('meta[property="og:image"]')).toHaveCount(1);
      if (route.includes("/work/")) {
        await expect(page.getByRole("link", { name: sourceLabel })).toHaveAttribute("href", /^https:\/\/github\.com\/flegardev\//);
        await expect(page.locator(".verification-note")).toBeVisible();
        await expect(page.locator(".case-media img")).toHaveCount(1);
      }
    }
    const og = await request.get(`${prefix}/opengraph-image`);
    expect(og.status()).toBe(200);
    expect(og.headers()["content-type"]).toContain("image/png");
  });

  test(`${locale} missing pages return a real localized 404`, async ({ page }) => {
    for (const route of [`${prefix}/not-a-route`, `${prefix}/work/not-a-project`]) {
      const response = await page.goto(route);
      expect(response?.status()).toBe(404);
      await expect(page.locator("html")).toHaveAttribute("lang", locale);
      await expect(page.getByRole("heading", { level: 1 })).toHaveText(locale === "en" ? "This page could not be found." : "Te strani ni bilo mogoče najti.");
    }
  });

  for (const width of [320, 375, 390, 768, 1024, 1440, 1920]) {
    test(`${locale} layout and media fit all routes at ${width}px`, async ({ page }) => {
      const errors: string[] = [];
      page.on("pageerror", (error) => errors.push(error.message));
      page.on("console", (message) => { if (message.type() === "error") errors.push(message.text()); });
      await page.setViewportSize({ width, height: 900 });
      for (const route of routes) {
        expect((await page.goto(route))?.status()).toBe(200);
        for (const image of await page.locator("img:visible").all()) {
          await image.scrollIntoViewIfNeeded();
          await expect.poll(() => image.evaluate((img) => (img as HTMLImageElement).naturalWidth)).toBeGreaterThan(0);
        }
        expect(await page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth)).toBe(true);
      }
      expect(errors).toEqual([]);
    });
  }

  for (const colorScheme of ["light", "dark"] as const) {
    test(`${locale} home and case studies pass selected axe rules in ${colorScheme}`, async ({ page }) => {
      test.setTimeout(90_000);
      await page.emulateMedia({ colorScheme });
      await page.setViewportSize({ width: 390, height: 844 });
      for (const route of routes) {
        await page.goto(route);
        await page.addScriptTag({ path: path.resolve("node_modules/axe-core/axe.min.js") });
        const violations = await page.evaluate(async () => {
          type Result = { violations: { id: string; nodes: { target: string[]; failureSummary: string }[] }[] };
          const axe = (window as unknown as { axe: { run: (options: object) => Promise<Result> } }).axe;
          const rules = ["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22aa"];
          return (await axe.run({ runOnly: { type: "tag", values: rules } })).violations;
        });
        expect(violations, route).toEqual([]);
      }
    });
  }
}

test("sitemap, robots, email logo and contact destinations respond", async ({ page, request }) => {
  const sitemap = await request.get("/sitemap.xml");
  expect(sitemap.ok()).toBe(true);
  expect((await sitemap.text()).match(/<loc>/g)).toHaveLength(14);
  expect((await request.get("/robots.txt")).status()).toBe(200);
  const logo = await request.get("/email-signatures/optimized-logo.png");
  expect(logo.status()).toBe(200);
  expect(logo.headers()["content-type"]).toContain("image/png");
  await page.goto("/");
  const contact = page.locator("#contact");
  await expect(contact.getByRole("link", { name: "Discuss a project" })).toHaveAttribute("href", /^mailto:flegardev@gmail\.com\?subject=/);
  await expect(contact.getByRole("link", { name: "+386 70 559 808" })).toHaveAttribute("href", "tel:+38670559808");
});
