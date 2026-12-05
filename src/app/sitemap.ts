import type { MetadataRoute } from "next";
import { publishedRecords } from "@/lib/studio/published-properties";
import { absoluteUrl, pagePaths, languageAlternates, PageKey, propertyPath, languageTags, siteLocales } from "@/lib/seo/routes";
export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const pages: MetadataRoute.Sitemap = (Object.keys(pagePaths) as PageKey[]).flatMap(page => siteLocales.map(locale => ({ url: absoluteUrl(pagePaths[page][locale]), alternates: { languages: languageAlternates(page) } })));
  for (const record of await publishedRecords()) {
    const urls = siteLocales.flatMap(locale => record.published?.[locale] ? [{ locale, url: absoluteUrl(propertyPath(record.published[locale]!.slug, locale)) }] : []);
    if (!urls.length) continue;
    const alternates = Object.fromEntries([...urls.map(item => [languageTags[item.locale], item.url]), ["x-default", urls.find(item => item.locale === "es")?.url || urls[0].url]]);
    pages.push(...urls.map(item => {
      const property = record.published![item.locale]!;
      return { url: item.url, alternates: { languages: alternates }, images: [...new Set([property.image, ...property.gallery].filter(Boolean))].map(id => absoluteUrl("/api/studio-media/" + id)) };
    }));
  }
  return pages;
}
