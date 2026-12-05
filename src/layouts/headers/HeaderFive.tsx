"use client"
import NavMenu, { navigationLabels } from "./Menu/NavMenu"
import Link from "next/link"
import Image from "next/image"
import UseSticky from "@/hooks/UseSticky"
import LoginModal from "@/modals/LoginModal"
import { SiteLocale, getLocalePrefix } from "@/types/siteLocale";

const HeaderFive = ({ style, locale = "es" }: { style?: boolean; locale?: SiteLocale }) => {
   const { sticky } = UseSticky();
   const homeHref = getLocalePrefix(locale) || "/";
   const loginLabelMap: Record<SiteLocale, string> = {
      es: "Iniciar sesión",
      en: "Login",
      pt: "Entrar",
      ru: "Войти",
      fr: "Connexion",
      it: "Accesso",
      de: "Anmelden",
   };
   const loginLabel = loginLabelMap[locale] || "Login";

   return (
      <>
         <header className={`theme-main-menu menu-overlay menu-style-seven white-vr sticky-menu ${sticky ? "fixed" : ""}`}>
            <div className="inner-content gap-one">
               <div className="top-header position-relative">
                  <div className="d-flex align-items-center justify-content-between">
                     {/* LOGO */}
                     <div className="logo order-lg-0">
                        <Link href={homeHref} className="d-flex align-items-center">
                           <Image
                              src="/logo/lc-inmobiliaria.webp"
                              alt="LC Inmobiliaria"
                              width={140}
                              height={100}
                              priority
                           />
                        </Link>
                     </div>

                     {/* BOTONES DERECHA */}
                     <div className="right-widget ms-auto ms-lg-0 me-3 me-lg-0 order-lg-3">
                        <ul className="d-flex align-items-center style-none">
                           <li>
                              <Link href="#" data-bs-toggle="modal" data-bs-target="#loginModal" className="btn-one">
                                 <i className="fa-regular fa-lock"></i> <span>{loginLabel}</span>
                              </Link>
                           </li>
                        </ul>
                     </div>

                     {/* MENÚ */}
                     <nav className="navbar navbar-expand-lg p0 order-lg-2">
                        <button className="navbar-toggler d-block d-lg-none" type="button" data-bs-toggle="collapse"
                           data-bs-target="#navbarNav" aria-controls="navbarNav" aria-expanded="false"
                           aria-label={navigationLabels[locale].menu}>
                           <span></span>
                        </button>
                        <div className="collapse navbar-collapse" id="navbarNav">
                           <NavMenu locale={locale} />
                        </div>
                     </nav>
                  </div>
               </div>
            </div>
         </header>
         <LoginModal />
      </>
   )
}

export default HeaderFive
