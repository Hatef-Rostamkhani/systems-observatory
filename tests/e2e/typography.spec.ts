import { expect, type Locator, type Page, test } from "@playwright/test";

import { expectNoHorizontalOverflow } from "./helpers";

test.setTimeout(60_000);

type FontRule = {
  label: string;
  minimum: number;
  selector: string;
};

type Rectangle = {
  bottom: number;
  left: number;
  right: number;
  top: number;
};

const viewportHeights = {
  desktop: 900,
  mobile: 812,
} as const;

const caseStudyRoutes = [
  "/en/work/behravan-quickhands",
  "/en/work/tsetab",
  "/en/work/hatef-ir",
] as const;

const transitionMetricWidths = [1100, 1101, 1280, 1366, 1440, 1600, 1920, 2560] as const;

const homeFontRules: FontRule[] = [
  { label: "document body", minimum: 16, selector: "body" },
  {
    label: "primary copy",
    minimum: 16,
    selector:
      ".hero-summary, .section-heading > p, .contact-panel > p:not(.eyebrow)",
  },
  {
    label: "card copy",
    minimum: 15,
    selector:
      ".metric-card p, .timeline-copy > p:not(.timeline-role), .earlier-grid article p, " +
      ".case-card > p:not(.case-kicker), .capability-card > p, .capability-card li",
  },
  {
    label: "interactive labels",
    minimum: 14,
    selector: ".primary-nav a, .header-action, .action, .case-link",
  },
  {
    label: "metadata and captions",
    minimum: 12,
    selector:
      ".eyebrow, .hero-status, .readout-header, .readout-footer, .system-readout dt, " +
      ".system-readout dd, .metric-topline, .metric-card small, .timeline-index, " +
      ".timeline-meta, .timeline-role, .tag-list li, .earlier-grid time, " +
      ".case-card-index, .case-kicker, .contact-meta, .site-footer",
  },
];

const caseStudyFontRules: FontRule[] = [
  { label: "document body", minimum: 16, selector: "body" },
  {
    label: "primary copy",
    minimum: 16,
    selector:
      ".case-hero-summary, .narrative-copy > p:last-child, .section-heading > p, " +
      ".outcomes-grid li",
  },
  {
    label: "card copy",
    minimum: 15,
    selector: ".case-metric p, .decision-list p",
  },
  {
    label: "interactive labels",
    minimum: 14,
    selector: ".back-link, .header-action, .action",
  },
  {
    label: "metadata and captions",
    minimum: 12,
    selector:
      ".eyebrow, .case-facts dt, .case-facts dd, .case-metric small, " +
      ".narrative-label span, .narrative-label p, .decision-list article > span, " +
      ".stack-marquee li, .next-case a small, .site-footer",
  },
];

async function prepareStablePage(page: Page) {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.addInitScript(() => {
    window.localStorage.setItem("hatef-observatory-effects", "off");
  });
}

async function expectMinimumFontSize(page: Page, rule: FontRule) {
  const samples = await page.locator(rule.selector).evaluateAll((elements) =>
    elements.map((element) => ({
      fontSize: Number.parseFloat(getComputedStyle(element).fontSize),
      selectorHint:
        element.id ||
        element.classList.value ||
        `${element.tagName.toLowerCase()}: ${element.textContent?.trim().slice(0, 70)}`,
      text: element.textContent?.replace(/\s+/g, " ").trim().slice(0, 90) ?? "",
    })),
  );

  expect(samples.length, `${rule.label} selector should match rendered content`).toBeGreaterThan(0);

  const undersized = samples.filter(({ fontSize }) => fontSize + 0.01 < rule.minimum);
  expect(
    undersized,
    `${rule.label} must use at least ${rule.minimum}px text`,
  ).toEqual([]);
}

async function expectTypographyScale(page: Page, rules: FontRule[]) {
  for (const rule of rules) {
    await expectMinimumFontSize(page, rule);
  }

  const effectsToggle = page.getByRole("button", { name: /visual effects/i });
  await expect(effectsToggle).toBeVisible();
  const effectsMetrics = await effectsToggle.evaluate((element) => {
    const style = getComputedStyle(element);
    const bounds = element.getBoundingClientRect();
    return {
      fontSize: Number.parseFloat(style.fontSize),
      height: bounds.height,
    };
  });
  expect(effectsMetrics.fontSize, "Effects control text must be at least 14px").toBeGreaterThanOrEqual(14);
  expect(effectsMetrics.height, "Effects control must retain a 44px touch target").toBeGreaterThanOrEqual(44);
}

async function applyWcagTextSpacing(page: Page) {
  await page.addStyleTag({
    content: `
      * {
        line-height: 1.5 !important;
        letter-spacing: 0.12em !important;
        word-spacing: 0.16em !important;
      }

      p {
        margin-bottom: 2em !important;
      }
    `,
  });
}

