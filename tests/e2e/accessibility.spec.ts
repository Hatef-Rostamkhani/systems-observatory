import { expect, test } from "@playwright/test";
import { englishRoutes, expectNoSeriousA11yViolations } from "./helpers";

test.describe("automated accessibility", () => {
  for (const route of englishRoutes) {
    test(`${route} has no serious axe violations`, async ({ page }, testInfo) => {
      await page.goto(route);
      await expect(page.getByRole("main")).toBeVisible();

      await expectNoSeriousA11yViolations(page, testInfo);
    });
  }
});

test.describe("keyboard navigation", () => {
  test("skip navigation and effects control work without a pointer", async ({ page }) => {
    await page.goto("/en");

    const skipLink = page.getByRole("link", { name: /skip (?:to )?(?:main )?content/i });
    await page.keyboard.press("Tab");
    await expect(skipLink).toBeFocused();
    await page.keyboard.press("Enter");
    await expect(page).toHaveURL(/#main-content$/);

    const main = page.locator("#main-content");
    await expect(main).toBeVisible();
    await expect(main).toBeFocused();

    const effectsToggle = page.getByRole("button", { name: /effects|motion/i });
    await effectsToggle.focus();
    await expect(effectsToggle).toBeFocused();

    const initialState = await effectsToggle.getAttribute("aria-pressed");
    expect(initialState, "The effects toggle should expose aria-pressed").toMatch(/true|false/);
    await page.keyboard.press("Enter");
    await expect(effectsToggle).not.toHaveAttribute("aria-pressed", initialState!);
  });
});

test.describe("motion and graphics fallbacks", () => {
  test("prefers-reduced-motion avoids WebGL and long-running animation", async ({ browser }) => {
    const context = await browser.newContext({ reducedMotion: "reduce" });
    const page = await context.newPage();
    await page.addInitScript(() => {
      window.localStorage.setItem("hatef-observatory-effects", "on");
    });
    await page.goto("/en");

    await expect(page.getByRole("main")).toBeVisible();
    await expect(page.locator("canvas")).toHaveCount(0);

    const longRunningAnimations = await page.evaluate(() =>
      document
        .getAnimations()
        .filter((animation) => {
          const timing = animation.effect?.getComputedTiming();
          return (
            animation.playState === "running" &&
            (timing?.iterations === Infinity || Number(timing?.duration ?? 0) > 1000)
          );
        })
        .map((animation) => animation.id || "unnamed animation"),
    );
    expect(longRunningAnimations).toEqual([]);

    await context.close();
  });

  test("adaptive quality survives a mobile-to-desktop resize", async ({ page }) => {
    const runtimeErrors: string[] = [];
    page.on("pageerror", (error) => runtimeErrors.push(error.message));

    await page.setViewportSize({ width: 375, height: 812 });
    await page.goto("/en");
    await expect(page.getByRole("main")).toBeVisible();

    await page.setViewportSize({ width: 1440, height: 900 });
    await expect(page.locator("[data-observatory-stage]")).toBeVisible();
    await expect.poll(() => runtimeErrors).toEqual([]);
  });

  test("semantic content remains available when WebGL initialization fails", async ({ page }) => {
    await page.addInitScript(() => {
      const getContext = HTMLCanvasElement.prototype.getContext;
      HTMLCanvasElement.prototype.getContext = function (
        this: HTMLCanvasElement,
        contextId: string,
        ...args: unknown[]
      ) {
        if (contextId === "webgl" || contextId === "webgl2" || contextId === "experimental-webgl") {
          return null;
        }
        return Reflect.apply(getContext, this, [contextId, ...args]);
      } as typeof HTMLCanvasElement.prototype.getContext;
    });

    await page.goto("/en");

    await expect(page.getByRole("main")).toBeVisible();
    await expect(page.getByRole("heading", { level: 1 })).toBeVisible();
    await expect(page.locator('a[href^="mailto:"]').first()).toBeVisible();
  });
});
