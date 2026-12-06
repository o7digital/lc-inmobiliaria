"use client"
import { CmsText } from "@/components/studio/SiteContent";
import Image from "next/image"
import Link from "next/link"
import { useEffect, useState } from "react"
import { readCookieConsent, saveCookieConsent } from "@/lib/cookie-consent";
import { SiteLocale, getLocalePrefix } from "@/types/siteLocale";
import FooterKeywords from "./FooterKeywords";

type FooterThreeProps = {
   locale?: SiteLocale;
};

const FooterThree = ({ locale = "es" }: FooterThreeProps) => {
   const [showCookies, setShowCookies] = useState(false);
   useEffect(() => {
      setShowCookies(readCookieConsent() === null);
   }, []);
   const rememberCookies = (choice: "accepted" | "rejected") => {
      saveCookieConsent(choice);
      setShowCookies(false);
   };

   const localePrefix = getLocalePrefix(locale);
   const homeHref = localePrefix || "/";
   const propertiesHref = locale === "es" ? "/propiedades" : `${localePrefix}/properties`;
   const servicesHref = locale === "es" ? "/servicios" : `${localePrefix}/services`;
   const consultingHref = locale === "es" ? "/consultoria" : `${localePrefix}/consulting`;
   const aboutHref = locale === "es" ? "/quienes-somos" : `${localePrefix}/about-us`;
   const cookiesHref = locale === "es" ? "/cookies" : `${localePrefix}/cookies-policy`;

   const cookieTitleMap: Record<SiteLocale, string> = {
      es: "Uso de Cookies",
      en: "Cookie Usage",
      pt: "Uso de cookies",
      ru: "Использование файлов cookie",
      fr: "Utilisation des Cookies",
      it: "Uso dei Cookie",
      de: "Cookie-Nutzung",
   };

   const cookiePolicyLabelMap: Record<SiteLocale, string> = {
      es: "Política de Cookies",
      en: "Cookies Policy",
      pt: "Política de cookies",
      ru: "Политика использования cookie",
      fr: "Politique de Cookies",
      it: "Politica dei Cookie",
      de: "Cookie-Richtlinie",
   };

   const rejectLabelMap: Record<SiteLocale, string> = {
      es: "✕ Rechazar",
      en: "✕ Reject",
      pt: "✕ Recusar",
      ru: "✕ Отклонить",
      fr: "✕ Refuser",
      it: "✕ Rifiuta",
      de: "✕ Ablehnen",
   };

   const acceptLabelMap: Record<SiteLocale, string> = {
      es: "✓ Aceptar Todo",
      en: "✓ Accept All",
      pt: "✓ Aceitar todos",
      ru: "✓ Принять все",
      fr: "✓ Tout Accepter",
      it: "✓ Accetta Tutto",
      de: "✓ Alle Akzeptieren",
   };

   const copyrightMap: Record<SiteLocale, string> = {
      es: "Copyright ©2025 LC INMOBILIARIA. Todos los derechos reservados.",
      en: "Copyright ©2025 LC INMOBILIARIA. All rights reserved.",
      pt: "Copyright ©2025 LC INMOBILIARIA. Todos os direitos reservados.",
      ru: "Copyright ©2025 LC INMOBILIARIA. Все права защищены.",
      fr: "Copyright ©2025 LC INMOBILIARIA. Tous droits reserves.",
      it: "Copyright ©2025 LC INMOBILIARIA. Tutti i diritti riservati.",
      de: "Copyright ©2025 LC INMOBILIARIA. Alle Rechte vorbehalten.",
   };

   const cookieDescription = {
      es: "Puedes aceptar o rechazar las cookies opcionales de análisis y personalización. Consulta nuestra",
      en: "You can accept or reject optional analytics and personalization cookies. See our",
      pt: "Você pode aceitar ou recusar os cookies opcionais de análise e personalização. Consulte nossa",
      ru: "Вы можете принять или отклонить необязательные файлы cookie для аналитики и персонализации. Подробнее:",
      fr: "Vous pouvez accepter ou refuser les cookies facultatifs d’analyse et de personnalisation. Consultez notre",
      it: "Puoi accettare o rifiutare i cookie facoltativi di analisi e personalizzazione. Consulta la nostra",
      de: "Sie können optionale Analyse- und Personalisierungs-Cookies akzeptieren oder ablehnen. Lesen Sie unsere",
   }[locale];

   const renderFooterCopy = () => {
      if (locale === "pt" || locale === "ru") {
         const copy = {
            pt: { description: "A LC Inmobiliaria é uma agência imobiliária na Cidade do México especializada na venda e no aluguel de imóveis residenciais e de alto padrão.", properties: "Imóveis à venda e para alugar", services: "Serviços imobiliários", consulting: "Consultoria para investidores", about: "Sobre nós" },
            ru: { description: "LC Inmobiliaria — агентство недвижимости в Мехико, специализирующееся на продаже и аренде жилой и элитной недвижимости.", properties: "Продажа и аренда недвижимости", services: "Услуги агентства", consulting: "Консультации для инвесторов", about: "О нас" },
         }[locale];
         return <div className="mt-3" style={{ fontSize: "12px", lineHeight: 1.6, color: "#666" }}>
            <p>{copy.description}</p>
            <nav className="d-flex flex-wrap gap-3">
               <Link href={propertiesHref}>{copy.properties}</Link>
               <Link href={servicesHref}>{copy.services}</Link>
               <Link href={consultingHref}>{copy.consulting}</Link>
               <Link href={aboutHref}>{copy.about}</Link>
            </nav>
         </div>;
      }
      if (locale === "es") {
         return (
            <>
               <div className="mt-3" style={{ fontSize: "12px", lineHeight: 1.6, color: "#666" }}>
                  LC Inmobiliaria es una <strong>agencia inmobiliaria en CDMX</strong> especializada en{" "}
                  <strong>venta y renta de propiedades</strong> residenciales y de lujo en CDMX y Estado de Mexico.
                  Consulta nuestras{" "}
                  <Link href={propertiesHref} className="text-decoration-underline">
                     propiedades en venta y renta
                  </Link>{" "}
                  y conoce nuestros{" "}
                  <Link href={servicesHref} className="text-decoration-underline">
                     servicios inmobiliarios
                  </Link>{" "}
                  y{" "}
                  <Link href={consultingHref} className="text-decoration-underline">
                     consultoria para inversionistas
                  </Link>
                  .
               </div>
               <div className="mt-2" style={{ fontSize: "12px", lineHeight: 1.6, color: "#666" }}>
                  Te ayudamos a encontrar las mejores zonas para vivir en CDMX y Estado de Mexico.
                  Conocenos mejor en{" "}
                  <Link href={aboutHref} className="text-decoration-underline">
                     Quienes Somos
                  </Link>
                  .
               </div>
            </>
         );
      }

      if (locale === "fr") {
         return (
            <>
               <div className="mt-3" style={{ fontSize: "12px", lineHeight: 1.6, color: "#666" }}>
                  LC Inmobiliaria est une <strong>agence immobiliere a Mexico</strong> specialisee dans la vente et
                  la location de biens residentiels et haut de gamme. Decouvrez nos{" "}
                  <Link href={propertiesHref} className="text-decoration-underline">
                     proprietes
                  </Link>{" "}
                  ainsi que nos{" "}
                  <Link href={servicesHref} className="text-decoration-underline">
                     services immobiliers
                  </Link>{" "}
                  et notre{" "}
                  <Link href={consultingHref} className="text-decoration-underline">
                     conseil strategique
                  </Link>
                  .
               </div>
               <div className="mt-2" style={{ fontSize: "12px", lineHeight: 1.6, color: "#666" }}>
                  En savoir plus dans la section{" "}
                  <Link href={aboutHref} className="text-decoration-underline">
                     A Propos
                  </Link>
                  .
               </div>
            </>
         );
      }

      if (locale === "it") {
         return (
            <>
               <div className="mt-3" style={{ fontSize: "12px", lineHeight: 1.6, color: "#666" }}>
                  LC Inmobiliaria e una <strong>agenzia immobiliare a Citta del Messico</strong> specializzata nella
                  compravendita e locazione di immobili residenziali e di lusso. Scopri le nostre{" "}
                  <Link href={propertiesHref} className="text-decoration-underline">
                     proprieta
                  </Link>{" "}
                  e i nostri{" "}
                  <Link href={servicesHref} className="text-decoration-underline">
                     servizi immobiliari
                  </Link>{" "}
                  con consulenza{" "}
                  <Link href={consultingHref} className="text-decoration-underline">
                     strategica per investitori
                  </Link>
                  .
               </div>
               <div className="mt-2" style={{ fontSize: "12px", lineHeight: 1.6, color: "#666" }}>
                  Maggiori informazioni nella sezione{" "}
                  <Link href={aboutHref} className="text-decoration-underline">
                     Chi Siamo
                  </Link>
                  .
               </div>
            </>
         );
      }

      if (locale === "de") {
         return (
            <>
               <div className="mt-3" style={{ fontSize: "12px", lineHeight: 1.6, color: "#666" }}>
                  LC Inmobiliaria ist eine <strong>Immobilienagentur in Mexiko-Stadt</strong> mit Fokus auf Verkauf
                  und Vermietung von Wohn- und Luxusimmobilien. Entdecken Sie unsere{" "}
                  <Link href={propertiesHref} className="text-decoration-underline">
                     Immobilien
                  </Link>{" "}
                  sowie unsere{" "}
                  <Link href={servicesHref} className="text-decoration-underline">
                     Immobilienservices
                  </Link>{" "}
                  und{" "}
                  <Link href={consultingHref} className="text-decoration-underline">
                     strategische Beratung
                  </Link>
                  .
               </div>
               <div className="mt-2" style={{ fontSize: "12px", lineHeight: 1.6, color: "#666" }}>
                  Mehr uber uns unter{" "}
                  <Link href={aboutHref} className="text-decoration-underline">
                     Uber Uns
                  </Link>
                  .
               </div>
            </>
         );
      }

      return (
         <>
            <div className="mt-3" style={{ fontSize: "12px", lineHeight: 1.6, color: "#666" }}>
               LC Inmobiliaria is a <strong>real estate agency in Mexico City</strong> specialized in residential and
               luxury properties. Explore our{" "}
               <Link href={propertiesHref} className="text-decoration-underline">
                  properties for sale and rent
               </Link>{" "}
               and discover our{" "}
               <Link href={servicesHref} className="text-decoration-underline">
                  real estate services
               </Link>{" "}
               and{" "}
               <Link href={consultingHref} className="text-decoration-underline">
                  strategic consulting
               </Link>
               .
            </div>
            <div className="mt-2" style={{ fontSize: "12px", lineHeight: 1.6, color: "#666" }}>
               Learn more in{" "}
               <Link href={aboutHref} className="text-decoration-underline">
                  About Us
               </Link>
               .
            </div>
         </>
      );
   };

   return (
      <>
         <footer className="footer-three">
            <div className="container container-large">
               <div className="bg-wrapper position-relative z-1">
                  <div className="row">
                     <div className="col-lg-12 mb-40 lg-mb-60">
                        <div className="footer-intro pe-xxl-5 pe-xl-3">
                           <div className="logo mb-20">
                              <Link href={homeHref}>
                                 <Image src="/logo/lc-inmobiliaria.webp" alt="LC Inmobiliaria" width={640} height={458} sizes="160px" style={{ width: 160, height: "auto" }} />
                              </Link>
                           </div>
                           <ul className="style-none d-flex align-items-center social-icon">
                              <li>
                                 <Link href="https://www.facebook.com/share/194twPujV3/?mibextid=wwXIfr" target="_blank">
                                    <i className="fa-brands fa-facebook-f"></i>
                                 </Link>
                              </li>
                              <li>
                                 <Link href="https://www.instagram.com/lcinmobiliaria.mx?igsh=MW82MG5qc29jaHNmOA==" target="_blank">
                                    <i className="fa-brands fa-instagram"></i>
                                 </Link>
                              </li>
                           </ul>
                        </div>
                     </div>
                  </div>
               </div>

               <div className="bottom-footer">
                  <p className="m0 text-center" style={{ fontSize: "14px" }}><CmsText contentKey={"layouts.footers.FooterThree.1"}>
                     {copyrightMap[locale]}
                  </CmsText></p>
                  {renderFooterCopy()}
                  <FooterKeywords locale={locale} />
               </div>
            </div>
         </footer>

         {showCookies && (
            <div
               id="lc-cookie-banner"
               className="position-fixed w-100 bg-dark text-white p-3"
               style={{
                  bottom: 0,
                  left: 0,
                  zIndex: 10000,
               }}
            >
               <div className="container">
                  <div className="row align-items-center">
                     <div className="col-md-8">
                        <div className="d-flex align-items-center">
                           <span className="me-2" style={{ fontSize: "18px" }}>🍪</span>
                           <div>
                              <strong style={{ fontSize: "16px" }}>
                                 {cookieTitleMap[locale]}
                              </strong>
                              <p className="mb-0" style={{ fontSize: "14px" }}>
                                 {cookieDescription}{" "}
                                 <Link href={cookiesHref} className="text-decoration-underline text-warning">
                                    {cookiePolicyLabelMap[locale]}
                                 </Link>
                                 .
                              </p>
                           </div>
                        </div>
                     </div>
                     <div className="col-md-4 text-end">
                        <div className="d-flex gap-2 justify-content-end">
                           <button
                              onClick={() => rememberCookies("rejected")}
                              className="btn btn-outline-light btn-sm"
                              style={{ fontSize: "12px" }}
                           >
                              {rejectLabelMap[locale]}
                           </button>
                           <button
                              onClick={() => rememberCookies("accepted")}
                              className="btn btn-warning btn-sm text-dark"
                              style={{ fontSize: "12px" }}
                           >
                              {acceptLabelMap[locale]}
                           </button>
                        </div>
                     </div>
                  </div>
               </div>
            </div>
         )}
      </>
   )
}

export default FooterThree
