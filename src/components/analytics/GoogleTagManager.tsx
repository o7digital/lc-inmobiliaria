"use client";
import Script from "next/script";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { COOKIE_CONSENT_EVENT, COOKIE_CONSENT_KEY, readCookieConsent } from "@/lib/cookie-consent";
import { isPublicPage } from "@/lib/seo/routes";

const bootstrap = `
window.dataLayer = window.dataLayer || [];
window.gtag = window.gtag || function(){window.dataLayer.push(arguments);};
window.gtag('js', new Date());
(function(w,d,s,l,i){
  if(d.getElementById('lc-gtm-container')) return;
  w[l]=w[l]||[];
  w[l].push({'gtm.start':new Date().getTime(),event:'gtm.js'});
  var j=d.createElement(s),f=d.getElementsByTagName(s)[0];
  j.id='lc-gtm-container';j.async=true;
  j.src='https://www.googletagmanager.com/gtm.js?id='+i;
  f.parentNode.insertBefore(j,f);
})(window,document,'script','dataLayer','GTM-KLPT58B4');
`;

export default function GoogleTagManager() {
  const pathname = usePathname();
  const publicPage = isPublicPage(pathname || "");
  const [enabled, setEnabled] = useState(false);
  useEffect(() => {
    const preview = new URLSearchParams(window.location.search).has("studio-preview");
    const sync = (event?: Event) => {
      const choice = event instanceof CustomEvent ? event.detail : readCookieConsent();
      setEnabled(publicPage && !preview && choice === "accepted");
    };
    const storage = (event: StorageEvent) => {
      if (event.key === COOKIE_CONSENT_KEY || event.key === null) sync();
    };
    sync();
    window.addEventListener(COOKIE_CONSENT_EVENT, sync);
    window.addEventListener("storage", storage);
    return () => {
      window.removeEventListener(COOKIE_CONSENT_EVENT, sync);
      window.removeEventListener("storage", storage);
    };
  }, [publicPage, pathname]);
  return publicPage && enabled ? <Script id="lc-gtm-init" strategy="afterInteractive" dangerouslySetInnerHTML={{ __html: bootstrap }} /> : null;
}
