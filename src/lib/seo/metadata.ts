import type { Metadata } from "next";
import { SiteLocale } from "@/types/siteLocale";
import { absoluteUrl, languageAlternates, pagePaths, PageKey, SITE_NAME } from "./routes";

const copy: Record<SiteLocale, Record<PageKey, [string, string]>> = {
  es: {
    home: ["Agencia inmobiliaria en México", "Encuentra casas, terrenos, oficinas y bodegas en venta o renta. LC Inmobiliaria te acompaña con asesoría personalizada en México."],
    properties: ["Propiedades en venta y renta en México", "Consulta casas, terrenos, oficinas y bodegas de LC Inmobiliaria. Fotos, precios y características de cada propiedad en venta o renta."],
    about: ["Quiénes somos y nuestra experiencia inmobiliaria", "Conoce a LC Inmobiliaria y a Lourdes Cázares. Más de 20 años de experiencia en bienes raíces y acompañamiento personalizado en México."],
    services: ["Servicios de venta, renta y asesoría inmobiliaria", "Venta y renta de inmuebles, asesoría y acompañamiento en cada etapa de tu operación inmobiliaria. Conoce los servicios de LC Inmobiliaria."],
    consulting: ["Consultoría inmobiliaria para inversionistas", "Análisis de mercado, evaluación de terrenos y proyectos, y asesoría para tu inversión inmobiliaria. Conoce la consultoría de LC Inmobiliaria."],
    contact: ["Contacto y citas para visitar propiedades", "Agenda una visita o consulta sobre una propiedad. Contacta a LC Inmobiliaria por teléfono, correo o WhatsApp: +52 55 4190 1756."],
    privacy: ["Aviso de privacidad", "Consulta el aviso de privacidad de LC Inmobiliaria y cómo se tratan los datos que compartes al consultar nuestros servicios inmobiliarios."],
    cookies: ["Política de cookies", "Conoce el uso de cookies en el sitio de LC Inmobiliaria y las opciones disponibles para gestionar tus preferencias."],
  },
  en: {
    home: ["Real estate agency in Mexico", "Find houses, land, offices and warehouses for sale or rent. LC Inmobiliaria provides personal real estate advice and support in Mexico."],
    properties: ["Properties for sale and rent in Mexico", "Explore houses, land, offices and warehouses from LC Inmobiliaria, with photos, prices and details for every property for sale or rent."],
    about: ["About our real estate agency", "Meet LC Inmobiliaria and Lourdes Cázares, with over 20 years of real estate experience and personal support for clients in Mexico."],
    services: ["Real estate sales, rentals and advisory services", "Discover LC Inmobiliaria’s residential and commercial property services, from finding a property to completing your transaction."],
    consulting: ["Real estate investment consulting", "Market analysis, land and project evaluation, and real estate investment advice. Discover consulting services from LC Inmobiliaria."],
    contact: ["Contact us and arrange a property viewing", "Arrange a viewing or ask about a property. Contact LC Inmobiliaria by phone, email or WhatsApp: +52 55 4190 1756."],
    privacy: ["Privacy policy", "Read how LC Inmobiliaria handles the personal information you share when enquiring about our real estate services."],
    cookies: ["Cookie policy", "Learn how cookies are used on the LC Inmobiliaria website and how to manage your preferences."],
  },
  pt: {
    "home": [
      "Agência imobiliária no México",
      "Encontre casas, terrenos, escritórios e galpões à venda ou para alugar no México, com a assessoria personalizada da LC Inmobiliaria."
    ],
    "properties": [
      "Imóveis à venda e para alugar no México",
      "Conheça os imóveis da LC Inmobiliaria no México: casas, terrenos, escritórios e galpões, com fotos, preços e características."
    ],
    "about": [
      "Sobre nossa agência imobiliária",
      "Conheça a LC Inmobiliaria e Lourdes Cázares, com mais de 20 anos de experiência no mercado imobiliário mexicano."
    ],
    "services": [
      "Serviços de venda, aluguel e assessoria imobiliária",
      "Venda, aluguel e acompanhamento de negociações imobiliárias no México. Conheça os serviços da LC Inmobiliaria."
    ],
    "consulting": [
      "Consultoria em investimentos imobiliários",
      "Análise de mercado, avaliação de terrenos e projetos e orientação para investimentos imobiliários no México com a LC Inmobiliaria."
    ],
    "contact": [
      "Contato e visitas aos imóveis",
      "Agende uma visita ou fale com a LC Inmobiliaria por telefone, e-mail ou WhatsApp: +52 55 4190 1756."
    ],
    "privacy": [
      "Política de privacidade",
      "Saiba como a LC Inmobiliaria trata os dados pessoais compartilhados ao solicitar informações sobre seus serviços imobiliários."
    ],
    "cookies": [
      "Política de cookies e preferências",
      "Saiba como os cookies são utilizados no site da LC Inmobiliaria e como gerenciar suas preferências."
    ]
  },
  ru: {
    "home": [
      "Агентство недвижимости в Мексике",
      "Дома, участки, офисы и склады на продажу и в аренду в Мексике. Индивидуальное сопровождение от LC Inmobiliaria."
    ],
    "properties": [
      "Недвижимость на продажу и в аренду в Мексике",
      "Недвижимость LC Inmobiliaria в Мексике: дома, участки, офисы и склады с фотографиями, ценами и характеристиками."
    ],
    "about": [
      "О нашем агентстве недвижимости",
      "Познакомьтесь с LC Inmobiliaria и Лурдес Касарес: более 20 лет опыта работы с недвижимостью в Мексике."
    ],
    "services": [
      "Продажа, аренда и сопровождение сделок",
      "Продажа и аренда жилой и коммерческой недвижимости в Мексике. Индивидуальное сопровождение от LC Inmobiliaria."
    ],
    "consulting": [
      "Консультации по инвестициям в недвижимость",
      "Анализ рынка, оценка участков и проектов, консультации по инвестициям в недвижимость Мексики от LC Inmobiliaria."
    ],
    "contact": [
      "Контакты и запись на просмотр",
      "Запишитесь на просмотр или задайте вопрос LC Inmobiliaria по телефону, электронной почте или WhatsApp: +52 55 4190 1756."
    ],
    "privacy": [
      "Политика конфиденциальности",
      "Узнайте, как LC Inmobiliaria обрабатывает персональные данные, предоставленные при обращении за услугами в сфере недвижимости."
    ],
    "cookies": [
      "Политика использования файлов cookie",
      "Информация об использовании файлов cookie на сайте LC Inmobiliaria и управлении вашими настройками."
    ]
  },
  fr: {
    home: ["Immobilier au Mexique : vente et location", "Découvrez des maisons, terrains, bureaux et entrepôts à vendre ou louer au Mexique, avec les conseils personnalisés de LC Inmobiliaria."],
    properties: ["Biens immobiliers à vendre et à louer au Mexique", "Consultez les biens de LC Inmobiliaria au Mexique : maisons, terrains, bureaux et entrepôts, avec photos, prix et caractéristiques."],
    about: ["Notre agence et notre expérience immobilière", "Découvrez LC Inmobiliaria et Lourdes Cázares, forte de plus de 20 ans d’expérience dans l’immobilier au Mexique."],
    services: ["Services de vente, location et conseil immobilier", "Vente, location et accompagnement immobilier au Mexique. Découvrez les services et le suivi personnalisé de LC Inmobiliaria."],
    consulting: ["Conseil en investissement immobilier", "Analyse de marché, évaluation de terrains et de projets immobiliers au Mexique : découvrez le conseil de LC Inmobiliaria."],
    contact: ["Contact et visites immobilières", "Une question ou une visite à organiser ? Contactez LC Inmobiliaria par téléphone, courriel ou WhatsApp au +52 55 4190 1756."],
    privacy: ["Politique de confidentialité", "Découvrez comment LC Inmobiliaria traite les données personnelles partagées lors de vos demandes de services immobiliers."],
    cookies: ["Politique relative aux cookies", "Consultez les informations sur les cookies du site LC Inmobiliaria et la gestion de vos préférences."],
  },
  it: {
    home: ["Agenzia immobiliare in Messico", "Scopri case, terreni, uffici e magazzini in vendita o in affitto in Messico, con la consulenza personalizzata di LC Inmobiliaria."],
    properties: ["Immobili in vendita e in affitto in Messico", "Esplora gli immobili di LC Inmobiliaria: case, terreni, uffici e magazzini con foto, prezzi e caratteristiche."],
    about: ["La nostra agenzia immobiliare", "Conosci LC Inmobiliaria e Lourdes Cázares, con oltre 20 anni di esperienza nel settore immobiliare in Messico."],
    services: ["Servizi di vendita, affitto e consulenza immobiliare", "Vendita e affitto di immobili residenziali e commerciali in Messico, con assistenza personalizzata di LC Inmobiliaria."],
    consulting: ["Consulenza per investimenti immobiliari", "Analisi di mercato, valutazione di terreni e progetti e consulenza immobiliare in Messico con LC Inmobiliaria."],
    contact: ["Contatti e visite agli immobili", "Prenota una visita o chiedi informazioni a LC Inmobiliaria via telefono, email o WhatsApp: +52 55 4190 1756."],
    privacy: ["Informativa sulla privacy", "Scopri come LC Inmobiliaria tratta i dati personali condivisi per richiedere informazioni sui servizi immobiliari."],
    cookies: ["Informativa sui cookie", "Informazioni sull’uso dei cookie nel sito di LC Inmobiliaria e sulla gestione delle preferenze."],
  },
  de: {
    home: ["Häuser, Grundstücke und Büros in Mexiko", "Entdecken Sie Häuser, Grundstücke, Büros und Lagerhallen zum Kauf oder zur Miete in Mexiko, mit persönlicher Beratung von LC Inmobiliaria."],
    properties: ["Immobilien kaufen und mieten in Mexiko", "Entdecken Sie Immobilien von LC Inmobiliaria in Mexiko mit Fotos, Preisen und Angaben zu Häusern, Grundstücken, Büros und Lagerhallen."],
    about: ["Über unsere Immobilienagentur", "Lernen Sie LC Inmobiliaria und Lourdes Cázares kennen, mit über 20 Jahren Erfahrung auf dem Immobilienmarkt in Mexiko."],
    services: ["Immobilienverkauf, Vermietung und Beratung", "Verkauf, Vermietung und persönliche Begleitung bei Immobiliengeschäften in Mexiko. Entdecken Sie die Leistungen von LC Inmobiliaria."],
    consulting: ["Beratung für Immobilieninvestitionen", "Marktanalysen, Grundstücks- und Projektbewertungen und Beratung für Immobilieninvestitionen in Mexiko mit LC Inmobiliaria."],
    contact: ["Kontakt und Immobilienbesichtigungen", "Vereinbaren Sie eine Besichtigung oder kontaktieren Sie LC Inmobiliaria per Telefon, E-Mail oder WhatsApp: +52 55 4190 1756."],
    privacy: ["Datenschutzerklärung", "Erfahren Sie, wie LC Inmobiliaria personenbezogene Daten aus Anfragen zu unseren Immobiliendienstleistungen verarbeitet."],
    cookies: ["Cookie-Richtlinie", "Informationen zur Verwendung von Cookies auf der Website von LC Inmobiliaria und zur Verwaltung Ihrer Einstellungen."],
  },
};

export function pageMetadata(page: PageKey, locale: SiteLocale = "es"): Metadata {
  const [heading, description] = copy[locale][page];
  const title = heading + " | " + SITE_NAME;
  const url = absoluteUrl(pagePaths[page][locale]);
  return {
    title: { absolute: title }, description,
    alternates: { canonical: url, languages: languageAlternates(page) },
    openGraph: { type: "website", title, description, url, siteName: SITE_NAME, locale: { es: "es_MX", en: "en_US",
    pt: "pt_BR",
    ru: "ru_RU", fr: "fr_FR", it: "it_IT", de: "de_DE" }[locale], images: [{ url: absoluteUrl("/og/lc-inmobiliaria.jpg"), width: 1200, height: 630, alt: SITE_NAME }] },
    twitter: { card: "summary_large_image", title, description, images: [absoluteUrl("/og/lc-inmobiliaria.jpg")] },
  };
}
