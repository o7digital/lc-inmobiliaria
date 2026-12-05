import { pageMetadata } from "@/lib/seo/metadata";
export const metadata = pageMetadata("home", "de");
import HomeEight from "@/components/homes/home-eight";
import Wrapper from "@/layouts/Wrapper";

const GermanHomePage = () => {
  return (
    <Wrapper>
      <HomeEight locale="de" />
    </Wrapper>
  );
};

export default GermanHomePage;
