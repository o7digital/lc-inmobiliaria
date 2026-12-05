import { pageMetadata } from "@/lib/seo/metadata";
export const metadata = pageMetadata("properties", "it");
import ListingFive from "@/components/inner-listing/listing-05";
import Wrapper from "@/layouts/Wrapper";

const ItalianPropertiesPage = () => {
  return (
    <Wrapper>
      <ListingFive locale="it" />
    </Wrapper>
  );
};

export default ItalianPropertiesPage;
