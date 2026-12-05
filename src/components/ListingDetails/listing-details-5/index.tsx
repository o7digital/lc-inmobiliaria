import ListingDetailsFiveArea from "./ListingDetailsFiveArea";
import type { PublicProperty } from "@/lib/studio/published-properties";
import { SiteLocale } from "@/types/siteLocale";
export default function ListingDetailsFive({ property, locale = "es" }: { property: PublicProperty; locale?: SiteLocale }) {
  return <ListingDetailsFiveArea property={property} locale={locale} />;
}
