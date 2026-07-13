import { expect, test } from "@playwright/test";
import { englishRoutes } from "./helpers";

test.describe("discoverability", () => {
  for (const route of englishRoutes) {
    test(`${route} declares canonical metadata`, async ({ page }) => {
      await page.goto(route);

      const canonical = page.locator('link[rel="canonical"]');
      await expect(canonical).toHaveCount(1);
      await expect(canonical).toHaveAttribute("href", new RegExp(`${route.replaceAll("/", "\\/")}\/?$`));
      await expect(page.locator('meta[property="og:title"]')).toHaveAttribute("content", /\S+/);
      await expect(page.locator('meta[property="og:description"]')).toHaveAttribute("content", /\S+/);
    });
  }

  test("the home page publishes Person and ProfilePage structured data", async ({ page }) => {
    await page.goto("/en");

    const jsonLd = await page.locator('script[type="application/ld+json"]').allTextContents();
    expect(jsonLd.length).toBeGreaterThan(0);
    const serialized = jsonLd.join("\n");
    expect(serialized).toContain('"Person"');
    expect(serialized).toContain('"ProfilePage"');
  });

  test("the sitemap lists every published English route", async ({ request }) => {
    const response = await request.get("/sitemap.xml");
    expect(response.ok()).toBe(true);

    const sitemap = await response.text();
    for (const route of englishRoutes) {
      expect(sitemap).toContain(route);
    }
  });
});
