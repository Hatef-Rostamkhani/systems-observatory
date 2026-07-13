import type { MetadataRoute } from "next";

import { enContent } from "@/content";

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "https://hatef.co";

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date();

  return [
    {
      url: `${siteUrl}/en`,
      lastModified,
      changeFrequency: "monthly",
      priority: 1,
    },
    ...enContent.caseStudies.map((caseStudy) => ({
      url: `${siteUrl}${caseStudy.seo.canonicalPath}`,
      lastModified,
      changeFrequency: "monthly" as const,
      priority: 0.8,
    })),
  ];
}
