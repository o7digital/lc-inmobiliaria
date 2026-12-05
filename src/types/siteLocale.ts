export const siteLocales = ["es", "en", "fr", "it", "de", "pt", "ru"] as const;
export type SiteLocale = (typeof siteLocales)[number];

export const languageNames: Record<SiteLocale, string> = {
  es: "Español", en: "English", fr: "Français", it: "Italiano", de: "Deutsch", pt: "Português", ru: "Русский",
};

export const localePrefixMap: Record<SiteLocale, string> = {
  es: "",
  en: "/en",
  pt: "/pt",
  ru: "/ru",
  fr: "/fr",
  it: "/it",
  de: "/de",
};

export const localeNumberFormatMap: Record<SiteLocale, string> = {
  es: "es-MX",
  en: "en-US",
  pt: "pt-BR",
  ru: "ru-RU",
  fr: "fr-FR",
  it: "it-IT",
  de: "de-DE",
};

export const getLocalePrefix = (locale: SiteLocale) => localePrefixMap[locale] || "";
