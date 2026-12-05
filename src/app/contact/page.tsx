import { pageMetadata } from "@/lib/seo/metadata";
export const metadata = pageMetadata("contact", "es");
import Contact from "@/components/inner-pages/contact";
import Wrapper from "@/layouts/Wrapper";

const index = () => {
   return (
      <Wrapper>
         <Contact />
      </Wrapper>
   )
}

export default index