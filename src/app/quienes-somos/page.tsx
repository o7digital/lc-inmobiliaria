import SpanishEditorialPage from "@/components/seo/SpanishEditorialPage";
import { pageMetadata } from "@/lib/seo/metadata";

export const metadata = pageMetadata("about", "es");

export default function QuienesSomos() {
  return <SpanishEditorialPage page="about" />;
}
