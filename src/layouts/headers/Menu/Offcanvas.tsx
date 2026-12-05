"use client";
import Image from "next/image";
import Link from "next/link";
import { SiteLocale } from "@/types/siteLocale";
import { pagePaths, cataloguePath } from "@/lib/seo/routes";
const copy = {
  es: { title: "LC Inmobiliaria", properties: "Ver propiedades", about: "Quiénes somos", contact: "Contacto", close: "Cerrar menú" },
  en: { title: "LC Inmobiliaria", properties: "View properties", about: "About us", contact: "Contact", close: "Close menu" },
  pt: {
    "title": "LC Inmobiliaria",
    "properties": "Ver imóveis",
    "about": "Sobre nós",
    "contact": "Contato",
    "close": "Fechar menu"
  },
  ru: {
    "title": "LC Inmobiliaria",
    "properties": "Смотреть недвижимость",
    "about": "О нас",
    "contact": "Контакты",
    "close": "Закрыть меню"
  },
  fr: { title: "LC Inmobiliaria", properties: "Voir les biens", about: "Qui sommes-nous", contact: "Contact", close: "Fermer le menu" },
  it: { title: "LC Inmobiliaria", properties: "Vedi gli immobili", about: "Chi siamo", contact: "Contatti", close: "Chiudi menu" },
  de: { title: "LC Inmobiliaria", properties: "Immobilien ansehen", about: "Über uns", contact: "Kontakt", close: "Menü schließen" },
};
export default function Offcanvas({ offCanvas, setOffCanvas, locale = "es" }: { offCanvas: boolean; setOffCanvas: (value: boolean) => void; locale?: SiteLocale }) {
  const labels = copy[locale];
  return <>
    <div className={"offcanvas offcanvas-end sidebar-nav " + (offCanvas ? "show" : "")} id="sideNav" aria-hidden={!offCanvas}>
      <div className="offcanvas-header">
        <Link href={pagePaths.home[locale]}><Image src="/logo/lc-inmobiliaria.webp" alt={labels.title} width={160} height={114} sizes="160px" /></Link>
        <button onClick={() => setOffCanvas(false)} type="button" className="btn-close" aria-label={labels.close} />
      </div>
      <div className="wrapper mt-60">
        <h2 className="fs-24">{labels.title}</h2>
        <nav className="d-flex flex-column gap-4 my-4">
          <Link href={cataloguePath(locale)} onClick={() => setOffCanvas(false)}>{labels.properties}</Link>
          <Link href={pagePaths.about[locale]} onClick={() => setOffCanvas(false)}>{labels.about}</Link>
          <Link href={pagePaths.contact[locale]} onClick={() => setOffCanvas(false)}>{labels.contact}</Link>
        </nav>
        <p><a href="tel:+525541901756">+52 55 4190 1756</a></p>
        <p><a href="mailto:arceml64@hotmail.com">arceml64@hotmail.com</a></p>
        <a href="https://www.facebook.com/lcinmobiliaria.mx" target="_blank" rel="noopener noreferrer">Facebook</a>
      </div>
    </div>
    {offCanvas && <div onClick={() => setOffCanvas(false)} className="offcanvas-backdrop fade show" />}
  </>;
}
