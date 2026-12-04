import { Suspense } from "react";
import ListingDetailsFiveArea from "./ListingDetailsFiveArea"
import { SiteLocale } from "@/types/siteLocale";

const ListingDetailsFour = ({ locale = "es" }: { locale?: SiteLocale }) => {
   return (
      <>
         <Suspense fallback={<p>Cargando propiedad…</p>}><ListingDetailsFiveArea locale={locale} /></Suspense>
      </>
   )
}

export default ListingDetailsFour
