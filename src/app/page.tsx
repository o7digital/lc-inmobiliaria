import { pageMetadata } from "@/lib/seo/metadata";
export const metadata = pageMetadata("home", "es");
import HomeEight from "@/components/homes/home-eight";
import Wrapper from "@/layouts/Wrapper";

const index = () => {
  return (
    <Wrapper>
      <HomeEight />
    </Wrapper>
  )
}

export default index;
