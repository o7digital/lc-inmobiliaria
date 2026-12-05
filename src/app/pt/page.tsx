import { pageMetadata } from "@/lib/seo/metadata";
export const metadata = pageMetadata("home", "pt");
import HomeEight from "@/components/homes/home-eight";
import Wrapper from "@/layouts/Wrapper";

const PortugueseHomePage = () => {
  return (
    <Wrapper>
      <HomeEight locale="pt" />
    </Wrapper>
  );
};

export default PortugueseHomePage;
