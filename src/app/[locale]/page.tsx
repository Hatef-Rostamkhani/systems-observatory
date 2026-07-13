import type { Metadata } from "next";
import { notFound } from "next/navigation";

import { HomeView } from "@/components/site/HomeView";
import { JsonLd } from "@/components/site/JsonLd";
import { enContent, publishedLocales } from "@/content";
import { buildHomeStructuredData } from "@/lib/structured-data";

export const dynamicParams = false;

export const metadata: Metadata = {
  title: { absolute: enContent.seo.home.title },
  description: enContent.seo.home.description,
  alternates: { canonical: enContent.seo.home.canonicalPath },
  openGraph: {
    url: enContent.seo.home.canonicalPath,
    title: enContent.seo.home.title,
    description: enContent.seo.home.description,
  },
};

export default async function HomePage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;

  if (!publishedLocales.includes(locale as (typeof publishedLocales)[number])) {
    notFound();
  }

  return (
    <>
      <JsonLd data={buildHomeStructuredData()} />
      <HomeView content={enContent} />
    </>
  );
}
