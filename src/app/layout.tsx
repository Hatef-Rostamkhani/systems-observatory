import type { Metadata, Viewport } from "next";
import { Inter, Space_Grotesk, Vazirmatn } from "next/font/google";

import { enContent } from "@/content";

import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-space-grotesk",
  display: "swap",
});

const vazirmatn = Vazirmatn({
  subsets: ["arabic"],
  variable: "--font-vazirmatn",
  display: "swap",
});

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "https://hatef.co";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: enContent.seo.home.title,
    template: enContent.seo.titleTemplate,
  },
  description: enContent.seo.home.description,
  keywords: [...enContent.seo.keywords],
  authors: [{ name: enContent.profile.name }],
  creator: enContent.profile.name,
  applicationName: enContent.seo.siteName,
  alternates: { canonical: enContent.seo.home.canonicalPath },
  openGraph: {
    type: "profile",
    locale: enContent.seo.openGraphLocale,
    url: enContent.seo.home.canonicalPath,
    siteName: enContent.seo.siteName,
    title: enContent.seo.home.title,
    description: enContent.seo.home.description,
  },
  twitter: {
    card: "summary_large_image",
    title: enContent.seo.home.title,
    description: enContent.seo.home.description,
  },
};

export const viewport: Viewport = {
  colorScheme: "dark",
  themeColor: "#080b10",
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${inter.variable} ${spaceGrotesk.variable} ${vazirmatn.variable}`}>
      <body>{children}</body>
    </html>
  );
}
