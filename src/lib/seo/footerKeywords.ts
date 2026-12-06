import type { SiteLocale } from "@/types/siteLocale";

type FooterKeywordsCopy = {
  label: string;
  local: readonly string[];
  regions: readonly string[];
  services: readonly string[];
};

export const footerKeywords: Record<SiteLocale, FooterKeywordsCopy> = {
  es: {
    label: "Servicios y zonas inmobiliarias",
    local: ["Inmobiliaria en Naucalpan", "Casas en venta en Naucalpan", "Casas en venta en Jardines de San Mateo", "Casas de una planta en San Mateo", "Casas con jardín en Naucalpan", "Casas en venta en Rincón de Echegaray"],
    regions: ["Oficinas en venta en Miguel Hidalgo, CDMX", "Terrenos en venta en Loma de Valle Escondido", "Casas en renta en Aguascalientes", "Bodegas en renta en San Pedro de los Pinos, CDMX", "Casas en venta en Cuautitlán"],
    services: ["Venta y renta de inmuebles", "Asesoría inmobiliaria en Naucalpan", "Consultoría inmobiliaria", "Bienes raíces en el Estado de México"],
  },
  en: {
    label: "Real estate services and areas",
    local: ["Real estate agency in Naucalpan", "Houses for sale in Naucalpan", "Houses for sale in Jardines de San Mateo", "Single-storey houses in San Mateo", "Houses with gardens in Naucalpan", "Houses for sale in Rincón de Echegaray"],
    regions: ["Offices for sale in Miguel Hidalgo, Mexico City", "Land for sale in Loma de Valle Escondido", "Houses for rent in Aguascalientes", "Warehouses for rent in San Pedro de los Pinos, Mexico City", "Houses for sale in Cuautitlán"],
    services: ["Property sales and rentals", "Real estate advice in Naucalpan", "Real estate consulting", "Real estate in the State of Mexico"],
  },
  fr: {
    label: "Services et secteurs immobiliers",
    local: ["Agence immobilière à Naucalpan", "Maisons à vendre à Naucalpan", "Maisons à vendre à Jardines de San Mateo", "Maisons de plain-pied à San Mateo", "Maisons avec jardin à Naucalpan", "Maisons à vendre à Rincón de Echegaray"],
    regions: ["Bureaux à vendre à Miguel Hidalgo, Mexico", "Terrains à vendre à Loma de Valle Escondido", "Maisons à louer à Aguascalientes", "Entrepôts à louer à San Pedro de los Pinos, Mexico", "Maisons à vendre à Cuautitlán"],
    services: ["Vente et location de biens immobiliers", "Conseil immobilier à Naucalpan", "Conseil en investissement immobilier", "Immobilier dans l’État de Mexico"],
  },
  it: {
    label: "Servizi e zone immobiliari",
    local: ["Agenzia immobiliare a Naucalpan", "Case in vendita a Naucalpan", "Case in vendita a Jardines de San Mateo", "Case a un solo piano a San Mateo", "Case con giardino a Naucalpan", "Case in vendita a Rincón de Echegaray"],
    regions: ["Uffici in vendita a Miguel Hidalgo, Città del Messico", "Terreni in vendita a Loma de Valle Escondido", "Case in affitto ad Aguascalientes", "Magazzini in affitto a San Pedro de los Pinos, Città del Messico", "Case in vendita a Cuautitlán"],
    services: ["Vendita e affitto di immobili", "Consulenza immobiliare a Naucalpan", "Consulenza immobiliare", "Immobili nello Stato del Messico"],
  },
  de: {
    label: "Immobiliendienstleistungen und Regionen",
    local: ["Immobilienagentur in Naucalpan", "Häuser zum Kauf in Naucalpan", "Häuser zum Kauf in Jardines de San Mateo", "Eingeschossige Häuser in San Mateo", "Häuser mit Garten in Naucalpan", "Häuser zum Kauf in Rincón de Echegaray"],
    regions: ["Büros zum Kauf in Miguel Hidalgo, Mexiko-Stadt", "Grundstücke zum Kauf in Loma de Valle Escondido", "Häuser zur Miete in Aguascalientes", "Lagerhallen zur Miete in San Pedro de los Pinos, Mexiko-Stadt", "Häuser zum Kauf in Cuautitlán"],
    services: ["Verkauf und Vermietung von Immobilien", "Immobilienberatung in Naucalpan", "Beratung zu Immobilieninvestitionen", "Immobilien im Bundesstaat México"],
  },
  pt: {
    label: "Serviços e regiões imobiliárias",
    local: ["Imobiliária em Naucalpan", "Casas à venda em Naucalpan", "Casas à venda em Jardines de San Mateo", "Casas térreas em San Mateo", "Casas com jardim em Naucalpan", "Casas à venda em Rincón de Echegaray"],
    regions: ["Escritórios à venda em Miguel Hidalgo, Cidade do México", "Terrenos à venda em Loma de Valle Escondido", "Casas para alugar em Aguascalientes", "Galpões para alugar em San Pedro de los Pinos, Cidade do México", "Casas à venda em Cuautitlán"],
    services: ["Venda e aluguel de imóveis", "Assessoria imobiliária em Naucalpan", "Consultoria imobiliária", "Imóveis no Estado do México"],
  },
  ru: {
    label: "Недвижимость: районы и услуги",
    local: ["Агентство недвижимости в Naucalpan", "Дома на продажу в Naucalpan", "Дома на продажу в Jardines de San Mateo", "Одноэтажные дома в San Mateo", "Дома с садом в Naucalpan", "Дома на продажу в Rincón de Echegaray"],
    regions: ["Офисы на продажу в Miguel Hidalgo, Мехико", "Земельные участки на продажу в Loma de Valle Escondido", "Дома в аренду в Aguascalientes", "Склады в аренду в San Pedro de los Pinos, Мехико", "Дома на продажу в Cuautitlán"],
    services: ["Продажа и аренда недвижимости", "Консультации по недвижимости в Naucalpan", "Консультации по инвестициям в недвижимость", "Недвижимость в штате Мехико"],
  },
};
