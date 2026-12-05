import { pageMetadata } from "@/lib/seo/metadata";
export const metadata = pageMetadata("contact", "en");
import Contact from "@/components/inner-pages/contact";
import Wrapper from "@/layouts/Wrapper";

const EnglishContactPage = () => {
   return (
      <Wrapper>
         <Contact locale="en" />
      </Wrapper>
   )
}

export default EnglishContactPage
