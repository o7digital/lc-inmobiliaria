import { pageMetadata } from "@/lib/seo/metadata";
import InformationPage from "@/components/seo/InformationPage";
export const metadata = pageMetadata("services", "ru");
export default function Page() { return <InformationPage locale="ru" page="services" />; }
