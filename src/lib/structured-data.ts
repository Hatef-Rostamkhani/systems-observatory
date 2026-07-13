import type { CaseStudy } from "@/content";
import { enContent } from "@/content";

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "https://hatef.co";

export function buildHomeStructuredData() {
  const { person, profilePage, hatefIr } = enContent.seo.structuredData;

  return [
    {
      "@context": "https://schema.org",
      "@type": person.type,
      "@id": `${siteUrl}/en#person`,
      name: person.name,
      jobTitle: person.jobTitle,
      email: person.email,
      url: `${siteUrl}/en`,
      address: {
        "@type": "PostalAddress",
        addressLocality: person.addressLocality,
        addressCountry: person.addressCountry,
      },
      sameAs: person.sameAs,
      knowsAbout: person.knowsAbout,
    },
    {
      "@context": "https://schema.org",
      "@type": profilePage.type,
      name: profilePage.name,
      description: profilePage.description,
      inLanguage: profilePage.inLanguage,
      url: `${siteUrl}/en`,
      mainEntity: { "@id": `${siteUrl}/en#person` },
    },
    {
      "@context": "https://schema.org",
      "@type": hatefIr.type,
      name: hatefIr.name,
      description: hatefIr.description,
      programmingLanguage: hatefIr.programmingLanguage,
      runtimePlatform: hatefIr.runtimePlatform,
      author: { "@id": `${siteUrl}/en#person` },
    },
  ];
}

export function buildCaseStudyStructuredData(caseStudy: CaseStudy) {
  return {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: caseStudy.title,
    description: caseStudy.summary,
    url: `${siteUrl}${caseStudy.seo.canonicalPath}`,
    inLanguage: "en",
    author: {
      "@type": "Person",
      "@id": `${siteUrl}/en#person`,
      name: enContent.profile.name,
    },
    about: caseStudy.technologies,
  };
}
