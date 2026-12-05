import { pageMetadata } from "@/lib/seo/metadata";
export const metadata = pageMetadata("home", "it");
import HomeEight from "@/components/homes/home-eight";
import Wrapper from "@/layouts/Wrapper";

const ItalianHomePage = () => {
  return (
    <Wrapper>
      <HomeEight locale="it" />
    </Wrapper>
  );
};

export default ItalianHomePage;
