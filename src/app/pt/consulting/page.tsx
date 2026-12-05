import { pageMetadata } from "@/lib/seo/metadata";
import InformationPage from "@/components/seo/InformationPage";
export const metadata = pageMetadata("consulting", "pt");
export default function Page() { return <InformationPage locale="pt" page="consulting" />; }
