import { pageMetadata } from "@/lib/seo/metadata";
export const metadata = pageMetadata("properties", "pt");
import ListingFive from "@/components/inner-listing/listing-05";
import Wrapper from "@/layouts/Wrapper";

const PortuguesePropertiesPage = () => {
  return (
    <Wrapper>
      <ListingFive locale="pt" />
    </Wrapper>
  );
};

export default PortuguesePropertiesPage;
