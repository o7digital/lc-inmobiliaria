"use client";

import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { useEffect, useMemo, useState } from "react";
import HeaderTwo from "@/layouts/headers/HeaderTwo";
import FooterThree from "@/layouts/footers/FooterThree";
import { DirectusProperty } from "@/services/directusService";
import { buildDirectusAssetUrl } from "@/lib/directus";
import { SiteLocale, getLocalePrefix, localeNumberFormatMap } from "@/types/siteLocale";
import { PropertyFeatures, PropertyAmenities, propertyLocation } from "@/components/property/PropertyFeatures";
import { PropertyGallery, GalleryItem } from "@/components/property/PropertyGallery";
import { PropertyIcon } from "@/components/property/PropertyIcon";
import styles from "@/components/property/property.module.css";

const labels = {
  es: { loading: "Cargando propiedad…", error: "No se pudo cargar esta propiedad.", back: "Todas las propiedades", sale: "En venta", rent: "En renta", price: "Precio de venta", rentPrice: "Precio de renta", request: "Precio a consultar", description: "Conoce esta propiedad", amenities: "Los detalles que hacen la diferencia", contact: "¿Te gustaría conocerla?", contactText: "Conversemos sobre esta propiedad y agendemos una visita.", adviser: "Asesoría inmobiliaria", whatsapp: "Consultar por WhatsApp", message: "Hola, me interesa esta propiedad:" },
  en: { loading: "Loading property…", error: "This property could not be loaded.", back: "All properties", sale: "For sale", rent: "For rent", price: "Sale price", rentPrice: "Rental price", request: "Price upon request", description: "Discover this property", amenities: "The details that make a difference", contact: "Would you like to visit?", contactText: "Let’s talk about this property and arrange a viewing.", adviser: "Real estate advice", whatsapp: "Enquire on WhatsApp", message: "Hello, I’m interested in this property:" },
  fr: { loading: "Chargement du bien…", error: "Impossible de charger ce bien.", back: "Tous les biens", sale: "À vendre", rent: "À louer", price: "Prix de vente", rentPrice: "Loyer", request: "Prix sur demande", description: "Découvrez ce bien", amenities: "Les détails qui font la différence", contact: "Envie de visiter ?", contactText: "Échangeons sur ce bien et organisons une visite.", adviser: "Conseil immobilier", whatsapp: "Contacter sur WhatsApp", message: "Bonjour, ce bien m’intéresse :" },
  it: { loading: "Caricamento immobile…", error: "Impossibile caricare questo immobile.", back: "Tutti gli immobili", sale: "In vendita", rent: "In affitto", price: "Prezzo di vendita", rentPrice: "Canone di affitto", request: "Prezzo su richiesta", description: "Scopri questo immobile", amenities: "I dettagli che fanno la differenza", contact: "Vuoi visitarlo?", contactText: "Parliamo di questo immobile e organizziamo una visita.", adviser: "Consulenza immobiliare", whatsapp: "Contattaci su WhatsApp", message: "Salve, mi interessa questo immobile:" },
  de: { loading: "Immobilie wird geladen…", error: "Diese Immobilie konnte nicht geladen werden.", back: "Alle Immobilien", sale: "Zum Verkauf", rent: "Zu vermieten", price: "Kaufpreis", rentPrice: "Mietpreis", request: "Preis auf Anfrage", description: "Entdecken Sie diese Immobilie", amenities: "Details, die den Unterschied machen", contact: "Möchten Sie besichtigen?", contactText: "Sprechen wir über diese Immobilie und vereinbaren eine Besichtigung.", adviser: "Immobilienberatung", whatsapp: "Anfrage über WhatsApp", message: "Hallo, ich interessiere mich für diese Immobilie:" },
};

type PropertyWithPhotos = DirectusProperty & {
  Image?: string | { directus_files_id?: { id?: string } };
  images?: { directus_files_id?: { id?: string } }[];
};

function getGallery(property: PropertyWithPhotos): GalleryItem[] {
  const cover = typeof property.Image === "string" ? property.Image : property.Image?.directus_files_id?.id;
  const urls = [cover, ...(property.images || []).map(image => image.directus_files_id?.id)].filter((value): value is string => Boolean(value));
  return [...new Set(urls.map(url => buildDirectusAssetUrl(url) || url))].map(url => ({ url }));
}

