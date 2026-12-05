import { pageMetadata } from "@/lib/seo/metadata";
export const metadata = pageMetadata("contact", "fr");
import Contact from "@/components/inner-pages/contact";
import Wrapper from "@/layouts/Wrapper";

const FrenchContactPage = () => {
   return (
      <Wrapper>
         <Contact locale="fr" />
      </Wrapper>
   )
}

export default FrenchContactPage
