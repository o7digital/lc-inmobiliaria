import FooterThree from "@/layouts/footers/FooterThree"
import ListingTwoArea from "./ListingFiveArea"
import FancyBanner from "@/components/common/FancyBanner"
import HeaderTwo from "@/layouts/headers/HeaderTwo"
import { SiteLocale } from "@/types/siteLocale";
import { publishedProperties } from "@/lib/studio/published-properties";

const ListingFive = async ({ locale = "es" }: { locale?: SiteLocale }) => {
   const properties = await publishedProperties(locale);
   return (
      <>
         <HeaderTwo style_1={false} style_2={true} locale={locale} />
         <ListingTwoArea locale={locale} initialProperties={properties} />
         <FancyBanner locale={locale} />
         <FooterThree locale={locale} />
      </>
   )
}

export default ListingFive;