async function expectNoClippedText(page: Page) {
  const issues = await page.evaluate(() => {
    const textSelector = [
      "main h1",
      "main h2",
      "main h3",
      "main p",
      "main li",
      "main dt",
      "main dd",
      "main small",
      "main time",
      "main a",
      "main button",
      "main strong",
      "main span",
      "footer p",
      "footer a",
    ].join(",");
    const viewportWidth = document.documentElement.clientWidth;
    const failures: Array<{ element: string; reason: string; text: string }> = [];

    for (const element of document.querySelectorAll<HTMLElement>(textSelector)) {
      const style = getComputedStyle(element);
      const bounds = element.getBoundingClientRect();
      const text = element.textContent?.replace(/\s+/g, " ").trim() ?? "";
      if (
        !text ||
        element.closest(".sr-only") ||
        style.display === "none" ||
        style.visibility === "hidden" ||
        bounds.width === 0 ||
        bounds.height === 0
      ) {
        continue;
      }

      // Containers are covered by their leaf descendants, which avoids treating
      // an icon or intentionally decorative child as clipped text.
      const hasTextBearingChild = Array.from(element.children).some((child) =>
        /^(A|BUTTON|DD|DT|H1|H2|H3|LI|P|SMALL|SPAN|STRONG|TIME)$/.test(child.tagName),
      );
      if (hasTextBearingChild) continue;

      const range = document.createRange();
      range.selectNodeContents(element);
      const textBounds = range.getBoundingClientRect();
      if (textBounds.left < -1 || textBounds.right > viewportWidth + 1) {
        failures.push({
          element: element.className || element.tagName.toLowerCase(),
          reason: `text extends horizontally from ${textBounds.left.toFixed(1)} to ${textBounds.right.toFixed(1)} in a ${viewportWidth}px viewport`,
          text: text.slice(0, 90),
        });
        continue;
      }

      let ancestor = element.parentElement;
      while (ancestor && ancestor !== document.body) {
        const ancestorStyle = getComputedStyle(ancestor);
        const clipsX = ancestorStyle.overflowX === "hidden" || ancestorStyle.overflowX === "clip";
        const clipsY = ancestorStyle.overflowY === "hidden" || ancestorStyle.overflowY === "clip";
        if (clipsX || clipsY) {
          const ancestorBounds = ancestor.getBoundingClientRect();
          const clippedHorizontally =
            clipsX &&
            (textBounds.left < ancestorBounds.left - 1 || textBounds.right > ancestorBounds.right + 1);
          const clippedVertically =
            clipsY &&
            (textBounds.top < ancestorBounds.top - 1 || textBounds.bottom > ancestorBounds.bottom + 1);
          if (clippedHorizontally || clippedVertically) {
            failures.push({
              element: element.className || element.tagName.toLowerCase(),
              reason: `text is clipped by ${ancestor.className || ancestor.tagName.toLowerCase()}`,
              text: text.slice(0, 90),
            });
            break;
          }
        }
        ancestor = ancestor.parentElement;
      }
    }

    return failures.slice(0, 20);
  });

  expect(issues, "Meaningful text should not be clipped or leave the CSS viewport").toEqual([]);
}

function rectanglesOverlap(first: Rectangle, second: Rectangle) {
  return !(
    first.right <= second.left ||
    first.left >= second.right ||
    first.bottom <= second.top ||
    first.top >= second.bottom
  );
}

async function expectNoOverlap(fixedControl: Locator, content: Locator, label: string) {
  const controlBounds = await fixedControl.boundingBox();
  expect(controlBounds, "Effects control should have measurable bounds").not.toBeNull();
  const controlRectangle: Rectangle = {
    bottom: controlBounds!.y + controlBounds!.height,
    left: controlBounds!.x,
    right: controlBounds!.x + controlBounds!.width,
    top: controlBounds!.y,
  };

  const viewport = fixedControl.page().viewportSize();
  expect(viewport, "The test page should expose a CSS viewport").not.toBeNull();

  const visibleContentBounds = (await content.evaluateAll((elements, viewportSize) =>
    elements
      .map((element) => {
        const bounds = element.getBoundingClientRect();
        return {
          bottom: bounds.bottom,
          left: bounds.left,
          right: bounds.right,
          top: bounds.top,
        };
      })
      .filter(
        (bounds) =>
          bounds.bottom > 0 &&
          bounds.top < viewportSize.height &&
          bounds.right > 0 &&
          bounds.left < viewportSize.width,
      ), viewport!)) as Rectangle[];

  expect(visibleContentBounds.length, `${label} should be visible in the mobile viewport`).toBeGreaterThan(0);
  const collisions = visibleContentBounds.filter((bounds) =>
    rectanglesOverlap(controlRectangle, bounds),
  );
  expect(collisions, `Effects control must not overlap ${label}`).toEqual([]);
}

test.describe("readable typography scale", () => {
  for (const { route, rules } of [
    { route: "/en", rules: homeFontRules },
    { route: "/en/work/tsetab", rules: caseStudyFontRules },
  ]) {
    test(`${route} enforces text-size floors at mobile and desktop widths`, async ({ page }) => {
      await prepareStablePage(page);

      for (const width of [375, 1440]) {
        await test.step(`${width}px CSS viewport`, async () => {
          await page.setViewportSize({
            width,
            height: width === 375 ? viewportHeights.mobile : viewportHeights.desktop,
          });
          await page.goto(route);
          await expect(page.getByRole("main")).toBeVisible();
          await expectTypographyScale(page, rules);
        });
      }
    });
  }
});

