import { SiteLocale, siteLocales } from "@/types/siteLocale";
export { siteLocales } from "@/types/siteLocale";

export const SITE_URL = "https://lcinmobiliaria.com.mx";
export const SITE_NAME = "LC Inmobiliaria";
export const languageTags: Record<SiteLocale, string> = { es: "es-MX", en: "en",
pt: "pt",
ru: "ru", fr: "fr", it: "it", de: "de" };
export const pagePaths = {
  home: { es: "/", en: "/en",
  pt: "/pt",
  ru: "/ru", fr: "/fr", it: "/it", de: "/de" },
  properties: { es: "/propiedades", en: "/en/properties",
  pt: "/pt/properties",
  ru: "/ru/properties", fr: "/fr/properties", it: "/it/properties", de: "/de/properties" },
  about: { es: "/quienes-somos", en: "/en/about-us",
  pt: "/pt/about-us",
  ru: "/ru/about-us", fr: "/fr/about-us", it: "/it/about-us", de: "/de/about-us" },
  services: { es: "/servicios", en: "/en/services",
  pt: "/pt/services",
  ru: "/ru/services", fr: "/fr/services", it: "/it/services", de: "/de/services" },
  consulting: { es: "/consultoria", en: "/en/consulting",
  pt: "/pt/consulting",
  ru: "/ru/consulting", fr: "/fr/consulting", it: "/it/consulting", de: "/de/consulting" },
  contact: { es: "/contact", en: "/en/contact",
  pt: "/pt/contact",
  ru: "/ru/contact", fr: "/fr/contact", it: "/it/contact", de: "/de/contact" },
  privacy: { es: "/aviso-privacidad", en: "/en/privacy-policy",
  pt: "/pt/privacy-policy",
  ru: "/ru/privacy-policy", fr: "/fr/privacy-policy", it: "/it/privacy-policy", de: "/de/privacy-policy" },
  cookies: { es: "/cookies", en: "/en/cookies-policy",
  pt: "/pt/cookies-policy",
  ru: "/ru/cookies-policy", fr: "/fr/cookies-policy", it: "/it/cookies-policy", de: "/de/cookies-policy" },
} satisfies Record<string, Record<SiteLocale, string>>;
export type PageKey = keyof typeof pagePaths;
export const absoluteUrl = (path: string) => new URL(path, SITE_URL).href;
export const cataloguePath = (locale: SiteLocale = "es") => pagePaths.properties[locale];
export const propertyPath = (slug: string, locale: SiteLocale = "es") => cataloguePath(locale) + "/" + encodeURIComponent(slug);
export const localeFromPath = (path: string): SiteLocale => /^\/(en|fr|it|de|pt|ru)(?:\/|$)/.exec(path)?.[1] as SiteLocale || "es";
export function isPublicPage(path: string) {
  return Object.values(pagePaths).some(paths => Object.values(paths).includes(path)) || /^\/(?:propiedades|(?:en|fr|it|de|pt|ru)\/properties)\/[a-z0-9]+(?:-[a-z0-9]+)*$/.test(path);
}
export function languageAlternates(page: PageKey) {
  return Object.fromEntries([...siteLocales.map(locale => [languageTags[locale], absoluteUrl(pagePaths[page][locale])]), ["x-default", absoluteUrl(pagePaths[page].es)]]);
}

export function isLegacyRedirect(path: string) {
  return ["/listing_05", "/listing_06_directus", "/listing_details_05"].includes(path) || /^\/(?:en|fr|it|de|pt|ru)\/property-details$/.test(path) || /^\/property-directus\/[^/]+$/.test(path);
}

export function languagePath(path: string, locale: SiteLocale) {
  for (const paths of Object.values(pagePaths)) {
    if (Object.values(paths).includes(path)) return paths[locale];
  }
  const slug = /^\/(?:propiedades|(?:en|fr|it|de|pt|ru)\/properties)\/([a-z0-9-]+)$/.exec(path)?.[1];
  return slug ? propertyPath(slug, locale) : pagePaths.home[locale];
}
