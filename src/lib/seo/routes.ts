import { SiteLocale } from "@/types/siteLocale";

export const SITE_URL = "https://lcinmobiliaria.com.mx";
export const SITE_NAME = "LC Inmobiliaria";
export const siteLocales: SiteLocale[] = ["es", "en", "fr", "it", "de"];
export const languageTags: Record<SiteLocale, string> = { es: "es-MX", en: "en", fr: "fr", it: "it", de: "de" };
export const pagePaths = {
  home: { es: "/", en: "/en", fr: "/fr", it: "/it", de: "/de" },
  properties: { es: "/propiedades", en: "/en/properties", fr: "/fr/properties", it: "/it/properties", de: "/de/properties" },
  about: { es: "/quienes-somos", en: "/en/about-us", fr: "/fr/about-us", it: "/it/about-us", de: "/de/about-us" },
  services: { es: "/servicios", en: "/en/services", fr: "/fr/services", it: "/it/services", de: "/de/services" },
  consulting: { es: "/consultoria", en: "/en/consulting", fr: "/fr/consulting", it: "/it/consulting", de: "/de/consulting" },
  contact: { es: "/contact", en: "/en/contact", fr: "/fr/contact", it: "/it/contact", de: "/de/contact" },
  privacy: { es: "/aviso-privacidad", en: "/en/privacy-policy", fr: "/fr/privacy-policy", it: "/it/privacy-policy", de: "/de/privacy-policy" },
  cookies: { es: "/cookies", en: "/en/cookies-policy", fr: "/fr/cookies-policy", it: "/it/cookies-policy", de: "/de/cookies-policy" },
} satisfies Record<string, Record<SiteLocale, string>>;
export type PageKey = keyof typeof pagePaths;
export const absoluteUrl = (path: string) => new URL(path, SITE_URL).href;
export const cataloguePath = (locale: SiteLocale = "es") => pagePaths.properties[locale];
export const propertyPath = (slug: string, locale: SiteLocale = "es") => cataloguePath(locale) + "/" + encodeURIComponent(slug);
export const localeFromPath = (path: string): SiteLocale => /^\/(en|fr|it|de)(?:\/|$)/.exec(path)?.[1] as SiteLocale || "es";
export function isPublicPage(path: string) {
  return Object.values(pagePaths).some(paths => Object.values(paths).includes(path)) || /^\/(?:propiedades|(?:en|fr|it|de)\/properties)\/[a-z0-9]+(?:-[a-z0-9]+)*$/.test(path);
}
export function languageAlternates(page: PageKey) {
  return Object.fromEntries([...siteLocales.map(locale => [languageTags[locale], absoluteUrl(pagePaths[page][locale])]), ["x-default", absoluteUrl(pagePaths[page].es)]]);
}

export function isLegacyRedirect(path: string) {
  return ["/listing_05", "/listing_06_directus", "/listing_details_05"].includes(path) || /^\/(?:en|fr|it|de)\/property-details$/.test(path) || /^\/property-directus\/[^/]+$/.test(path);
}
