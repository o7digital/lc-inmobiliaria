import { pageMetadata } from "@/lib/seo/metadata";
export const metadata = pageMetadata("home", "ru");
import HomeEight from "@/components/homes/home-eight";
import Wrapper from "@/layouts/Wrapper";

const RussianHomePage = () => {
  return (
    <Wrapper>
      <HomeEight locale="ru" />
    </Wrapper>
  );
};

export default RussianHomePage;
