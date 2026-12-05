import { pageMetadata } from "@/lib/seo/metadata";
export const metadata = pageMetadata("properties", "en");
import ListingFive from "@/components/inner-listing/listing-05";
import Wrapper from "@/layouts/Wrapper";

const EnglishPropertiesPage = () => {
  return (
    <Wrapper>
      <ListingFive locale="en" />
    </Wrapper>
  );
};

export default EnglishPropertiesPage;
