import { notFound } from "next/navigation";

import { localeDefinitions, publishedLocales } from "@/content";

export function generateStaticParams() {
  return publishedLocales.map((locale) => ({ locale }));
}

export default async function LocaleLayout({
  children,
  params,
}: Readonly<{
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}>) {
  const { locale } = await params;

  if (!publishedLocales.includes(locale as (typeof publishedLocales)[number])) {
    notFound();
  }

  const definition = localeDefinitions[locale as "en"];

  return (
    <div lang={definition.code} dir={definition.direction} data-locale={definition.code}>
      {children}
    </div>
  );
}
