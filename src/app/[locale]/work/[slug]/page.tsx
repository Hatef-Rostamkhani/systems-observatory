import type { Metadata } from "next";
import { notFound } from "next/navigation";

import { CaseStudyView } from "@/components/site/CaseStudyView";
import { JsonLd } from "@/components/site/JsonLd";
import { enContent, publishedLocales } from "@/content";
import { buildCaseStudyStructuredData } from "@/lib/structured-data";

interface CaseStudyPageProps {
  params: Promise<{ locale: string; slug: string }>;
}

export const dynamicParams = false;

export function generateStaticParams() {
  return enContent.caseStudies.map((caseStudy) => ({
    locale: "en",
    slug: caseStudy.slug,
  }));
}

export async function generateMetadata({ params }: CaseStudyPageProps): Promise<Metadata> {
  const { locale, slug } = await params;
  const caseStudy = enContent.caseStudies.find((item) => item.slug === slug);

  if (locale !== "en" || !caseStudy) {
    return {};
  }

  return {
    title: caseStudy.seo.title,
    description: caseStudy.seo.description,
    alternates: { canonical: caseStudy.seo.canonicalPath },
    openGraph: {
      type: "article",
      url: caseStudy.seo.canonicalPath,
      title: caseStudy.seo.title,
      description: caseStudy.seo.description,
    },
  };
}

export default async function CaseStudyPage({ params }: CaseStudyPageProps) {
  const { locale, slug } = await params;

  if (!publishedLocales.includes(locale as (typeof publishedLocales)[number])) {
    notFound();
  }

  const caseStudy = enContent.caseStudies.find((item) => item.slug === slug);
  if (!caseStudy) {
    notFound();
  }

  return (
    <>
      <JsonLd data={buildCaseStudyStructuredData(caseStudy)} />
      <CaseStudyView caseStudy={caseStudy} content={enContent} />
    </>
  );
}
