import { pageMetadata } from "@/lib/seo/metadata";
import InformationPage from "@/components/seo/InformationPage";
export const metadata = pageMetadata("privacy", "ru");
export default function Page() { return <InformationPage locale="ru" page="privacy" />; }
