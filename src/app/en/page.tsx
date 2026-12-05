import { pageMetadata } from "@/lib/seo/metadata";
export const metadata = pageMetadata("home", "en");
import HomeEight from "@/components/homes/home-eight";
import Wrapper from "@/layouts/Wrapper";

const EnglishHomePage = () => {
  return (
    <Wrapper>
      <HomeEight locale="en" />
    </Wrapper>
  );
};

export default EnglishHomePage;
