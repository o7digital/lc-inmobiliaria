import { pageMetadata } from "@/lib/seo/metadata";
import InformationPage from "@/components/seo/InformationPage";
export const metadata = pageMetadata("consulting", "ru");
export default function Page() { return <InformationPage locale="ru" page="consulting" />; }
