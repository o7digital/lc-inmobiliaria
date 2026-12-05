import { notFound, permanentRedirect } from "next/navigation";
import { publishedProperty, publishedPropertyVariants } from "@/lib/studio/published-properties";
import { propertyMetadata, propertySchema, jsonLd } from "@/lib/seo/property";
import { propertyPath } from "@/lib/seo/routes";
import { SiteLocale } from "@/types/siteLocale";
import ListingDetailsFive from "@/components/ListingDetails/listing-details-5";
import Wrapper from "@/layouts/Wrapper";

export async function generatePropertyMetadata(key: string, locale: SiteLocale = "es") {
  const property = await publishedProperty(key, locale);
  if (!property) notFound();
  return propertyMetadata(property, locale, await publishedPropertyVariants(property.id));
}
export async function PropertyPage({ lookup, locale = "es" }: { lookup: string; locale?: SiteLocale }) {
  const property = await publishedProperty(lookup, locale);
  if (!property) notFound();
  if (lookup !== property.Slug) permanentRedirect(propertyPath(property.Slug, locale));
  const variants = await publishedPropertyVariants(property.id);
  const schemaLocale = variants[locale] ? locale : variants.es ? "es" : (Object.keys(variants)[0] as SiteLocale);
  return <Wrapper>
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd(propertySchema(property, schemaLocale)) }} />
    <ListingDetailsFive property={property} locale={locale} />
  </Wrapper>;
}
export async function legacyPropertyRedirect(query: { id?: string; slug?: string }, locale: SiteLocale = "es") {
  const property = await publishedProperty(query.id || query.slug || "", locale);
  if (!property) notFound();
  permanentRedirect(propertyPath(property.Slug, locale));
}
