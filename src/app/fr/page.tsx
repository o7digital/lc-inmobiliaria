import { pageMetadata } from "@/lib/seo/metadata";
export const metadata = pageMetadata("home", "fr");
import HomeEight from "@/components/homes/home-eight";
import Wrapper from "@/layouts/Wrapper";

const FrenchHomePage = () => {
  return (
    <Wrapper>
      <HomeEight locale="fr" />
    </Wrapper>
  );
};

export default FrenchHomePage;
