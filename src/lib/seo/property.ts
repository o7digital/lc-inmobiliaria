import type { Metadata } from "next";
import type { PublicProperty } from "@/lib/studio/published-properties";
import { SiteLocale } from "@/types/siteLocale";
import { absoluteUrl, cataloguePath, languageTags, propertyPath, SITE_NAME, SITE_URL } from "./routes";

export const jsonLd = (value: unknown) => JSON.stringify(value).replace(/</g, "\\u003c");
export const plainText = (value: string) => value.replace(/<[^>]*>/g, " ").replace(/&nbsp;|&#160;/g, " ").replace(/&amp;/g, "&").replace(/&quot;/g, '"').replace(/&#39;/g, "'").replace(/\s+/g, " ").trim();
const shorten = (value: string) => value.length <= 160 ? value : value.slice(0, 157).replace(/\s+\S*$/, "") + "…";
export function propertyDescription(property: PublicProperty) {
  const facts = [property.Title, property.Bedrooms ? property.Bedrooms + " recámaras" : "", property.Bathrooms ? property.Bathrooms + " baños" : "", property.Construccion_area ? property.Construccion_area + " m² de construcción" : "", property.Land_area ? property.Land_area + " m² de terreno" : "", property.Price ? new Intl.NumberFormat("es-MX", { style: "currency", currency: property.Currency[0], maximumFractionDigits: 0 }).format(property.Price) + " " + property.Currency[0] : ""];
  return shorten(plainText(property.Descripcion) || facts.filter(Boolean).join(". "));
}
export function propertyMetadata(property: PublicProperty, locale: SiteLocale, variants: Partial<Record<SiteLocale, PublicProperty>>): Metadata {
  const available = Object.keys(variants) as SiteLocale[];
  const canonicalLocale = available.includes(locale) ? locale : available.includes("es") ? "es" : available[0] || "es";
  const url = absoluteUrl(propertyPath(variants[canonicalLocale]?.Slug || property.Slug, canonicalLocale));
  const title = property.Title + " | " + SITE_NAME;
  const description = propertyDescription(property);
  const images = property.Image ? [{ url: absoluteUrl(property.Image), alt: property.Title }] : [{ url: absoluteUrl("/og/lc-inmobiliaria.jpg"), width: 1200, height: 630, alt: SITE_NAME }];
  return { title: { absolute: title }, description,
    alternates: { canonical: url, languages: Object.fromEntries([...available.map(language => [languageTags[language], absoluteUrl(propertyPath(variants[language]!.Slug, language))]), ["x-default", absoluteUrl(propertyPath(variants.es?.Slug || variants[canonicalLocale]?.Slug || property.Slug, available.includes("es") ? "es" : canonicalLocale))]]) },
    openGraph: { type: "website", url, title, description, siteName: SITE_NAME, locale: { es: "es_MX", en: "en_US",
    pt: "pt_BR",
    ru: "ru_RU", fr: "fr_FR", it: "it_IT", de: "de_DE" }[canonicalLocale], images },
    twitter: { card: "summary_large_image", title, description, images: images.map(image => image.url) },
  };
}
export function propertySchema(property: PublicProperty, locale: SiteLocale) {
  const url = absoluteUrl(propertyPath(property.Slug, locale));
  const image = [...new Set([property.Image, ...property.images.map(image => image.directus_files_id.id)].filter((value): value is string => Boolean(value)))].map(absoluteUrl);
  const residential = ["casa", "departamento", "villa"].includes(property.Property_type[0]);
  return {
    "@context": "https://schema.org", "@graph": [
      { "@type": "RealEstateListing", "@id": url + "#listing", url, name: property.Title, description: plainText(property.Descripcion), inLanguage: languageTags[locale], image,
        publisher: { "@id": SITE_URL + "/#agency" }, breadcrumb: { "@id": url + "#breadcrumb" },
        mainEntity: { "@type": property.Property_type[0] === "departamento" ? "Apartment" : residential ? "House" : "Place", "@id": url + "#property", name: property.Title, image,
          address: { "@type": "PostalAddress", ...(property.Address ? { streetAddress: property.Address } : {}), ...(property.City ? { addressLocality: property.City } : {}), ...(property.State ? { addressRegion: property.State } : {}), addressCountry: "MX" },
          ...(residential && property.Bedrooms > 0 ? { numberOfBedrooms: property.Bedrooms } : {}),
          ...(residential && property.Construccion_area > 0 ? { floorSize: { "@type": "QuantitativeValue", value: property.Construccion_area, unitCode: "MTK" } } : {}),
          additionalProperty: [["Baños", property.Bathrooms, ""], ["Estacionamientos", property.Parking_spaces, ""], ["Construcción", property.Construccion_area, "MTK"], ["Terreno", property.Land_area, "MTK"]].filter(([, value]) => Number(value) > 0).map(([name, value, unit]) => ({ "@type": "PropertyValue", name, value, ...(unit ? { unitCode: unit } : {}) })),
          amenityFeature: property.Amenidades.map(name => ({ "@type": "LocationFeatureSpecification", name, value: true })),
        },
        ...(property.Price > 0 ? { offers: { "@type": "Offer", url, price: property.Price, priceCurrency: property.Currency[0], businessFunction: property.Operation_type[0] === "renta" ? "http://purl.org/goodrelations/v1#LeaseOut" : "http://purl.org/goodrelations/v1#Sell" } } : {}),
      },
      { "@type": "BreadcrumbList", "@id": url + "#breadcrumb", itemListElement: [{ "@type": "ListItem", position: 1, name: SITE_NAME, item: absoluteUrl(locale === "es" ? "/" : "/" + locale) }, { "@type": "ListItem", position: 2, name: { es: "Propiedades", en: "Properties", fr: "Biens", it: "Immobili", de: "Immobilien", pt: "Imóveis", ru: "Недвижимость" }[locale], item: absoluteUrl(cataloguePath(locale)) }, { "@type": "ListItem", position: 3, name: property.Title, item: url }] },
    ],
  };
}
