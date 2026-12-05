"use client";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { SiteLocale, siteLocales, languageNames } from "@/types/siteLocale";
import { languagePath, pagePaths, languageTags } from "@/lib/seo/routes";

export const navigationLabels: Record<SiteLocale, { home: string; properties: string; about: string; services: string; consulting: string; contact: string; language: string; menu: string }> = {
  es: { home: "Inicio", properties: "Propiedades", about: "Quiénes somos", services: "Servicios", consulting: "Consultoría", contact: "Contacto", language: "Idioma", menu: "Abrir menú" },
  en: { home: "Home", properties: "Properties", about: "About us", services: "Services", consulting: "Consulting", contact: "Contact", language: "Language", menu: "Open menu" },
  fr: { home: "Accueil", properties: "Biens", about: "Qui sommes-nous", services: "Services", consulting: "Conseil", contact: "Contact", language: "Langue", menu: "Ouvrir le menu" },
  it: { home: "Home", properties: "Immobili", about: "Chi siamo", services: "Servizi", consulting: "Consulenza", contact: "Contatti", language: "Lingua", menu: "Apri menu" },
  de: { home: "Startseite", properties: "Immobilien", about: "Über uns", services: "Leistungen", consulting: "Beratung", contact: "Kontakt", language: "Sprache", menu: "Menü öffnen" },
  pt: { home: "Início", properties: "Imóveis", about: "Sobre nós", services: "Serviços", consulting: "Consultoria", contact: "Contato", language: "Idioma", menu: "Abrir menu" },
  ru: { home: "Главная", properties: "Недвижимость", about: "О нас", services: "Услуги", consulting: "Консультации", contact: "Контакты", language: "Язык", menu: "Открыть меню" },
};

export default function NavMenu({ locale = "es", onMenuOpenChange }: { locale?: SiteLocale; onMenuOpenChange?: (open: boolean) => void }) {
  const pathname = usePathname() || "/";
  const [open, setOpen] = useState("");
  const [alternates, setAlternates] = useState<{ path: string; links: Record<string, string> }>({ path: "", links: {} });
  const copy = navigationLabels[locale];
  useEffect(() => {
    onMenuOpenChange?.(open !== "");
  }, [open, onMenuOpenChange]);
  useEffect(() => {
    setOpen("");
    const links = Object.fromEntries(Array.from(document.querySelectorAll<HTMLLinkElement>('link[rel="alternate"][hreflang]')).map(link => [link.hreflang, new URL(link.href).pathname]));
    setAlternates({ path: pathname, links });
  }, [pathname]);

  const items = ["home", "properties", "about", "contact"] as const;
  return <ul className="navbar-nav align-items-lg-center" onKeyDown={event => { if (event.key === "Escape") setOpen(""); }}>
    <li className="d-block d-lg-none"><div className="logo"><Link href={pagePaths.home[locale]}><Image src="/logo/lc-inmobiliaria.webp" alt="LC Inmobiliaria" width={160} height={114} sizes="160px" /></Link></div></li>
    {items.map(key => <li key={key} className={"nav-item" + (key === "about" ? " dropdown" : "")}>
      {key === "about" ? <>
        <button type="button" className={"nav-link dropdown-toggle" + (open === "about" ? " show" : "")} aria-expanded={open === "about"} aria-controls="site-about-menu" style={{ background: "transparent", border: 0 }} onClick={() => setOpen(value => value === "about" ? "" : "about")}>{copy.about}</button>
        <ul id="site-about-menu" className={"dropdown-menu" + (open === "about" ? " show" : "")}>
          {(["about", "services", "consulting"] as const).map(page => <li key={page}><Link className="dropdown-item" href={pagePaths[page][locale]} onClick={() => setOpen("")}>{copy[page]}</Link></li>)}
        </ul>
      </> : <Link href={pagePaths[key][locale]} className={"nav-link" + (pathname === pagePaths[key][locale] ? " active" : "")}>{copy[key]}</Link>}
    </li>)}
    <li className="nav-item dropdown">
      <button type="button" className={"nav-link dropdown-toggle" + (open === "language" ? " show" : "")} aria-label={copy.language} aria-expanded={open === "language"} aria-controls="site-language-menu" style={{ background: "transparent", border: 0 }} onClick={() => setOpen(value => value === "language" ? "" : "language")}>{locale.toUpperCase()}</button>
      <ul id="site-language-menu" className={"dropdown-menu" + (open === "language" ? " show" : "")}>
        {siteLocales.map(language => <li key={language}><Link className="dropdown-item" href={(alternates.path === pathname && alternates.links[languageTags[language]]) || languagePath(pathname, language)} hrefLang={languageTags[language]} lang={language} aria-current={language === locale ? "true" : undefined} onClick={() => setOpen("")}>{languageNames[language]}</Link></li>)}
      </ul>
    </li>
  </ul>;
}
