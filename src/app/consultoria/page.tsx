import SpanishEditorialPage from "@/components/seo/SpanishEditorialPage";
import { pageMetadata } from "@/lib/seo/metadata";

export const metadata = pageMetadata("consulting", "es");

export default function Consultoria() {
  return <SpanishEditorialPage page="consulting" />;
}