test.describe("transition metric containment", () => {
  test("the release-time value stays inside its card across desktop breakpoints", async ({ page }) => {
    await prepareStablePage(page);

    for (const width of transitionMetricWidths) {
      await test.step(`${width}px CSS viewport`, async () => {
        await page.setViewportSize({ width, height: viewportHeights.desktop });
        await page.goto("/en");
        await expect(page.getByRole("main")).toBeVisible();

        const transitionValue = page.locator(".metric-value-transition");
        await expect(transitionValue).toHaveCount(1);
        await expect(transitionValue.locator(".sr-only")).toHaveText("2h to 15m");

        const containment = await transitionValue.evaluate((element) => {
          const card = element.closest<HTMLElement>(".metric-card");
          const visual = element.querySelector<HTMLElement>(".metric-transition-visual");
          const arrow = element.querySelector<SVGElement>(".metric-transition-arrow");
          const referenceValue = element
            .closest(".metrics-grid")
            ?.querySelector<HTMLElement>(".metric-value:not(.metric-value-transition)");

          if (!card || !visual || !arrow || !referenceValue) {
            throw new Error("Transition metric structure is incomplete");
          }

          const cardBounds = card.getBoundingClientRect();
          const visualBounds = visual.getBoundingClientRect();
          const arrowBounds = arrow.getBoundingClientRect();
          const cardStyle = getComputedStyle(card);

          return {
            arrowWidth: arrowBounds.width,
            contentLeft: cardBounds.left + Number.parseFloat(cardStyle.paddingLeft),
            contentRight: cardBounds.right - Number.parseFloat(cardStyle.paddingRight),
            fontSize: Number.parseFloat(getComputedStyle(element).fontSize),
            referenceFontSize: Number.parseFloat(getComputedStyle(referenceValue).fontSize),
            visualLeft: visualBounds.left,
            visualRight: visualBounds.right,
          };
        });

        expect(containment.visualLeft).toBeGreaterThanOrEqual(containment.contentLeft - 1);
        expect(containment.visualRight).toBeLessThanOrEqual(containment.contentRight + 1);
        expect(Math.abs(containment.fontSize - containment.referenceFontSize)).toBeLessThan(0.1);
        expect(containment.arrowWidth).toBeGreaterThanOrEqual(23.5);
        expect(containment.arrowWidth).toBeLessThanOrEqual(28.5);
      });
    }
  });
});

test.describe("typography reflow", () => {
  for (const route of ["/en", ...caseStudyRoutes]) {
    test(`${route} tolerates WCAG text spacing without overflow or clipping`, async ({ page }) => {
      await prepareStablePage(page);
      await page.setViewportSize({ width: 375, height: viewportHeights.mobile });
      await page.goto(route);
      await expect(page.getByRole("main")).toBeVisible();

      await applyWcagTextSpacing(page);
      await expectNoHorizontalOverflow(page);
      await expectNoClippedText(page);
    });

    test(`${route} reflows at CSS viewports equivalent to 200% and 400% zoom`, async ({ page }) => {
      await prepareStablePage(page);

      // Starting from a practical 1280px desktop viewport, 200% and 400% zoom
      // expose 640px and 320px CSS viewports respectively. Explicit CSS
      // viewports make this assertion portable across all Playwright engines.
      for (const zoom of [2, 4]) {
        await test.step(`${zoom * 100}% zoom equivalent`, async () => {
          await page.setViewportSize({
            width: 1280 / zoom,
            height: viewportHeights.desktop,
          });
          await page.goto(route);
          await expect(page.getByRole("main")).toBeVisible();
          await expectNoHorizontalOverflow(page);
          await expectNoClippedText(page);
        });
      }
    });
  }
});

test.describe("mobile floating control clearance", () => {
  test("Effects does not cover visible hero actions or case-study facts", async ({ page }) => {
    await prepareStablePage(page);
    await page.setViewportSize({ width: 375, height: viewportHeights.mobile });

    await page.goto("/en");
    const homeToggle = page.getByRole("button", { name: /visual effects/i });
    const heroActions = page.locator(".hero .action");
    await expect(homeToggle).toBeVisible();
    await heroActions.first().scrollIntoViewIfNeeded();
    await expectNoOverlap(homeToggle, heroActions, "hero calls to action");

    for (const route of caseStudyRoutes) {
      await page.goto(route);
      const caseToggle = page.getByRole("button", { name: /visual effects/i });
      const caseFacts = page.locator(".case-facts");
      await expect(caseFacts).toBeVisible();
      await caseFacts.scrollIntoViewIfNeeded();
      await expectNoOverlap(
        caseToggle,
        page.locator(".case-facts dt, .case-facts dd"),
        `${route} case-study facts`,
      );
    }
  });
});