export default function ListingDetailsFiveArea({ locale = "es" }: { locale?: SiteLocale }) {
  const copy = labels[locale];
  const search = useSearchParams();
  const slug = search?.get("slug") || "";
  const id = search?.get("id") || "";
  const [property, setProperty] = useState<PropertyWithPhotos | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);
  const prefix = getLocalePrefix(locale);
  const cataloguePath = locale === "es" ? "/listing_05" : prefix + "/properties";

  useEffect(() => {
    const controller = new AbortController();
    const load = async () => {
      setLoading(true);
      setError(false);
      setProperty(null);
      try {
        if (!slug && !id) throw new Error("Missing property");
        const query = new URLSearchParams({ locale });
        if (slug) query.set("slug", slug);
        if (id) query.set("id", id);
        const response = await fetch("/api/directus/properties?" + query, { signal: controller.signal });
        if (!response.ok) throw new Error("Property unavailable");
        setProperty(await response.json());
      } catch {
        if (!controller.signal.aborted) setError(true);
      } finally {
        if (!controller.signal.aborted) setLoading(false);
      }
    };
    void load();
    return () => controller.abort();
  }, [slug, id, locale]);

  const gallery = useMemo(() => property ? getGallery(property) : [], [property]);
  const rental = property?.Operation_type?.[0] === "renta";
  const currency = property?.Currency?.[0] || "MXN";
  const price = property?.Price ? new Intl.NumberFormat(localeNumberFormatMap[locale], { style: "currency", currency, maximumFractionDigits: 0 }).format(Number(property.Price)) : copy.request;
  const detailsPath = locale === "es" ? "/listing_details_05" : prefix + "/property-details";
  const whatsapp = "https://wa.me/5215541901756?text=" + encodeURIComponent(copy.message + " " + (property?.Title || "") + " https://lcinmobiliaria.com.mx" + detailsPath + "?id=" + (property?.id || id));

  return (
    <div className="main-page-wrapper">
      <HeaderTwo style_1={false} style_2={true} locale={locale} />
      <main className={styles.details}>
        <div className={styles.detailContainer}>
          <Link href={cataloguePath} className={styles.backLink}><PropertyIcon name="previous" />{copy.back}</Link>
          {loading && <p role="status">{copy.loading}</p>}
          {error && <p role="alert">{copy.error}</p>}
          {!loading && !error && property && <>
            <header className={styles.detailHeader}>
              <div>
                <span className={styles.eyebrow}>{rental ? copy.rent : copy.sale}</span>
                <h1>{property.Title}</h1>
                <p className={styles.location}><PropertyIcon name="pin" />{propertyLocation([property.Address, property.City, property.State, property.Country])}</p>
              </div>
              <div className={styles.detailPrice}>
                <span>{rental ? copy.rentPrice : copy.price}</span>
                <strong>{price}</strong><small className={styles.currency}>{currency}</small>
              </div>
            </header>

            <PropertyGallery images={gallery} title={property.Title} locale={locale} />
            <PropertyFeatures property={property} locale={locale} />

            <div className={styles.detailColumns}>
              <div>
                {property.Descripcion && <section className={styles.section}>
                  <h2>{copy.description}</h2>
                  <div className={styles.description} data-property-description style={{ whiteSpace: "pre-line" }} dangerouslySetInnerHTML={{ __html: property.Descripcion }} />
                </section>}
                {!!property.Amenidades?.length && <section className={styles.section}>
                  <h2>{copy.amenities}</h2>
                  <PropertyAmenities amenities={property.Amenidades} />
                </section>}
              </div>
              <aside className={styles.contact}>
                <div className={styles.contactBrand}><span aria-hidden="true">LC</span><div><strong>LC Inmobiliaria</strong><small>{copy.adviser}</small></div></div>
                <h2>{copy.contact}</h2>
                <p>{copy.contactText}</p>
                <a className={styles.contactButton} href={whatsapp} target="_blank" rel="noopener noreferrer"><PropertyIcon name="chat" />{copy.whatsapp}</a>
                <a className={styles.contactButton + " " + styles.contactPhone} href="tel:+525541901756"><PropertyIcon name="phone" />+52 55 4190 1756</a>
                <a className={styles.contactMail} href="mailto:arceml64@hotmail.com"><PropertyIcon name="mail" />arceml64@hotmail.com</a>
              </aside>
            </div>
          </>}
        </div>
      </main>
      <FooterThree locale={locale} />
    </div>
  );
}
