import { describe, expect, it } from "vitest";
import {
  defaultLocale,
  enContent,
  localeDefinitions,
  plannedLocales,
  publishedLocales,
} from "@/content";

describe("locale publishing contract", () => {
  it("publishes English while retaining an unpublished RTL Persian definition", () => {
    expect(defaultLocale).toBe("en");
    expect(publishedLocales).toEqual(["en"]);
    expect(plannedLocales).toEqual(["fa"]);
    expect(localeDefinitions.en).toMatchObject({ direction: "ltr", published: true });
    expect(localeDefinitions.fa).toMatchObject({ direction: "rtl", published: false });
  });
});

describe("English content integrity", () => {
  it("keeps case-study routes, canonical paths, and metric references aligned", () => {
    const expectedSlugs = ["behravan-quickhands", "tsetab", "hatef-ir"];
    const metricIds = new Set(enContent.metrics.map(({ id }) => id));

    expect(enContent.caseStudies.map(({ slug }) => slug)).toEqual(expectedSlugs);
    expect(metricIds.size).toBe(enContent.metrics.length);

    for (const study of enContent.caseStudies) {
      expect(study.seo.canonicalPath).toBe(`/en/work/${study.slug}`);
      for (const metricId of study.metricIds) {
        expect(metricIds.has(metricId), `${study.slug} references unknown metric ${metricId}`).toBe(true);
      }
    }
  });

  it("keeps the 2M+ figure scoped to the broader capital-markets portfolio", () => {
    const scaleMetric = enContent.metrics.find(({ id }) => id === "capital-markets-users");
    const tsetab = enContent.caseStudies.find(({ slug }) => slug === "tsetab");

    expect(scaleMetric).toMatchObject({ value: "2M+", category: "platform-scale" });
    expect(scaleMetric?.context).toMatch(/four|portfolio/i);
    expect(scaleMetric && "qualifier" in scaleMetric ? scaleMetric.qualifier : undefined).toMatch(
      /not a TSETAB daily-active-user metric/i,
    );
    expect(JSON.stringify(tsetab)).not.toMatch(/2M\+\s+daily active users/i);
  });
});
