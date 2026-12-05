import ListingFive from "@/components/inner-listing/listing-05";
import Wrapper from "@/layouts/Wrapper";
import { pageMetadata } from "@/lib/seo/metadata";
export const metadata = pageMetadata("properties");
export default function Page() { return <Wrapper><ListingFive /></Wrapper>; }
