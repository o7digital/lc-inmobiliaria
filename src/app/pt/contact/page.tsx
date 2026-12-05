import { pageMetadata } from "@/lib/seo/metadata";
export const metadata = pageMetadata("contact", "pt");
import Contact from "@/components/inner-pages/contact";
import Wrapper from "@/layouts/Wrapper";

const PortugueseContactPage = () => {
   return (
      <Wrapper>
         <Contact locale="pt" />
      </Wrapper>
   )
}

export default PortugueseContactPage
