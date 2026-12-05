import { pageMetadata } from "@/lib/seo/metadata";
export const metadata = pageMetadata("properties", "fr");
import ListingFive from "@/components/inner-listing/listing-05";
import Wrapper from "@/layouts/Wrapper";

const FrenchPropertiesPage = () => {
  return (
    <Wrapper>
      <ListingFive locale="fr" />
    </Wrapper>
  );
};

export default FrenchPropertiesPage;
