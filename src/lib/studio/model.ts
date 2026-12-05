import sanitizeHtml from "sanitize-html";
import { siteLocales } from "@/types/siteLocale";

export const locales = siteLocales;
export type Locale = (typeof locales)[number];
export const cleanHtml = (value: string) =>
  sanitizeHtml(value, {
    allowedTags: [
      "p",
      "br",
      "strong",
      "b",
      "em",
      "i",
      "u",
      "ul",
      "ol",
      "li",
      "a",
      "h2",
      "h3",
      "blockquote",
    ],
    allowedAttributes: { a: ["href", "target", "rel"] },
    allowedSchemes: ["https", "http", "mailto", "tel"],
    transformTags: {
      a: sanitizeHtml.simpleTransform("a", { rel: "noopener noreferrer" }),
    },
  });
export interface Property {
  title: string;
  slug: string;
  address: string;
  city: string;
  state: string;
  country: string;
  price: number;
  currency: string;
  bedrooms: number;
  bathrooms: number;
  parking: number;
  area: number;
  landArea?: number;
  operation: string;
  type: string;
  featured: boolean;
  description: string;
  amenities: string[];
  image: string;
  gallery: string[];
}
export interface PropertyRecord {
  id: string;
  draft: Partial<Record<Locale, Property>>;
  published: Partial<Record<Locale, Property>> | null;
  revision: number;
}
export const emptyProperty = (): Property => ({
  title: "",
  slug: "",
  address: "",
  city: "",
  state: "",
  country: "México",
  price: 0,
  currency: "MXN",
  bedrooms: 0,
  bathrooms: 0,
  parking: 0,
  area: 0,
  landArea: 0,
  operation: "venta",
  type: "casa",
  featured: false,
  description: "",
  amenities: [],
  image: "",
  gallery: [],
});
export const validId = (id: string) => /^[a-zA-Z0-9_-]{1,160}$/.test(id);
export const validMedia = (id: unknown): id is string =>
  typeof id === "string" &&
  /^[a-f\d]{8}-[a-f\d]{4}-[a-f\d]{4}-[a-f\d]{4}-[a-f\d]{12}$/i.test(id);
export function validateProperty(input: unknown): Property {
  if (!input || typeof input !== "object" || Array.isArray(input))
    throw new Error("Ficha inválida.");
  const data = input as Record<string, unknown>,
    result = emptyProperty();
  for (const key of [
    "title",
    "slug",
    "address",
    "city",
    "state",
    "country",
    "currency",
    "operation",
    "type",
    "description",
  ] as const) {
    if (
      typeof data[key] !== "string" ||
      (data[key] as string).length > (key === "description" ? 50000 : 1000)
    )
      throw new Error(`Campo inválido: ${key}`);
    result[key] = (data[key] as string).trim();
  }
  if (!result.title || !/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(result.slug))
    throw new Error("Introduce un título y una URL válida.");
  if (
    !["venta", "renta"].includes(result.operation) ||
    ![
      "casa",
      "departamento",
      "terreno",
      "oficina",
      "local",
      "industrial",
      "villa",
      "otro",
    ].includes(result.type) ||
    !["MXN", "USD", "EUR"].includes(result.currency)
  )
    throw new Error("Tipo, operación o moneda inválidos.");
  for (const key of [
    "price",
    "bedrooms",
    "bathrooms",
    "parking",
    "area",
  ] as const) {
    if (
      typeof data[key] !== "number" ||
      !Number.isFinite(data[key]) ||
      (data[key] as number) < 0 ||
      (data[key] as number) > 1e12
    )
      throw new Error(`Número inválido: ${key}`);
    result[key] = data[key] as number;
  }
  if (typeof data.featured !== "boolean")
    throw new Error("Valor de destacada inválido.");
  if (data.landArea !== undefined) {
    if (
      typeof data.landArea !== "number" ||
      !Number.isFinite(data.landArea) ||
      data.landArea < 0 ||
      data.landArea > 1e12
    )
      throw new Error("Número inválido: landArea");
    result.landArea = data.landArea;
  }
  result.featured = data.featured;
  result.description = cleanHtml(result.description);
  if (
    !Array.isArray(data.amenities) ||
    data.amenities.length > 100 ||
    data.amenities.some((a) => typeof a !== "string" || a.length > 200)
  )
    throw new Error("Amenidades inválidas.");
  result.amenities = data.amenities.map((a) => a.trim()).filter(Boolean);
  if (data.image !== "" && !validMedia(data.image))
    throw new Error("Imagen principal inválida.");
  result.image = data.image as string;
  if (
    !Array.isArray(data.gallery) ||
    data.gallery.length > 100 ||
    data.gallery.some((a) => !validMedia(a))
  )
    throw new Error("Galería inválida.");
  result.gallery = [...new Set(data.gallery)];
  return result;
}
export function localized(record: PropertyRecord, locale: string) {
  return (
    record.published?.[locale as Locale] ||
    record.published?.es ||
    Object.values(record.published || {})[0]
  );
}
export function publicProperty(id: string, p: Property) {
  return {
    id,
    Title: p.title,
    Slug: p.slug,
    Address: p.address,
    City: p.city,
    State: p.state,
    Country: p.country,
    Price: p.price,
    Currency: [p.currency],
    Bedrooms: p.bedrooms,
    Bathrooms: p.bathrooms,
    Parking_spaces: p.parking,
    Area: p.area || p.landArea || 0,
    Construccion_area: p.area,
    Land_area: p.landArea || 0,
    Operation_type: [p.operation],
    Property_type: [p.type],
    Featured: p.featured,
    Descripcion: cleanHtml(p.description),
    Amenidades: p.amenities,
    Image: p.image ? `/api/studio-media/${p.image}` : undefined,
    images: p.gallery.map((id) => ({
      directus_files_id: {
        id: `/api/studio-media/${id}`,
        filename_download: p.title,
        type: "image",
      },
    })),
  };
}
