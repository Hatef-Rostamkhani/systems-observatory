import type { LocaleDefinition, PlannedLocale, PublishedLocale } from "./types";

export const defaultLocale: PublishedLocale = "en";

export const publishedLocales = ["en"] as const satisfies readonly PublishedLocale[];
export const plannedLocales = ["fa"] as const satisfies readonly PlannedLocale[];

export const localeDefinitions: Record<PublishedLocale | PlannedLocale, LocaleDefinition> = {
  en: {
    code: "en",
    label: "English",
    direction: "ltr",
    pathPrefix: "/en",
    published: true,
  },
  fa: {
    code: "fa",
    label: "Persian",
    direction: "rtl",
    pathPrefix: "/fa",
    published: false,
  },
};
