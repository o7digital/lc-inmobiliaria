import { pageMetadata } from "@/lib/seo/metadata";
export const metadata = pageMetadata("contact", "de");
import Contact from "@/components/inner-pages/contact";
import Wrapper from "@/layouts/Wrapper";

const GermanContactPage = () => {
   return (
      <Wrapper>
         <Contact locale="de" />
      </Wrapper>
   )
}

export default GermanContactPage
