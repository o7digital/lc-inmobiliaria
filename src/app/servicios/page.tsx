import SpanishEditorialPage from "@/components/seo/SpanishEditorialPage";
import { pageMetadata } from "@/lib/seo/metadata";

export const metadata = pageMetadata("services", "es");

export default function Servicios() {
  return <SpanishEditorialPage page="services" />;
}
