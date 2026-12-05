import { pageMetadata } from "@/lib/seo/metadata";
export const metadata = pageMetadata("contact", "it");
import Contact from "@/components/inner-pages/contact";
import Wrapper from "@/layouts/Wrapper";

const ItalianContactPage = () => {
   return (
      <Wrapper>
         <Contact locale="it" />
      </Wrapper>
   )
}

export default ItalianContactPage
