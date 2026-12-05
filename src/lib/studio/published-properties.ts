import { cache } from "react";
import { readCms } from "./server";
import { localized, publicProperty, PropertyRecord } from "./model";
import { SiteLocale } from "@/types/siteLocale";

export type PublicProperty = ReturnType<typeof publicProperty>;
export const publishedRecords = cache(async (): Promise<PropertyRecord[]> => readCms("/items/lc_properties?limit=-1&fields=id,published"));
export const publishedProperties = cache(async (locale: SiteLocale = "es"): Promise<PublicProperty[]> => {
  return (await publishedRecords()).flatMap(record => {
    const property = localized(record, locale);
    return property ? [publicProperty(record.id, property)] : [];
  });
});
export const publishedProperty = cache(async (key: string, locale: SiteLocale = "es") => {
  return (await publishedProperties(locale)).find(property => property.id === key || property.Slug === key);
});
export async function publishedPropertyLanguages(id: string) {
  const record = (await publishedRecords()).find(property => property.id === id);
  return Object.keys(record?.published || {}) as SiteLocale[];
}

export async function publishedPropertyVariants(id: string) {
  const record = (await publishedRecords()).find(property => property.id === id);
  return Object.fromEntries(Object.entries(record?.published || {}).map(([locale, property]) => [locale, publicProperty(id, property!)])) as Partial<Record<SiteLocale, PublicProperty>>;
}
