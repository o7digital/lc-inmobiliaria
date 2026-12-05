import { pageMetadata } from "@/lib/seo/metadata";
import InformationPage from "@/components/seo/InformationPage";
export const metadata = pageMetadata("services", "pt");
export default function Page() { return <InformationPage locale="pt" page="services" />; }
