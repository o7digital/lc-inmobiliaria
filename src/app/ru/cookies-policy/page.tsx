import { pageMetadata } from "@/lib/seo/metadata";
import InformationPage from "@/components/seo/InformationPage";
export const metadata = pageMetadata("cookies", "ru");
export default function Page() { return <InformationPage locale="ru" page="cookies" />; }
