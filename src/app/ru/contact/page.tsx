import { pageMetadata } from "@/lib/seo/metadata";
export const metadata = pageMetadata("contact", "ru");
import Contact from "@/components/inner-pages/contact";
import Wrapper from "@/layouts/Wrapper";

const RussianContactPage = () => {
   return (
      <Wrapper>
         <Contact locale="ru" />
      </Wrapper>
   )
}

export default RussianContactPage
