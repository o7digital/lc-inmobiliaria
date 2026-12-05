import { pageMetadata } from "@/lib/seo/metadata";
export const metadata = pageMetadata("properties", "ru");
import ListingFive from "@/components/inner-listing/listing-05";
import Wrapper from "@/layouts/Wrapper";

const RussianPropertiesPage = () => {
  return (
    <Wrapper>
      <ListingFive locale="ru" />
    </Wrapper>
  );
};

export default RussianPropertiesPage;
