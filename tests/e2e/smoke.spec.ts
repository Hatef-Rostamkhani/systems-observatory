import { expect, test } from "@playwright/test";
import { englishRoutes, expectNoHorizontalOverflow } from "./helpers";

test.describe("routing and semantic content", () => {
  test("the root route redirects to the English portfolio", async ({ page }) => {
    await page.goto("/");

    await expect(page).toHaveURL(/\/en\/?$/);
    await expect(page.getByRole("main")).toBeVisible();
    await expect(page.getByRole("heading", { level: 1 })).toBeVisible();
  });

  for (const route of englishRoutes) {
    test(`${route} renders a semantic, indexable document`, async ({ page }) => {
      const response = await page.goto(route);

      expect(response?.ok(), `${route} should return a successful response`).toBe(true);
      await expect(page.locator("html")).toHaveAttribute("lang", /^en(?:-|$)/i);
      await expect(page.getByRole("main")).toBeVisible();
      await expect(page.getByRole("heading", { level: 1 })).toBeVisible();
      await expect(page).toHaveTitle(/\S+/);
      await expect(page.locator('meta[name="description"]')).toHaveAttribute("content", /\S+/);
    });
  }

  test("the home page exposes all case studies and primary contact actions", async ({ page }) => {
    await page.goto("/en");

    for (const slug of ["behravan-quickhands", "tsetab", "hatef-ir"]) {
      await expect(page.locator(`a[href="/en/work/${slug}"]`).first()).toBeVisible();
    }

    await expect(page.locator('a[href^="mailto:"]').first()).toBeVisible();
    await expect(page.locator('a[href$=".pdf"], a[download]').first()).toBeVisible();
    await expect(page.locator('a[href*="github.com"]').first()).toBeVisible();
    await expect(page.getByText(/2M\+\s+daily active users/i)).toHaveCount(0);
  });
});

test.describe("responsive basics", () => {
  for (const width of [320, 375, 768, 1440]) {
    test(`the home page does not overflow at ${width}px`, async ({ page }) => {
      await page.setViewportSize({ width, height: width < 768 ? 812 : 900 });
      await page.goto("/en");
      await page.waitForLoadState("domcontentloaded");

      await expect(page.getByRole("main")).toBeVisible();
      await expectNoHorizontalOverflow(page);
    });
  }
});
