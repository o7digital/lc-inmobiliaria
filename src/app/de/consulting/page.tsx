import { pageMetadata } from "@/lib/seo/metadata";
export const metadata = pageMetadata("consulting", "de");
import { CmsText } from "@/components/studio/SiteContent";
import HeaderFive from "@/layouts/headers/HeaderFive";
import FooterThree from "@/layouts/footers/FooterThree";

export default function ConsultingDe() {
  return (
    <>
      <HeaderFive locale="de" />
      <main className="container mx-auto py-16 px-4 pt-200 xl-pt-150 pb-120">
        <h1 className="text-4xl font-bold mb-8"><CmsText contentKey={"app.de.consulting.page.1"}>Beratung</CmsText></h1>

        <p className="mb-6"><CmsText contentKey={"app.de.consulting.page.2"}>
          Neben unseren Immobilienservices bietet <strong>LC Inmobiliaria</strong>
          <strong> strategische Beratung</strong> fuer Investoren und Entwickler.
        </CmsText></p>

        <h2 className="text-2xl font-semibold mb-4"><CmsText contentKey={"app.de.consulting.page.3"}>Beratungsbereiche</CmsText></h2>
        <ul className="list-disc list-inside space-y-3">
          <li><CmsText contentKey={"app.de.consulting.page.4"}><strong>Marktanalyse</strong>: Trends, Machbarkeit und Prognosen.</CmsText></li>
          <li><CmsText contentKey={"app.de.consulting.page.5"}><strong>Projekt- und Grundstuecksbewertung</strong>: Risiken und Chancen.</CmsText></li>
          <li><CmsText contentKey={"app.de.consulting.page.6"}><strong>Strukturierung von Projekten</strong>: Kauf-, Verkaufs- und Entwicklungsstrategien.</CmsText></li>
        </ul>
      </main>
      <FooterThree locale="de" />
    </>
  );
}
