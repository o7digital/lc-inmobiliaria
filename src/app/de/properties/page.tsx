import { pageMetadata } from "@/lib/seo/metadata";
export const metadata = pageMetadata("properties", "de");
import ListingFive from "@/components/inner-listing/listing-05";
import Wrapper from "@/layouts/Wrapper";

const GermanPropertiesPage = () => {
  return (
    <Wrapper>
      <ListingFive locale="de" />
    </Wrapper>
  );
};

export default GermanPropertiesPage;
