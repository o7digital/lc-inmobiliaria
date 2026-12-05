import { SiteLocale, localeNumberFormatMap } from "@/types/siteLocale";
import { PropertyIcon, PropertyIconName } from "./PropertyIcon";
import styles from "./property.module.css";

type FeatureData = {
  Bedrooms?: number;
  Bathrooms?: number;
  Parking_spaces?: number;
  Construccion_area?: number;
  Land_area?: number;
};

const labels: Record<SiteLocale, { heading: string; bed: [string, string]; bath: [string, string]; parking: [string, string]; construction: string; land: string }> = {
  es: { heading: "Características", bed: ["Recámara", "Recámaras"], bath: ["Baño", "Baños"], parking: ["Estacionamiento", "Estacionamientos"], construction: "Construcción", land: "Terreno" },
  en: { heading: "Property features", bed: ["Bedroom", "Bedrooms"], bath: ["Bathroom", "Bathrooms"], parking: ["Parking space", "Parking spaces"], construction: "Built area", land: "Land area" },
  pt: {
    "heading": "Características do imóvel",
    "bed": [
      "Quarto",
      "Quartos"
    ],
    "bath": [
      "Banheiro",
      "Banheiros"
    ],
    "parking": [
      "Vaga de garagem",
      "Vagas de garagem"
    ],
    "construction": "Área construída",
    "land": "Área do terreno"
  },
  ru: {
    "heading": "Характеристики объекта",
    "bed": [
      "Спальня",
      "Спальни"
    ],
    "bath": [
      "Санузел",
      "Санузлы"
    ],
    "parking": [
      "Парковочное место",
      "Парковочные места"
    ],
    "construction": "Площадь постройки",
    "land": "Площадь участка"
  },
  fr: { heading: "Caractéristiques", bed: ["Chambre", "Chambres"], bath: ["Salle de bain", "Salles de bain"], parking: ["Stationnement", "Stationnements"], construction: "Construction", land: "Terrain" },
  it: { heading: "Caratteristiche", bed: ["Camera", "Camere"], bath: ["Bagno", "Bagni"], parking: ["Posto auto", "Posti auto"], construction: "Superficie costruita", land: "Terreno" },
  de: { heading: "Eigenschaften", bed: ["Schlafzimmer", "Schlafzimmer"], bath: ["Badezimmer", "Badezimmer"], parking: ["Stellplatz", "Stellplätze"], construction: "Wohnfläche", land: "Grundstück" },
};

export function PropertyFeatures({ property, locale = "es", variant = "detail" }: { property: FeatureData; locale?: SiteLocale; variant?: "card" | "detail" }) {
  const copy = labels[locale];
  const features: { key: keyof FeatureData; icon: PropertyIconName; label: string; area?: boolean }[] = [
    { key: "Bedrooms", icon: "bed", label: copy.bed[property.Bedrooms === 1 ? 0 : 1] },
    { key: "Bathrooms", icon: "bath", label: copy.bath[property.Bathrooms === 1 ? 0 : 1] },
    { key: "Construccion_area", icon: "construction", label: copy.construction, area: true },
    { key: "Land_area", icon: "land", label: copy.land, area: true },
    { key: "Parking_spaces", icon: "parking", label: copy.parking[property.Parking_spaces === 1 ? 0 : 1] },
  ];
  const available = features.filter(feature => Number.isFinite(property[feature.key]) && Number(property[feature.key]) > 0);
  if (!available.length) return null;
  const format = new Intl.NumberFormat(localeNumberFormatMap[locale], { maximumFractionDigits: 2 });

  return (
    <ul className={variant === "card" ? styles.cardFeatures : styles.features} aria-label={copy.heading}>
      {available.map(feature => (
        <li key={feature.key} data-feature={feature.key}>
          <span className={styles.featureIcon}><PropertyIcon name={feature.icon} /></span>
          <span className={styles.featureText}>
            <strong>{format.format(Number(property[feature.key]))}{feature.area && <small> m²</small>}</strong>
            <span>{feature.label}</span>
          </span>
        </li>
      ))}
    </ul>
  );
}

function amenityIcon(value: string): PropertyIconName {
  const text = value.normalize("NFD").replace(/\p{Diacritic}/gu, "").toLowerCase();
  if (/jardin|garden|patio/.test(text)) return "garden";
  if (/vigilancia|seguridad|porton|herreria|security/.test(text)) return "security";
  if (/estacionamiento|parking/.test(text)) return "parking";
  if (/cisterna|agua/.test(text)) return "water";
  if (/juegos|playground/.test(text)) return "play";
  if (/lavado|laundry/.test(text)) return "laundry";
  if (/bodega|storage/.test(text)) return "storage";
  if (/oficina|consultorio|recepcion/.test(text)) return "office";
  return "check";
}

export function PropertyAmenities({ amenities }: { amenities: string[] }) {
  return (
    <ul className={styles.amenities}>
      {amenities.map((amenity, index) => (
        <li key={amenity + index}><span><PropertyIcon name={amenityIcon(amenity)} /></span>{amenity}</li>
      ))}
    </ul>
  );
}

export function propertyLocation(parts: (string | undefined)[]) {
  return [...new Set(parts.filter(Boolean))].join(", ");
}
